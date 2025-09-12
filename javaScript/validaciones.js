
(() => {
  const STORAGE_KEY = "ev_users";

  // helpers de storage
  const readUsers  = () => { try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]"); } catch { return []; } };
  const writeUsers = (arr) => localStorage.setItem(STORAGE_KEY, JSON.stringify(arr));

  // helpers varios
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const sha256 = async (text) => {
    const data = new TextEncoder().encode(text);
    const buf  = await crypto.subtle.digest("SHA-256", data);
    return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2,"0")).join("");
  };
  const show = (el, type, html) => { el.className = `mensaje ${type}`; el.innerHTML = html; };

  const beneficios = ({ edad, codigo, email }) => {
    let msg = "";
    if (edad >= 50) msg += "🎉 Descuento del 50% por tener más de 50 años.<br>";
    if ((codigo || "").toUpperCase() === "FELICES50") msg += "Descuento del 10% de por vida por código FELICES50.<br>";
    if ((email || "").endsWith("@duocuc.cl")) msg += "¡Felicidades! Obtienes una torta gratis en tu cumpleaños.<br>";
    return msg;
  };

  document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("formRegistro");
    if (!form) return;

    form.addEventListener("submit", async (e) => {
      e.preventDefault();

      // inputs
      const nombre = (document.getElementById("nombre").value || "").trim();
      const edad   = parseInt(document.getElementById("edad").value, 10);
      const email  = (document.getElementById("email").value || "").trim();
      const codigo = (document.getElementById("codigo").value || "").trim();
      const pass1  = document.getElementById("contrasena").value || "";
      const pass2  = document.getElementById("contrasena2").value || "";
      const salida = document.getElementById("mensajeRegistro");

      const emailLower = email.toLowerCase();
      const users = readUsers();

      // validaciones
      const errores = [];
      if (nombre.length < 2) errores.push("El nombre debe tener al menos 2 caracteres.");
      if (!Number.isFinite(edad) || edad < 1 || edad > 120) errores.push("La edad debe estar entre 1 y 120.");
      if (!emailRegex.test(emailLower)) errores.push("El email no es válido.");
      if (pass1.length < 6) errores.push("La contraseña debe tener al menos 6 caracteres.");
      if (pass1 !== pass2) errores.push("Las contraseñas no coinciden.");
      if (users.some(u => (u.email || "").toLowerCase() === emailLower)) errores.push("Ya existe un usuario registrado con ese email.");

      if (errores.length) { show(salida, "error", errores.join("<br>")); return; }

      // guardar usuario
      const user = {
        id: (crypto.randomUUID && crypto.randomUUID()) || String(Date.now()),
        nombre, edad, email, codigo,
        passwordHash: await sha256(pass1),
        createdAt: new Date().toISOString()
      };
      users.push(user);
      writeUsers(users);

      // feedback
      const promo = beneficios({ edad, codigo, email });
      const okMsg = (promo ? promo : "") + `Registro exitoso. ¡Bienvenido/a ${nombre}!`;
      show(salida, "success", okMsg);

      form.reset();
    });
  });
})();
