document.addEventListener('DOMContentLoaded', () => {
  const box = document.getElementById('saludoBox');
  if (!box) return;

  const current = JSON.parse(localStorage.getItem('ev_current_user') || 'null');
  if (!current) { location.href = './login.html'; return; }

  document.getElementById('saludo').textContent = `Hola, ${current.nombre} 👋`;
  document.getElementById('correo').textContent = current.email;

  const users = JSON.parse(localStorage.getItem('ev_users') || '[]');
  const full = users.find(u => u.id === current.id || (u.email||'').toLowerCase() === (current.email||'').toLowerCase());
  if (full) {
    document.getElementById('edad').textContent = full.edad ?? '—';
    document.getElementById('codigo').textContent = full.codigo || '—';
  } else {
    const extra = document.getElementById('extra'); if (extra) extra.style.display = 'none';
  }

  const btn = document.getElementById('logout');
  if (btn) btn.addEventListener('click', () => {
    localStorage.removeItem('ev_current_user');
    location.href = './login.html';
  });
});
