
document.addEventListener('DOMContentLoaded', () => {
  // Solo corre en sitioprivado.html
  if (!document.getElementById('saludoBox')) return;

  const current = Session.requireAuth('./login.html');
  if (!current) return;

  document.getElementById('saludo').textContent = `Hola, ${current.nombre} 👋`;
  document.getElementById('correo').textContent = current.email;

  const full = Session.findFull(current);
  if (full) {
    document.getElementById('edad').textContent = full.edad ?? '—';
    document.getElementById('codigo').textContent = full.codigo || '—';
  } else {
    const extra = document.getElementById('extra');
    if (extra) extra.style.display = 'none';
  }

  const logout = document.getElementById('logout');
  if (logout) logout.addEventListener('click', () => {
    Session.clear();
    location.href = './login.html';
  });
});
