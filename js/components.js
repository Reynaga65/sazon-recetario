// Componentes reutilizables: devuelven HTML como texto.
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

const Chips = r => `<p class="chips"><span>${esc(r.cat)}</span><span>${r.min} min</span><span>${r.porciones} porciones</span></p>`;

const BotonFav = (id, on) => `<button class="fav${on ? " on" : ""}" data-fav="${esc(id)}" aria-label="Marcar como favorita">${on ? "♥" : "♡"}</button>`;

const Tarjeta = (r, on, esPropia = false) => `<article class="card">
  <a href="#/receta/${esc(r.id)}"><span class="emoji">${esc(r.emoji)}</span><h3>${esc(r.nombre)}</h3></a>
  ${Chips(r)}${esPropia ? `<p class="chips"><span>Tu receta</span></p>` : ""}${BotonFav(r.id, on)}</article>`;

const Lista = (rs, favs, vacio = "No hay recetas para mostrar.") =>
  rs.length
    ? `<div class="grid">${rs.map(r => Tarjeta(r, favs.includes(r.id), String(r.id).startsWith("u"))).join("")}</div>`
    : `<p class="empty">${vacio}</p>`;

const Dato = (n, t) => `<div class="dato"><b>${n}</b><span>${t}</span></div>`;
