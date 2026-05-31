const Store = {
  init() {
    if (!localStorage.getItem('fikti_rooms')) {
      localStorage.setItem('fikti_rooms', JSON.stringify(INITIAL_ROOMS));
    }
  },

  getRooms() {
    return JSON.parse(localStorage.getItem('fikti_rooms'));
  },

  getRoomById(id) {
    return this.getRooms().find(r => r.id === id);
  },

  updateStatus(roomId, newStatus) {
    const rooms = this.getRooms();
    const updated = rooms.map(r =>
      r.id === roomId ? { ...r, status: newStatus } : r
    );
    localStorage.setItem('fikti_rooms', JSON.stringify(updated));
  },

  getRole() {
    return localStorage.getItem('fikti_role');
  },

  setRole(role) {
    localStorage.setItem('fikti_role', role);
  },

  isDarkMode() {
    return localStorage.getItem('fikti_dark') === '1';
  },

  setDarkMode(enabled) {
    localStorage.setItem('fikti_dark', enabled ? '1' : '0');
    document.body.classList.toggle('dark-mode', enabled);
  },
};
