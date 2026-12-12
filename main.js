const juegos = [
  { id: 1, titulo: "EA Sports FC 26", plataforma: "PS5", genero: "Deportes", precio: 450, oferta: 0, emoji: "⚽" },
  { id: 2, titulo: "Forza Horizon 5", plataforma: "Xbox", genero: "Carreras", precio: 380, oferta: 20, emoji: "🏎️" },
  { id: 3, titulo: "Mario Kart World", plataforma: "Switch", genero: "Carreras", precio: 520, oferta: 0, emoji: "🍄" },
  { id: 4, titulo: "Zelda: Tears of the Kingdom", plataforma: "Switch", genero: "Aventura", precio: 480, oferta: 15, emoji: "🗡️" },
  { id: 5, titulo: "Hogwarts Legacy", plataforma: "PC", genero: "Aventura", precio: 350, oferta: 25, emoji: "🪄" },
  { id: 6, titulo: "God of War Ragnarök", plataforma: "PS5", genero: "Aventura", precio: 420, oferta: 0, emoji: "🪓" },
  { id: 7, titulo: "Elden Ring", plataforma: "PC", genero: "Acción", precio: 330, oferta: 30, emoji: "⚔️" },
  { id: 8, titulo: "Marvel's Spider-Man 2", plataforma: "PS5", genero: "Acción", precio: 460, oferta: 0, emoji: "🕷️" },
  { id: 9, titulo: "Control DualSense", plataforma: "PS5", genero: "Accesorio", precio: 590, oferta: 0, emoji: "🎮" },
  { id: 10, titulo: "Control Xbox Wireless", plataforma: "Xbox", genero: "Accesorio", precio: 520, oferta: 10, emoji: "🎮" },
  { id: 11, titulo: "Joy-Con (par)", plataforma: "Switch", genero: "Accesorio", precio: 650, oferta: 0, emoji: "🕹️" },
  { id: 12, titulo: "Headset Gamer 7.1", plataforma: "PC", genero: "Accesorio", precio: 280, oferta: 20, emoji: "🎧" }
];

const ENVIO = 15;
const ENVIO_GRATIS_DESDE = 500;

const precioFinal = j => Math.round(j.precio * (1 - j.oferta / 100));
const porId = id => juegos.find(j => j.id === Number(id));

const buscar = document.querySelector("#buscar");
const plataforma = document.querySelector("#plataforma");
const genero = document.querySelector("#genero");
const lista = document.querySelector("#juegos");
const contador = document.querySelector("#contador");
const listaOfertas = document.querySelector("#ofertas-lista");

function tarjeta(j) {
  return `
    <div class="col-12 col-sm-6 col-lg-4">
      <article class="juego">
        <div class="portada plat-${j.plataforma}">
          <span aria-hidden="true">${j.emoji}</span>
          ${j.oferta ? `<span class="badge-oferta">-${j.oferta}%</span>` : ""}
        </div>
        <h3 class="h5 mt-3">${j.titulo}</h3>
        <p class="mb-2 small"><span class="badge plat">${j.plataforma}</span> ${j.genero}</p>
        <div class="d-flex justify-content-between align-items-center">
          <div>
            ${j.oferta ? `<s class="text-secondary small">Bs ${j.precio}</s> ` : ""}
            <strong class="precio">Bs ${precioFinal(j)}</strong>
          </div>
          <button class="btn btn-sm btn-neon" type="button" data-agregar="${j.id}">Agregar</button>
        </div>
      </article>
    </div>`;
}

function filtrarJuegos() {
  const texto = buscar.value.trim().toLowerCase();
  const resultado = juegos.filter(j =>
    j.titulo.toLowerCase().includes(texto) &&
    (plataforma.value === "" || j.plataforma === plataforma.value) &&
    (genero.value === "" || j.genero === genero.value)
  );

  contador.textContent = "Productos encontrados: " + resultado.length;
  lista.innerHTML = resultado.length
    ? resultado.map(tarjeta).join("")
    : "<p>No se encontraron productos.</p>";
}

buscar.addEventListener("input", filtrarJuegos);
plataforma.addEventListener("change", filtrarJuegos);
genero.addEventListener("change", filtrarJuegos);
filtrarJuegos();

listaOfertas.innerHTML = juegos.filter(j => j.oferta > 0).map(tarjeta).join("");

const listaCarrito = document.querySelector("#lista-carrito");
const cuenta = document.querySelector("#cuenta");
const elSubtotal = document.querySelector("#subtotal");
const elEnvio = document.querySelector("#envio");
const elTotal = document.querySelector("#total");

let carrito = {};
try {
  carrito = JSON.parse(localStorage.getItem("levelup-carrito")) || {};
} catch (e) {
  carrito = {};
}

function guardar() {
  try { localStorage.setItem("levelup-carrito", JSON.stringify(carrito)); } catch (e) {}
}

function totales() {
  const subtotal = Object.keys(carrito).reduce((s, id) => s + precioFinal(porId(id)) * carrito[id], 0);
  const envio = subtotal === 0 || subtotal >= ENVIO_GRATIS_DESDE ? 0 : ENVIO;
  return { subtotal, envio, total: subtotal + envio };
}

