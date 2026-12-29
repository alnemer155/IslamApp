(function () {
  const TARGET = 30;
  const CIRCUMFERENCE = 2 * Math.PI * 92;
  const DUAS = window.DUAS_DATA || {};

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

  // Theme toggle
  const themeBtn = document.getElementById('themeBtn');
  const moonIcon = document.getElementById('moonIcon');
  const sunIcon = document.getElementById('sunIcon');
  let isDark = localStorage.getItem('athkar_theme') === 'dark';

  function applyTheme() {
    document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
    moonIcon.style.display = isDark ? 'none' : 'block';
    sunIcon.style.display = isDark ? 'block' : 'none';
  }
  applyTheme();

  themeBtn.addEventListener('click', () => {
    isDark = !isDark;
    localStorage.setItem('athkar_theme', isDark ? 'dark' : 'light');
    applyTheme();
  });

  // Counter (Surah Al-Ikhlas x30)
  let count = parseInt(localStorage.getItem('ikhlas_count') || '0', 10);
  if (isNaN(count) || count < 0 || count > TARGET) count = 0;

  const tasbihCount = document.getElementById('tasbihCount');
  const tasbihBtn = document.getElementById('tasbihBtn');
  const ringFill = document.getElementById('ringFill');
  const completeToast = document.getElementById('completeToast');
  const decrementBtn = document.getElementById('decrementBtn');
  const resetCounterBtn = document.getElementById('resetCounterBtn');

  function renderCounter() {
    tasbihCount.textContent = count;
    const offset = CIRCUMFERENCE * (1 - count / TARGET);
    ringFill.style.strokeDashoffset = offset.toFixed(2);
    const done = count >= TARGET;
    ringFill.classList.toggle('done', done);
    tasbihBtn.classList.toggle('done', done);
    completeToast.classList.toggle('show', done);
    localStorage.setItem('ikhlas_count', String(count));
  }
  renderCounter();

  tasbihBtn.addEventListener('click', () => {
    if (count < TARGET) {
      count += 1;
      if (navigator.vibrate) navigator.vibrate(18);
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

  // Duas font size & local storage
  let duaFontSize = parseInt(localStorage.getItem('dua_font_size') || '20', 10);
  if (isNaN(duaFontSize)) duaFontSize = 20;

  function applyDuaFontSize() {
    document.querySelectorAll('.dua-body').forEach(el => {
      el.style.fontSize = duaFontSize + 'px';
    });
    localStorage.setItem('dua_font_size', String(duaFontSize));
  }
  applyDuaFontSize();

  document.querySelectorAll('[data-dua-key]').forEach(panel => {
    const key = panel.dataset.duaKey;
    const defaultText = DUAS[key] || '';
    const textEl = document.getElementById('duaText-' + key);
    const drawer = panel.querySelector('.editor-drawer');
    const textarea = panel.querySelector('.editor-area');
    const toggleEditorBtn = panel.querySelector('.toggle-editor');
    const saveBtn = panel.querySelector('.save-dua');

    const saved = localStorage.getItem('dua_text_' + key);
    const currentText = saved || defaultText;
    textEl.textContent = currentText;
    textarea.value = currentText;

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
      drawer.classList.toggle('open');
    });

    saveBtn.addEventListener('click', () => {
      const val = textarea.value.trim() || defaultText;
      textEl.textContent = val;
      localStorage.setItem('dua_text_' + key, val);
      drawer.classList.remove('open');
    });
  });
})();
