function renderRoleSelect() {
  document.getElementById('app').innerHTML = `
    <div class="page role-select">
      <div class="role-container">
        <div class="logo-glass-container">
          <img src="img/logo-umsu.png" alt="Logo UMSU" class="role-logo" />
        </div>
        <h2>Pilih Peran Anda</h2>
        <p class="role-sub">Silakan pilih peran untuk melanjutkan ke sistem monitoring FIKTI Room</p>
        
        <div class="role-cards">
          <div class="role-card" onclick="handleRoleClick('mahasiswa')">
            <div class="role-icon">👨‍🎓</div>
            <div class="role-details">
              <h3>Mahasiswa</h3>
              <p>Lihat status ketersediaan ruangan secara real-time (Read-Only)</p>
            </div>
          </div>
          
          <div class="role-card" onclick="handleRoleClick('relator')">
            <div class="role-icon">🔑</div>
            <div class="role-details">
              <h3>Relator Kelas</h3>
              <p>Mengatur dan mengonfirmasi kehadiran dosen di ruangan kelas</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Password Modal -->
      <div id="passwordModal" class="modal-overlay hidden">
        <div class="modal-content">
          <div class="modal-header">
            <h3>Akses Relator</h3>
            <button type="button" class="close-btn" onclick="closePasswordModal()">×</button>
          </div>
          <div class="modal-body">
            <p>Masukkan password untuk masuk sebagai Relator Kelas:</p>
            <input type="password" id="relatorPassword" class="password-input" placeholder="Masukkan password..." autofocus />
            <div id="passwordError" class="error-msg hidden">Password salah! Silakan coba lagi.</div>
          </div>
          <div class="modal-footer">
            <button type="button" class="btn-cancel" onclick="closePasswordModal()">Batal</button>
            <button type="button" class="btn-confirm" onclick="verifyPassword()">Masuk</button>
          </div>
        </div>
      </div>
    </div>
  `;

  // Enter key press listener for password input
  setTimeout(() => {
    const pwdInput = document.getElementById('relatorPassword');
    if (pwdInput) {
      pwdInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
          verifyPassword();
        }
      });
    }
  }, 100);
}

function handleRoleClick(role) {
  if (role === 'mahasiswa') {
    Store.setRole('mahasiswa');
    Router.navigate('dashboard');
  } else if (role === 'relator') {
    const modal = document.getElementById('passwordModal');
    if (modal) {
      modal.classList.remove('hidden');
      const input = document.getElementById('relatorPassword');
      if (input) {
        input.value = '';
        input.focus();
      }
      const error = document.getElementById('passwordError');
      if (error) error.classList.add('hidden');
    }
  }
}

function closePasswordModal() {
  const modal = document.getElementById('passwordModal');
  if (modal) {
    modal.classList.add('hidden');
  }
}

function verifyPassword() {
  const password = document.getElementById('relatorPassword').value;
  const errorMsg = document.getElementById('passwordError');
  const modalContent = document.querySelector('.modal-content');
  
  if (password === 'fikti123') {
    Store.setRole('relator');
    closePasswordModal();
    Router.navigate('dashboard');
  } else {
    if (errorMsg) errorMsg.classList.remove('hidden');
    if (modalContent) {
      modalContent.classList.add('shake');
      setTimeout(() => modalContent.classList.remove('shake'), 500);
    }
  }
}