function renderCarrito() {
  const ids = Object.keys(carrito);
  cuenta.textContent = ids.reduce((s, id) => s + carrito[id], 0);

  listaCarrito.innerHTML = ids.length
    ? ids.map(id => {
        const j = porId(id);
        const f = precioFinal(j);
        return `
          <div class="item-carrito d-flex align-items-center gap-2 py-2">
            <span class="fs-3" aria-hidden="true">${j.emoji}</span>
            <div class="flex-grow-1">
              <div class="fw-bold">${j.titulo}</div>
              <small class="text-secondary">${j.plataforma} · Bs ${f} c/u</small>
            </div>
            <div class="btn-group btn-group-sm" role="group" aria-label="Cantidad">
              <button class="btn btn-outline-light" type="button" data-menos="${id}" aria-label="Quitar uno">−</button>
              <span class="btn btn-outline-light disabled">${carrito[id]}</span>
              <button class="btn btn-outline-light" type="button" data-mas="${id}" aria-label="Agregar uno">+</button>
            </div>
            <strong class="precio">Bs ${f * carrito[id]}</strong>
            <button class="btn btn-sm btn-outline-danger" type="button" data-quitar="${id}" aria-label="Eliminar">✕</button>
          </div>`;
      }).join("")
    : '<p class="text-secondary mb-0">Tu carrito está vacío. Agrega algo desde el catálogo.</p>';

  const t = totales();
  elSubtotal.textContent = "Bs " + t.subtotal;
  elEnvio.textContent = t.envio === 0 && t.subtotal > 0 ? "¡Gratis!" : "Bs " + t.envio;
  elTotal.textContent = "Bs " + t.total;
}

function mostrarToast(texto) {
  document.querySelector("#toast-texto").textContent = texto;
  bootstrap.Toast.getOrCreateInstance(document.querySelector("#toast"), { delay: 2000 }).show();
}

document.addEventListener("click", e => {
  const b = e.target.closest("[data-agregar],[data-mas],[data-menos],[data-quitar]");
  if (!b) return;
  const d = b.dataset;

  if (d.agregar) {
    carrito[d.agregar] = (carrito[d.agregar] || 0) + 1;
    mostrarToast(porId(d.agregar).titulo + " agregado al carrito");
  } else if (d.mas) {
    carrito[d.mas]++;
  } else if (d.menos) {
    carrito[d.menos]--;
    if (carrito[d.menos] <= 0) delete carrito[d.menos];
  } else if (d.quitar) {
    delete carrito[d.quitar];
  }
  guardar();
  renderCarrito();
});

document.querySelector("#vaciar").addEventListener("click", () => {
  carrito = {};
  guardar();
  renderCarrito();
});

const formulario = document.querySelector("#pedido");
const mensaje = document.querySelector("#mensaje");

const campos = [
  { el: document.querySelector("#nombre"), ok: v => /^[\p{L} ]{3,}$/u.test(v) },
  { el: document.querySelector("#telefono"), ok: v => /^[67]\d{7}$/.test(v) },
  { el: document.querySelector("#correo"), ok: v => /^\S+@\S+\.\S+$/.test(v) },
  { el: document.querySelector("#zona"), ok: v => v.length >= 5 },
  { el: document.querySelector("#pago"), ok: v => v !== "" }
];

function mostrarMensaje(texto, color) {
  mensaje.textContent = texto;
  mensaje.style.color = color;
}

function validar(campo) {
  const valido = campo.ok(campo.el.value.trim());
  campo.el.classList.toggle("is-invalid", !valido);
  campo.el.classList.toggle("is-valid", valido);
  return valido;
}

campos.forEach(c => c.el.addEventListener("input", () => {
  if (c.el.classList.contains("is-invalid") || c.el.classList.contains("is-valid")) validar(c);
}));

formulario.addEventListener("submit", evento => {
  evento.preventDefault();

  if (Object.keys(carrito).length === 0) {
    mostrarMensaje("Tu carrito está vacío. Agrega al menos un producto.", "#ff6b6b");
    return;
  }
  const todoOk = campos.map(validar).every(Boolean);
  if (!todoOk) {
    mostrarMensaje("Revisa los campos marcados en rojo.", "#ff6b6b");
    return;
  }

  const t = totales();
  const numero = "LU-" + Math.floor(1000 + Math.random() * 9000);
  const items = Object.keys(carrito)
    .map(id => `<li>${carrito[id]} × ${porId(id).titulo}</li>`).join("");

  document.querySelector("#resumen-pedido").innerHTML = `
    <p>Gracias, <strong>${campos[0].el.value.trim()}</strong>. Tu pedido <strong>${numero}</strong> quedó registrado.</p>
    <ul>${items}</ul>
    <p class="mb-1">Entrega en: ${campos[3].el.value.trim()}</p>
    <p class="mb-1">Pago: ${campos[4].el.value}</p>
    <p class="mb-0">Total: <strong class="precio">Bs ${t.total}</strong></p>`;
  bootstrap.Modal.getOrCreateInstance(document.querySelector("#modal-pedido")).show();

  mostrarMensaje("", "");
  carrito = {};
  guardar();
  renderCarrito();
  formulario.reset();
  campos.forEach(c => c.el.classList.remove("is-valid", "is-invalid"));
});

renderCarrito();
