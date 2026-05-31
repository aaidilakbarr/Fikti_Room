function renderRoomDetail(roomId) {
  const room = Store.getRoomById(roomId);
  if (!room) {
    Router.navigate('dashboard');
    return;
  }

  const role = Store.getRole();
  const cfg = STATUS_CONFIG[room.status];
  const isConfirmed = room.status !== 'menunggu';

  // Customize UI based on confirmation state
  let stateTitle = isConfirmed ? 'Sesudah Dikonfirmasi' : 'Belum Dikonfirmasi';
  let stateBadgeClass = isConfirmed ? 'confirmed-badge' : 'unconfirmed-badge';

  let actionButtons = '';
  if (role === 'relator') {
    if (!isConfirmed) {
      // Unconfirmed view: buttons to set to dosen_masuk, tidak_masuk, or kosong
      actionButtons = `
        <div class="action-card">
          <h3>Konfirmasi Kehadiran Dosen</h3>
          <p class="action-desc">Silakan pilih status kehadiran dosen di ruangan ini:</p>
          <div class="action-buttons horizontal">
            <button type="button" class="btn-masuk" onclick="confirmStatus('${roomId}', 'dosen_masuk')">
              <span class="btn-icon">✅</span> Dosen Masuk
            </button>
            <button type="button" class="btn-tidak" onclick="confirmStatus('${roomId}', 'tidak_masuk')">
              <span class="btn-icon">❌</span> Tidak Masuk
            </button>
            <button type="button" class="btn-kosong" onclick="confirmStatus('${roomId}', 'kosong')">
              <span class="btn-icon">⬜</span> Kosong
            </button>
          </div>
        </div>
      `;
    } else {
      // Confirmed view: show current confirmed status but allow changing it back or resetting
      actionButtons = `
        <div class="action-card confirmed-state">
          <div class="confirmed-header">
            <h3>Status Telah Dikonfirmasi</h3>
            <span class="lock-icon">🔒</span>
          </div>
          <p class="action-desc">Sistem telah menyimpan status ruangan ini. Sebagai relator, Anda tetap dapat memperbarui status jika diperlukan:</p>
          <div class="action-buttons-grid">
            <button type="button" class="btn-reset" onclick="confirmStatus('${roomId}', 'menunggu')">
              🔄 Reset ke Menunggu
            </button>
            <button type="button" class="btn-update-status" onclick="showStatusSelector()">
              ⚙️ Ubah Status Lain
            </button>
          </div>
          <div id="statusSelectorContainer" class="status-selector-container hidden">
            <hr class="action-divider" />
            <div class="status-option-buttons">
              <button type="button" class="btn-opt-dosen" onclick="confirmStatus('${roomId}', 'dosen_masuk')">✅ Dosen Masuk</button>
              <button type="button" class="btn-opt-tidak" onclick="confirmStatus('${roomId}', 'tidak_masuk')">❌ Dosen Tidak Masuk</button>
              <button type="button" class="btn-opt-kosong" onclick="confirmStatus('${roomId}', 'kosong')">⬜ Set Kosong</button>
            </div>
          </div>
        </div>
      `;
    }
  } else {
    // Mahasiswa view
    actionButtons = `
      <div class="info-card-mhs">
        <p class="mhs-notice">
          ${isConfirmed 
            ? 'ℹ️ Status di atas telah dikonfirmasi oleh Relator Kelas. Informasi ini valid dan real-time.' 
            : '⏳ Menunggu konfirmasi kehadiran dosen oleh Relator Kelas. Silakan periksa kembali beberapa saat lagi.'}
        </p>
      </div>
    `;
  }

  document.getElementById('app').innerHTML = `
    <div class="page room-detail-page">
      <header class="detail-header">
        <button type="button" class="back-btn-premium" onclick="Router.navigate('dashboard/${room.floor}')">
          <span class="back-icon">←</span> Kembali ke Dashboard
        </button>
        <span class="state-indicator-badge ${stateBadgeClass}">${stateTitle}</span>
      </header>
      
      <div class="detail-container">
        <div class="room-hero" style="border-top: 6px solid ${cfg.color}">
          <div class="room-hero-left">
            <h2>Ruangan ${room.id}</h2>
            <p class="floor-info">Lantai ${room.floor} • Gedung Kuliah FIKTI</p>
          </div>
          <div class="status-pill-large" style="background:${cfg.color}15; color:${cfg.color}; border: 1px solid ${cfg.color}35">
            <span class="pulse-dot" style="background:${cfg.color}"></span>
            ${cfg.label}
          </div>
        </div>
        
        <div class="detail-grid">
          <div class="detail-item">
            <span class="item-label">Mata Kuliah</span>
            <span class="item-value font-bold">${room.course || '—'}</span>
          </div>
          <div class="detail-item">
            <span class="item-label">Dosen Pengampu</span>
            <span class="item-value">${room.lecturerId ? LECTURERS[room.lecturerId] : '—'}</span>
          </div>
          <div class="detail-item">
            <span class="item-label">Waktu Kuliah</span>
            <span class="item-value">${room.time || '—'}</span>
          </div>
          <div class="detail-item">
            <span class="item-label">Lokasi</span>
            <span class="item-value">Lantai ${room.floor}, Ruang ${room.id}</span>
          </div>
        </div>
        
        ${actionButtons}
      </div>
      <div id="toast" class="toast hidden"></div>
    </div>
  `;
}

function showStatusSelector() {
  const container = document.getElementById('statusSelectorContainer');
  if (container) {
    container.classList.toggle('hidden');
  }
}

function confirmStatus(roomId, newStatus) {
  Store.updateStatus(roomId, newStatus);
  const cfg = STATUS_CONFIG[newStatus];
  showToast(`Status diperbarui: ${cfg.label}`);
  setTimeout(() => renderRoomDetail(roomId), 300);
}

function showToast(msg) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.remove('hidden');
  setTimeout(() => toast.classList.add('hidden'), 2500);
}
