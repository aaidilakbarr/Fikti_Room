let dashboardSearch = '';
let dashboardStatusFilter = 'all';

function renderDashboard(activeFloor = '6') {
  const rooms = Store.getRooms();
  const floorNum = parseInt(activeFloor, 10);
  const floorRooms = rooms.filter(r => r.floor === floorNum);

  const isMatch = (room) => {
    let match = true;
    if (dashboardSearch.trim()) {
      const q = dashboardSearch.trim().toLowerCase();
      match = match && (
        room.id.includes(q) ||
        (room.course && room.course.toLowerCase().includes(q)) ||
        (room.lecturerId && LECTURERS[room.lecturerId].toLowerCase().includes(q))
      );
    }
    if (dashboardStatusFilter !== 'all') {
      match = match && (room.status === dashboardStatusFilter);
    }
    return match;
  };

  const getRoomCardHTML = (roomId) => {
    const room = rooms.find(r => r.id === roomId);
    if (!room) return `<div class="room-card-placeholder">Ruangan ${roomId}</div>`;
    
    const cfg = STATUS_CONFIG[room.status];
    const match = isMatch(room);
    const dimClass = match ? '' : 'filtered-out';

    return `
      <div class="room-card status-${room.status} ${dimClass}" onclick="Router.navigate('room/${room.id}')" style="border-left-color:${cfg.color}">
        <div class="room-card-header">
          <span class="room-number">Ruang ${room.id}</span>
          <span class="status-indicator" style="background:${cfg.color}"></span>
        </div>
        <div class="room-card-body">
          <div class="room-course" title="${room.course || 'Tidak ada jadwal'}">${room.course || 'Tidak ada jadwal'}</div>
          <div class="room-lecturer">${room.lecturerId ? LECTURERS[room.lecturerId] : '—'}</div>
        </div>
        <div class="room-card-footer">
          <span class="badge" style="background:${cfg.color}15; color:${cfg.color}; border: 1px solid ${cfg.color}30">${cfg.label}</span>
        </div>
      </div>
    `;
  };

  // Group rooms for corridor layouts
  let layoutHTML = '';
  if (floorNum === 6) {
    layoutHTML = `
      <div class="floor-layout floor-6-layout">
        <div class="corridor-wing wing-north">
          <div class="wing-title">Sisi Utara (Kiri)</div>
          <div class="wing-rooms">
            ${getRoomCardHTML('601')}
            ${getRoomCardHTML('602')}
          </div>
        </div>
        <div class="corridor-hallway">
          <div class="corridor-line"></div>
          <span class="corridor-text">LALU LINTAS KORIDOR LANTAI 6</span>
          <div class="corridor-line"></div>
        </div>
        <div class="corridor-wing wing-south">
          <div class="wing-title">Sisi Selatan (Kanan)</div>
          <div class="wing-rooms">
            ${getRoomCardHTML('603')}
            ${getRoomCardHTML('604')}
          </div>
        </div>
      </div>
    `;
  } else {
    layoutHTML = `
      <div class="floor-layout floor-7-layout">
        <div class="corridor-wing wing-north">
          <div class="wing-title">Sisi Utara (Kiri)</div>
          <div class="wing-rooms grid-2x2">
            ${getRoomCardHTML('701')}
            ${getRoomCardHTML('702')}
            ${getRoomCardHTML('703')}
            ${getRoomCardHTML('704')}
          </div>
        </div>
        <div class="corridor-hallway">
          <div class="corridor-line"></div>
          <span class="corridor-text">LALU LINTAS KORIDOR LANTAI 7</span>
          <div class="corridor-line"></div>
        </div>
        <div class="corridor-wing wing-south">
          <div class="wing-title">Sisi Selatan (Kanan)</div>
          <div class="wing-rooms grid-2x2">
            ${getRoomCardHTML('705')}
            ${getRoomCardHTML('706')}
            ${getRoomCardHTML('707')}
            ${getRoomCardHTML('708')}
          </div>
        </div>
      </div>
    `;
  }

  const stats = {
    aktif: rooms.filter(r => r.status === 'dosen_masuk').length,
    menunggu: rooms.filter(r => r.status === 'menunggu').length,
    kosong: rooms.filter(r => r.status === 'kosong').length,
  };

  const role = Store.getRole();
  const roleLabel = role === 'relator' ? 'Relator' : 'Mahasiswa';
  const roleBadgeClass = role === 'relator' ? 'role-badge-relator' : 'role-badge-mhs';

  document.getElementById('app').innerHTML = `
    <div class="page dashboard">
      <header class="dash-header">
        <div class="header-main">
          <h1 class="dash-title">FIKTI Room</h1>
          <span class="role-pill ${roleBadgeClass}">${roleLabel}</span>
        </div>
        <div class="header-actions">
          <button type="button" class="theme-toggle" onclick="toggleDarkMode()" aria-label="Toggle dark mode">🌙</button>
          <button type="button" class="logout-btn" onclick="logoutRole()" aria-label="Keluar">Keluar</button>
        </div>
      </header>
      
      <div class="stats-bar">
        <div class="stat aktif">
          <span class="stat-icon">✅</span>
          <div class="stat-info">
            <span class="stat-count">${stats.aktif}</span>
            <span class="stat-label">Aktif</span>
          </div>
        </div>
        <div class="stat menunggu">
          <span class="stat-icon">⏳</span>
          <div class="stat-info">
            <span class="stat-count">${stats.menunggu}</span>
            <span class="stat-label">Menunggu</span>
          </div>
        </div>
        <div class="stat kosong">
          <span class="stat-icon">⬜</span>
          <div class="stat-info">
            <span class="stat-count">${stats.kosong}</span>
            <span class="stat-label">Kosong</span>
          </div>
        </div>
      </div>
      
      <div class="toolbar">
        <input type="search" class="search-input" placeholder="Cari ruangan / dosen / MK..."
          value="${dashboardSearch.replace(/"/g, '&quot;')}"
          oninput="dashboardSearch=this.value; renderDashboard('${activeFloor}')" />
        <select class="status-filter" onchange="dashboardStatusFilter=this.value; renderDashboard('${activeFloor}')">
          <option value="all" ${dashboardStatusFilter === 'all' ? 'selected' : ''}>Semua status</option>
          <option value="dosen_masuk" ${dashboardStatusFilter === 'dosen_masuk' ? 'selected' : ''}>Dosen Masuk</option>
          <option value="menunggu" ${dashboardStatusFilter === 'menunggu' ? 'selected' : ''}>Menunggu</option>
          <option value="tidak_masuk" ${dashboardStatusFilter === 'tidak_masuk' ? 'selected' : ''}>Tidak Masuk</option>
          <option value="kosong" ${dashboardStatusFilter === 'kosong' ? 'selected' : ''}>Kosong</option>
        </select>
      </div>
      
      <div class="floor-tabs">
        <button type="button" class="${activeFloor === '6' ? 'active' : ''}" onclick="renderDashboard('6')">Lantai 6</button>
        <button type="button" class="${activeFloor === '7' ? 'active' : ''}" onclick="renderDashboard('7')">Lantai 7</button>
      </div>
      
      <div class="room-grid-container">
        ${layoutHTML}
      </div>
    </div>
  `;
}

function toggleDarkMode() {
  Store.setDarkMode(!Store.isDarkMode());
  const hash = window.location.hash.replace('#', '') || 'dashboard';
  const [base, param] = hash.split('/');
  if (base === 'dashboard') renderDashboard(param || '6');
}

function logoutRole() {
  Store.setRole('');
  Router.navigate('role');
}
