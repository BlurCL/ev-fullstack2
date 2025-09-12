
document.addEventListener('DOMContentLoaded', () => {
  const current = JSON.parse(localStorage.getItem('ev_current_user') || 'null');
  if (current) window.location.href = './sitioPrivado.html';
});

document.getElementById('formLogin').addEventListener('submit', async (e) => {
  e.preventDefault();

  const emailInput = document.getElementById('correo');
  const passInput  = document.getElementById('contraseña');
  const salida     = document.getElementById('mensajeLogin');

  const email = (emailInput.value || '').trim();
  const pass  = passInput.value || '';

  const STORAGE_KEY = 'ev_users';
  const CURRENT_KEY = 'ev_current_user';

  const readUsers = () => {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]'); }
    catch { return []; }
  };
  const show = (type, html) => { salida.className = `mensaje ${type}`; salida.innerHTML = html; };

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) { show('error', 'Ingresa un email válido.'); return; }
  if (pass.length < 6) { show('error', 'Ingresa tu contraseña (mínimo 6 caracteres).'); return; }

  async function sha256(text){
    const data = new TextEncoder().encode(text);
    const buf = await crypto.subtle.digest('SHA-256', data);
    return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('');
  }

  const users = readUsers();
  const user = users.find(u => (u.email || '').toLowerCase() === email.toLowerCase());
  if (!user) { show('error', 'No existe un usuario con ese email.'); return; }

  const hash = await sha256(pass);
  if (hash !== user.passwordHash) { show('error', 'Contraseña incorrecta.'); return; }

  // guardar "sesión" mínima y derivar
  localStorage.setItem(CURRENT_KEY, JSON.stringify({ id: user.id, nombre: user.nombre, email: user.email }));
  show('success', `¡Bienvenido/a ${user.nombre}! Redirigiendo…`);
  setTimeout(() => { window.location.href = './sitioPrivado.html'; }, 600);
});
