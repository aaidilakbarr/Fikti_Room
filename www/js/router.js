const Router = {
  routes: {},

  on(path, handler) {
    this.routes[path] = handler;
  },

  navigate(path) {
    window.location.hash = path;
  },

  init() {
    window.addEventListener('hashchange', () => this._resolve());
    this._resolve();
  },

  _resolve() {
    const hash = window.location.hash.replace('#', '') || 'splash';
    const [base, param] = hash.split('/');
    const handler = this.routes[base];
    if (handler) handler(param);
  },
};
