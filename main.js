// Scripts de LevelUp Games
const juegos = [
  { titulo: "EA Sports FC 26", plataforma: "PS5", genero: "Deportes", precio: 450 },
  { titulo: "Forza Horizon 5", plataforma: "Xbox", genero: "Carreras", precio: 380 },
  { titulo: "Mario Kart World", plataforma: "Switch", genero: "Carreras", precio: 520 },
  { titulo: "Zelda: Tears of the Kingdom", plataforma: "Switch", genero: "Aventura", precio: 480 },
  { titulo: "Hogwarts Legacy", plataforma: "PC", genero: "Aventura", precio: 350 },
  { titulo: "God of War Ragnarök", plataforma: "PS5", genero: "Aventura", precio: 420 }
];

const buscar = document.querySelector("#buscar");
const plataforma = document.querySelector("#plataforma");
const genero = document.querySelector("#genero");
const lista = document.querySelector("#juegos");
const contador = document.querySelector("#contador");

// Funcionalidad 1: buscador y filtros del catálogo
function filtrarJuegos() {
  const texto = buscar.value.trim().toLowerCase();
  const resultado = juegos.filter(j =>
    j.titulo.toLowerCase().includes(texto) &&
    (plataforma.value === "" || j.plataforma === plataforma.value) &&
    (genero.value === "" || j.genero === genero.value)
  );

  contador.textContent = "Juegos encontrados: " + resultado.length;
  lista.innerHTML = resultado.map(j => `
    <div class="col-12 col-md-4">
      <div class="juego">
        <h3 class="h5">${j.titulo}</h3>
        <p>${j.plataforma} · ${j.genero}</p>
        <strong>Bs ${j.precio}</strong>
      </div>
    </div>`).join("");
}

buscar.addEventListener("input", filtrarJuegos);
plataforma.addEventListener("change", filtrarJuegos);
genero.addEventListener("change", filtrarJuegos);
filtrarJuegos();

// Funcionalidad 2: formulario de pedido con validación
const formulario = document.querySelector("#pedido");
const nombre = document.querySelector("#nombre");
const correo = document.querySelector("#correo");
const juego = document.querySelector("#juego");
const mensaje = document.querySelector("#mensaje");

juego.innerHTML = '<option value="">Elige un juego</option>' +
  juegos.map(j => `<option>${j.titulo}</option>`).join("");

function mostrarMensaje(texto, color) {
  mensaje.textContent = texto;
  mensaje.style.color = color;
}

formulario.addEventListener("submit", evento => {
  evento.preventDefault();

  if (!/^[\p{L} ]{3,}$/u.test(nombre.value.trim())) {
    mostrarMensaje("Escribe tu nombre (solo letras, mínimo 3).", "#ff6b6b");
    return;
  }
  if (!/^\S+@\S+\.\S+$/.test(correo.value.trim())) {
    mostrarMensaje("Escribe un correo válido.", "#ff6b6b");
    return;
  }
  if (juego.value === "") {
    mostrarMensaje("Elige un juego.", "#ff6b6b");
    return;
  }

  mostrarMensaje(`Pedido registrado: ${juego.value}, a nombre de ${nombre.value.trim()}.`, "#39ff14");
  formulario.reset();
});