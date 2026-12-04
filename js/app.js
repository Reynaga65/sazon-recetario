// Estado, enrutador y vistas.
const LS = {
  get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} }
};
let propias = LS.get("sazon_propias", []);
let favs = LS.get("sazon_favs", []);
const todas = () => [...RECETAS, ...propias];
const guardar = () => { LS.set("sazon_propias", propias); LS.set("sazon_favs", favs); };

function vistaInicio(el) {
  const rs = todas();
  const prom = Math.round(rs.reduce((a, r) => a + r.min, 0) / rs.length);
  const dia = rs[Math.floor(Date.now() / 864e5) % rs.length];
  el.innerHTML = `<section class="hero"><h1>¿Qué cocinamos hoy?</h1>
    <p>Busca recetas, guarda tus favoritas y agrega las de tu familia.</p>
    <a class="btn" href="#/recetas">Ver recetas</a> <a class="btn alt" href="#/nueva">Agregar receta</a></section>
    <section class="datos">${Dato(rs.length, "recetas")}${Dato(favs.length, "favoritas")}${Dato(prom + " min", "tiempo promedio")}${Dato(propias.length, "agregadas por ti")}</section>
    <h2>Receta del día</h2>${Lista([dia], favs)}
    <h2>Últimas agregadas</h2>${Lista(rs.slice(-3).reverse(), favs)}`;
}

function vistaRecetas(el) {
  el.innerHTML = `<h1>Recetas</h1><div class="filtros">
    <input id="q" type="search" placeholder="Buscar por nombre o ingrediente" aria-label="Buscar">
    <select id="cat" aria-label="Categoría"><option value="">Todas las categorías</option>${CATEGORIAS.map(c => `<option>${c}</option>`).join("")}</select></div>
    <div id="res"></div>`;
  const pintar = () => {
    const q = el.querySelector("#q").value.trim().toLowerCase(), c = el.querySelector("#cat").value;
    const rs = todas().filter(r => (!c || r.cat === c) && (!q || (r.nombre + " " + r.ingredientes.join(" ")).toLowerCase().includes(q)));
    el.querySelector("#res").innerHTML = `<p class="count">${rs.length} receta(s) encontradas</p>` + Lista(rs, favs, "Ninguna receta coincide. Prueba con otra palabra o categoría.");
  };
  el.querySelector("#q").oninput = pintar;
  el.querySelector("#cat").onchange = pintar;
  pintar();
}

function vistaDetalle(el, id) {
  const r = todas().find(x => x.id === id);
  if (!r) { el.innerHTML = `<p class="empty">No encontramos esa receta. <a href="#/recetas">Volver a recetas</a></p>`; return; }
  const propia = propias.some(x => x.id === id);
  el.innerHTML = `<a href="#/recetas">Volver a recetas</a>
    <section class="detalle"><span class="emoji big">${esc(r.emoji)}</span><h1>${esc(r.nombre)}</h1>${Chips(r)}${BotonFav(id, favs.includes(id))}
    <div class="cols"><div><h2>Ingredientes</h2><ul>${r.ingredientes.map(i => `<li>${esc(i)}</li>`).join("")}</ul></div>
    <div><h2>Preparación</h2><ol>${r.pasos.map(p => `<li>${esc(p)}</li>`).join("")}</ol></div></div>
    ${propia ? `<button class="btn danger" id="del">Eliminar receta</button>` : ""}</section>`;
  const d = el.querySelector("#del");
  if (d) d.onclick = () => {
    if (!confirm("¿Eliminar esta receta?")) return;
    propias = propias.filter(x => x.id !== id); favs = favs.filter(f => f !== id); guardar();
    location.hash = "#/recetas";
  };
}

