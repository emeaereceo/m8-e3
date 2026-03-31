/* =========================
   REGISTER
========================= */
const registerForm = document.getElementById("registerForm");

if (registerForm) {
  registerForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const username = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    const res = await fetch("/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ username, email, password }),
    });

    const data = await res.json();
    if (res.ok) {
      const toastElement = document.getElementById("liveToast");
      const toast = new bootstrap.Toast(toastElement);
      toast.show();
      // alert("¡Registro exitoso! Ahora puedes iniciar sesión.");
      setTimeout(() => {
        window.location.href = "/login.html";
      }, 2500);
    } else {
      // Opción B: Mostrar el error que viene del backend
      // (Ej: "El usuario ya existe en sistema")
      alert(data.error || "Hubo un problema con el registro");
    }
  });
}

/* =========================
   LOGIN
========================= */
document.getElementById("loginForm")?.addEventListener("submit", async (e) => {
  e.preventDefault();

  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  console.log(email);
  console.log(password);

  const res = await fetch("/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ email, password }),
    credentials: "include",
  });

  const data = await res.json();

  if (res.ok) {
    window.location.href = "/perfil.html";
  } else {
    alert(data.error);
  }
});

/* =========================
   PERFIL
========================= */
async function cargarPerfil() {
  try {
    const res = await fetch("/perfil", {
      credentials: "include", // Importante para enviar la cookie
    });

    if (!res.ok) {
      window.location.href = "/login.html";
      return;
    }

    const data = await res.json();
    // Suponiendo que tu backend devuelve: { usuario: { id, username, email, createdAt } }
    const user = data.usuario;

    // 1. Rellenar los campos de texto
    document.getElementById("name").textContent = user.username || "Usuario";
    document.getElementById("email").textContent = user.email || "Sin email";
    document.getElementById("userId").textContent = user.id || "-";

    // 2. Formatear la fecha si existe
    if (user.createdAt) {
      const fecha = new Date(user.createdAt).toLocaleDateString();
      document.getElementById("createdAt").textContent = fecha;
    }

    // 3. Extra: Poner la inicial en el avatar
    const inicial = user.username ? user.username.charAt(0).toUpperCase() : "U";
    document.getElementById("avatar").textContent = inicial;

    // Mostrar el cuerpo si lo tenías oculto por CSS
    document.body.style.visibility = "visible";
  } catch (error) {
    console.error("Error al cargar perfil:", error);
    window.location.href = "/login.html";
  }
}

// Ejecutar si estamos en la página de perfil
if (window.location.pathname.includes("perfil")) {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", cargarPerfil);
  } else {
    cargarPerfil(); // Si el DOM ya está listo, ejecútalo ya
  }
}
/* =========================
   LOGOUT
========================= */
const logoutBtn = document.getElementById("logoutBtn");

if (logoutBtn) {
  logoutBtn.addEventListener("click", async () => {
    try {
      const res = await fetch("/logout", {
        method: "POST",
        credentials: "include",
      });

      if (res.ok) {
        window.location.href = "/login.html";
      }
    } catch (error) {
      console.error("Error al cerrar sesión:", error);

      window.location.href = "/login.html";
    }
  });
}
