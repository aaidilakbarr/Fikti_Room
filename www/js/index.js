function bootApp() {
  if (window._fiktiBooted) return;
  window._fiktiBooted = true;

  Store.init();
  if (Store.isDarkMode()) {
    document.body.classList.add('dark-mode');
  }

  Router.on('splash', () => renderSplash());
  Router.on('role', () => renderRoleSelect());
  Router.on('dashboard', (floor) => renderDashboard(floor || '6'));
  Router.on('room', (id) => renderRoomDetail(id));

  Router.init();
}

document.addEventListener('deviceready', bootApp, false);

document.addEventListener('DOMContentLoaded', () => {
  setTimeout(() => {
    if (!window._fiktiBooted) bootApp();
  }, 500);
}, false);
