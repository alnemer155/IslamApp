(function () {
  const TARGET = 30;
  const CIRCUMFERENCE = 2 * Math.PI * 94;

  const DEFAULT_TEXTS = {
    ahd: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ\n\nاللَّهُمَّ رَبَّ النُّورِ الْعَظِيمِ، وَرَبَّ الْكُرْسِيِّ الرَّفِيعِ، وَرَبَّ الْبَحْرِ الْمَسْجُورِ، وَمُنْزِلَ التَّوْرَاةِ وَالْإِنْجِيلِ وَالزَّبُورِ...\n\n(أضف النص الكامل لدعاء العهد من زر التعديل ليُحفظ لديك دائماً)",
    sabah: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ\n\nاللَّهُمَّ يَا مَنْ دَلَعَ لِسَانَ الصَّبَاحِ بِنُطْقِ تَبَلُّجِهِ، وَسَرَّحَ قِطَعَ اللَّيْلِ الْمُظْلِمِ بِغَيَاهِبِ تَلَجْلُجِهِ...\n\n(أضف النص الكامل لدعاء الصباح من زر التعديل ليُحفظ لديك دائماً)",
    ashura: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ\n\nالسَّلَامُ عَلَيْكَ يَا أَبَا عَبْدِ اللَّهِ، السَّلَامُ عَلَيْكَ يَا بْنَ رَسُولِ اللَّهِ...\n\n(أضف النص الكامل لزيارة عاشوراء من زر التعديل ليُحفظ لديك دائماً)"
  };

  const views = document.querySelectorAll('.view');
  const backBtn = document.getElementById('backBtn');

  function navigate(viewId) {
    views.forEach(v => v.classList.toggle('active', v.id === viewId));
    backBtn.style.display = viewId === 'homeView' ? 'none' : 'inline-flex';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  document.querySelectorAll('[data-nav]').forEach(btn => {
    btn.addEventListener('click', () => navigate(btn.dataset.nav));
  });
  backBtn.addEventListener('click', () => navigate('homeView'));

  // تبديل المظهر (ليلي / نهاري)
  const themeBtn = document.getElementById('themeBtn');
  const themeIcon = document.getElementById('themeIcon');
  const themeLabel = document.getElementById('themeLabel');
  let isDark = localStorage.getItem('athkar_theme') === 'dark';

  function applyTheme() {
    document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
    themeIcon.textContent = isDark ? '☀️' : '🌙';
    themeLabel.textContent = isDark ? 'نهاري' : 'ليلي';
  }
  applyTheme();

  themeBtn.addEventListener('click', () => {
    isDark = !isDark;
    localStorage.setItem('athkar_theme', isDark ? 'dark' : 'light');
    applyTheme();
  });

  // عداد سورة الإخلاص (30 مرة)
  let count = parseInt(localStorage.getItem('ikhlas_count') || '0', 10);
  if (isNaN(count) || count < 0 || count > TARGET) count = 0;

  const counterValue = document.getElementById('counterValue');
  const counterBtn = document.getElementById('counterBtn');
  const ringProgress = document.getElementById('ringProgress');
  const completeBanner = document.getElementById('completeBanner');
  const decrementBtn = document.getElementById('decrementBtn');
  const resetCounterBtn = document.getElementById('resetCounterBtn');

  function renderCounter() {
    counterValue.textContent = count;
    const progress = count / TARGET;
    const offset = CIRCUMFERENCE * (1 - progress);
    ringProgress.style.strokeDashoffset = offset.toFixed(2);
    const done = count >= TARGET;
    ringProgress.classList.toggle('complete', done);
    counterBtn.classList.toggle('complete', done);
    completeBanner.classList.toggle('show', done);
    localStorage.setItem('ikhlas_count', String(count));
  }
  renderCounter();

  counterBtn.addEventListener('click', () => {
    if (count < TARGET) {
      count += 1;
      if (navigator.vibrate) navigator.vibrate(20);
      renderCounter();
    }
  });

  decrementBtn.addEventListener('click', () => {
    if (count > 0) {
      count -= 1;
      renderCounter();
    }
  });

  resetCounterBtn.addEventListener('click', () => {
    count = 0;
    renderCounter();
  });

  // التحكم بحجم الخط وحفظ نصوص الأدعية
  let duaFontSize = parseInt(localStorage.getItem('dua_font_size') || '20', 10);
  if (isNaN(duaFontSize)) duaFontSize = 20;

  function applyDuaFontSize() {
    document.querySelectorAll('.dua-content').forEach(el => {
      el.style.fontSize = duaFontSize + 'px';
    });
    localStorage.setItem('dua_font_size', String(duaFontSize));
  }
  applyDuaFontSize();

  document.querySelectorAll('[data-dua-key]').forEach(panel => {
    const key = panel.dataset.duaKey;
    const textEl = document.getElementById('duaText-' + key);
    const editorBox = panel.querySelector('.editor-box');
    const textarea = panel.querySelector('.editor-textarea');
    const toggleEditorBtn = panel.querySelector('.toggle-editor');
    const saveBtn = panel.querySelector('.save-dua');

    const savedText = localStorage.getItem('dua_text_' + key) || DEFAULT_TEXTS[key];
    textEl.textContent = savedText;
    textarea.value = savedText;

    panel.querySelector('.font-inc').addEventListener('click', () => {
      if (duaFontSize < 34) {
        duaFontSize += 2;
        applyDuaFontSize();
      }
    });

    panel.querySelector('.font-dec').addEventListener('click', () => {
      if (duaFontSize > 14) {
        duaFontSize -= 2;
        applyDuaFontSize();
      }
    });

    toggleEditorBtn.addEventListener('click', () => {
      editorBox.classList.toggle('open');
    });

    saveBtn.addEventListener('click', () => {
      const val = textarea.value.trim() || DEFAULT_TEXTS[key];
      textEl.textContent = val;
      localStorage.setItem('dua_text_' + key, val);
      editorBox.classList.remove('open');
    });
  });
})();
