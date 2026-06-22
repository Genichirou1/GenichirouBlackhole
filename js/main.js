/* ============================================================
   Genichirou — Portfolio
   Инициализация фонового вьюпорта (чёрная дыра) через Sketchfab
   Viewer API и управление полноэкранным лоадером.
   ============================================================ */

/** Конфигурация фоновой 3D-модели. */
const CONFIG = {
  modelId: 'e410da98b1e5445eae2acafaaa53587d', // Sketchfab "Black Hole" by Nestaeric
  apiVersion: '1.12.1',
  fallbackTimeout: 15000, // принудительно убрать лоадер, если API не ответил (мс)
  revealBuffer: 400,      // буфер после viewerready, чтобы отрисовался первый кадр (мс)
  viewerOptions: {
    autostart: 1,
    autospin: 0.2,
    preload: 1,
    ui_theme: 'dark',
    ui_infos: 0,
    ui_controls: 0,
    ui_watermark: 0,
    ui_annotations: 0,
    ui_hint: 0,
    ui_general_controls: 0,
    scrollwheel: 0,   // запрет зума колесом
    double_click: 0,  // запрет приближения двойным кликом
    dnt: 1,
    transparent: 0
  }
};

(function () {
  const iframe = document.getElementById('bg');
  const preloader = document.getElementById('preloader');
  let hidden = false;

  /** Плавно скрыть полноэкранный лоадер (один раз). */
  function reveal() {
    if (hidden) return;
    hidden = true;
    preloader.classList.add('hide');
    setTimeout(function () { preloader.style.display = 'none'; }, 1000);
  }

  // Запасной таймаут на случай ошибки/отсутствия интернета.
  const fallback = setTimeout(reveal, CONFIG.fallbackTimeout);

  try {
    const client = new Sketchfab(CONFIG.apiVersion, iframe);
    client.init(CONFIG.modelId, Object.assign({}, CONFIG.viewerOptions, {
      success: function (api) {
        api.start(function () {
          api.addEventListener('viewerready', function () {
            clearTimeout(fallback);
            setTimeout(reveal, CONFIG.revealBuffer);
          });
        });
      },
      error: function () { reveal(); }
    }));
  } catch (e) {
    reveal();
  }
})();
