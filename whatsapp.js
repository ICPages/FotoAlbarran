const mensajeBase = "¡Hola *Foto Albarrán*! Me interesa solicitar una cotización sobre sus servicios.";
const waURL = "https://wa.me/527421196072?text=" + encodeURIComponent(mensajeBase);

/* BURBUJA */
const bubble = document.createElement("a");
bubble.href = waURL;
bubble.target = "_blank";
bubble.className = "whatsapp-float";
bubble.innerHTML = '<i class="bi bi-whatsapp"></i>';
document.body.appendChild(bubble);

/* LINKS */
document.querySelectorAll(".wa-link").forEach(el => el.href = waURL);

/* FORM */
document.getElementById("cotizacionForm")?.addEventListener("submit", e => {
  e.preventDefault();

  const texto =
`¡Hola *Foto Albarrán*!
Nombre: ${nombre.value}
Correo: ${correo.value || "No proporcionado"}
Evento: ${evento.value}
Mensaje: ${mensaje.value}`;

  window.open("https://wa.me/527421196072?text=" + encodeURIComponent(texto));
});

/* LOADER */
window.onload = () => document.getElementById("loader").style.display = "none";