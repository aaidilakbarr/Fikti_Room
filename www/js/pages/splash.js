function renderSplash() {
  document.getElementById('app').innerHTML = `
    <div class="splash-screen">
      <div class="logo-glass-container">
        <img src="img/logo-umsu.png" alt="Logo FIKTI" class="splash-logo" />
      </div>
      <h1 class="splash-title">FIKTI Room</h1>
      <p class="splash-sub">Universitas Muhammadiyah Sumatera Utara</p>
    </div>
  `;
  setTimeout(() => Router.navigate('role'), 2500);
}