function vistaNueva(el) {
  const opt = a => a.map(x => `<option>${x}</option>`).join("");
  el.innerHTML = `<h1>Nueva receta</h1><form id="f" class="form" novalidate>
    <label>Nombre<input name="nombre" maxlength="60"></label>
    <div class="row"><label>Categoría<select name="cat">${opt(CATEGORIAS)}</select></label>
    <label>Ícono<select name="emoji">${opt(["🍲", "🌮", "🥗", "🍰", "🥤", "🍳", "🥘", "🍜"])}</select></label></div>
    <div class="row"><label>Tiempo (minutos)<input name="min" type="number" min="1" max="600"></label>
    <label>Porciones<input name="porciones" type="number" min="1" max="50"></label></div>
    <label>Ingredientes (uno por línea)<textarea name="ingredientes" rows="5"></textarea></label>
    <label>Pasos (uno por línea)<textarea name="pasos" rows="5"></textarea></label>
    <p class="error" id="err" role="alert"></p><button class="btn">Guardar receta</button></form>`;
  el.querySelector("#f").onsubmit = e => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.target));
    const lineas = t => t.split("\n").map(s => s.trim()).filter(Boolean);
    const ing = lineas(d.ingredientes), pasos = lineas(d.pasos);
    const err = !d.nombre.trim() ? "Escribe el nombre de la receta."
      : !(+d.min > 0 && +d.porciones > 0) ? "El tiempo y las porciones deben ser mayores a 0."
      : ing.length < 2 ? "Agrega al menos 2 ingredientes, uno por línea."
      : !pasos.length ? "Agrega al menos un paso." : "";
    if (err) { el.querySelector("#err").textContent = err; return; }
    const r = { id: "u" + Date.now(), nombre: d.nombre.trim(), cat: d.cat, emoji: d.emoji, min: +d.min, porciones: +d.porciones, ingredientes: ing, pasos };
    propias.push(r); guardar();
    location.hash = "#/receta/" + r.id;
  };
}

function vistaFavoritos(el) {
  el.innerHTML = `<h1>Favoritos</h1>` + Lista(todas().filter(r => favs.includes(r.id)), favs, "Aún no tienes favoritas. Toca ♡ en una receta para guardarla.");
}

function vistaAcerca(el) {
  const listaIntegrantes = (CONFIG.integrantes || [])
    .filter(n => n && !n.startsWith("["))
    .map(n => `<li>${esc(n)}</li>`)
    .join("") || "<li>Pendiente de completar</li>";
  el.innerHTML = `<h1>Acerca de ${esc(CONFIG.app)}</h1><div class="texto">
    <h2>Qué problema resuelve</h2>
    <p>Las recetas de casa suelen estar en cuadernos, mensajes y capturas. <b>${esc(CONFIG.app)}</b> las junta en un solo lugar para buscarlas por nombre o ingrediente, filtrar por categoría y guardar las favoritas.</p>
    <h2>Qué puedes hacer</h2>
    <ul>
      <li>Explorar el recetario y filtrar por categoría o texto.</li>
      <li>Ver ingredientes y pasos de cada receta.</li>
      <li>Agregar tus propias recetas con un formulario completo.</li>
      <li>Marcar favoritas; todo se guarda en tu navegador (localStorage).</li>
      <li>Eliminar las recetas que tú agregaste.</li>
    </ul>
    <h2>Tecnologías</h2>
    <p>HTML, CSS y JavaScript vanilla (sin frameworks). Datos de ejemplo en <code>js/data.js</code> y persistencia con <code>localStorage</code>.</p>
    <h2>Equipo</h2>
    <ul>${listaIntegrantes}</ul>
    <p>${esc(CONFIG.materia)} · Profesor: ${esc(CONFIG.profesor)} · ${esc(CONFIG.calendario)}</p>
  </div>`;
}

const rutas = { "": vistaInicio, recetas: vistaRecetas, receta: vistaDetalle, nueva: vistaNueva, favoritos: vistaFavoritos, acerca: vistaAcerca };

function router() {
  const [r, p] = location.hash.replace(/^#\/?/, "").split("/");
  const activa = r === "receta" ? "recetas" : (r || "home");
  document.querySelectorAll("#nav a").forEach(a => a.classList.toggle("active", a.dataset.r === activa));
  const app = document.getElementById("app");
  app.innerHTML = "";
  (rutas[r || ""] || vistaInicio)(app, p);
  window.scrollTo(0, 0);
}

document.addEventListener("click", e => {
  const b = e.target.closest("[data-fav]");
  if (!b) return;
  const id = b.dataset.fav;
  favs = favs.includes(id) ? favs.filter(f => f !== id) : [...favs, id];
  guardar();
  if (location.hash === "#/favoritos") return router();
  const on = favs.includes(id);
  b.classList.toggle("on", on);
  b.textContent = on ? "♥" : "♡";
});

const nombresPie = (CONFIG.integrantes || [])
  .filter(n => n && !n.startsWith("["))
  .join(" · ") || "Equipo por definir";
document.getElementById("pie").innerHTML = `
  <p><b>${esc(CONFIG.app)}</b> — Proyecto final de ${esc(CONFIG.materia)}</p>
  <p>${esc(nombresPie)}</p>
  <p>Profesor: ${esc(CONFIG.profesor)} · Calendario: ${esc(CONFIG.calendario)}</p>`;
window.addEventListener("hashchange", router);
router();
