// Cart kept in the visitor's own browser: there is no server behind this site.
// To change a price, change it here and on the product page.
const PRODUCTS = {
  "balloon-dog": { name: "Balloon Dog", price: 15, note: "Edizione limitata a 100 pezzi — 47/100", img: "../img/balloon-vista-1.webp" },
  "pen-lamp": { name: "Pen Lamp", price: 149, note: "Edizione limitata a 100 pezzi — 12/100", img: "../img/vista-1.jpg" }
};
const KEY = "materia-carrello";
let cart = {};

function readCart() {
  cart = {};
  try {
    const saved = JSON.parse(localStorage.getItem(KEY)) || {};
    for (const id in PRODUCTS) {
      const n = Math.floor(Number(saved[id]));
      if (n > 0) cart[id] = Math.min(n, 99);
    }
  } catch (_) {}
}
function setQty(id, n) {
  if (n > 0) cart[id] = Math.min(n, 99); else delete cart[id];
  try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch (_) {}
  render();
}
const euro = (n) => n + "\u00a0€";

function render() {
  const ids = Object.keys(cart);
  const pieces = ids.reduce((sum, id) => sum + cart[id], 0);
  document.querySelectorAll("[data-cart-count]").forEach((el) => { el.textContent = pieces; });

  const box = document.getElementById("cart");
  if (!box) return;
  if (!ids.length) {
    box.innerHTML = '<p class="empty">Il carrello è vuoto.</p><a class="back" href="../#collezione">Vai alla collezione</a>';
    return;
  }
  const total = euro(ids.reduce((sum, id) => sum + cart[id] * PRODUCTS[id].price, 0));
  box.innerHTML = `<div class="cart-body">
    <div class="cart-items">${ids.map((id) => {
      const p = PRODUCTS[id];
      return `<div class="cart-item">
        <a class="thumb" href="../${id}/"><img src="${p.img}" alt="${p.name}"></a>
        <div class="cart-info">
          <div class="cart-name"><p>${p.name}</p><p>${euro(p.price * cart[id])}</p></div>
          <p class="cart-note">${p.note}</p>
          <div class="cart-actions">
            <div class="qty">
              <button type="button" data-id="${id}" data-step="-1" aria-label="Diminuisci quantità di ${p.name}">−</button>
              <span aria-live="polite">${cart[id]}</span>
              <button type="button" data-id="${id}" data-step="1" aria-label="Aumenta quantità di ${p.name}">+</button>
            </div>
            <button class="remove" type="button" data-id="${id}" data-step="remove" aria-label="Rimuovi ${p.name}">Rimuovi</button>
          </div>
        </div>
      </div>`;
    }).join("")}</div>
    <div class="summary">
      <h2>Riepilogo prenotazione</h2>
      <div class="sum"><span>Subtotale</span><span>${total}</span></div>
      <div class="sum"><span>Consegna</span><span class="free">In omaggio</span></div>
      <div class="rule"></div>
      <div class="sum grand"><span>Totale</span><strong>${total}</strong></div>
      <button class="cta" type="button" id="confirm">Conferma prenotazione</button>
      <p class="sent" role="status" id="confirm-note"></p>
    </div>
  </div>`;
}

document.addEventListener("click", (e) => {
  const add = e.target.closest("[data-add]");
  if (add) {
    readCart();
    setQty(add.dataset.add, (cart[add.dataset.add] || 0) + 1);
    add.classList.add("done");
    add.setAttribute("aria-label", "Aggiunto al carrello");
    clearTimeout(add.timer);
    add.timer = setTimeout(() => { add.classList.remove("done"); add.removeAttribute("aria-label"); }, 1800);
    return;
  }
  const step = e.target.closest("[data-step]");
  if (step) {
    const { id, step: by } = step.dataset;
    setQty(id, by === "remove" ? 0 : cart[id] + Number(by));
    // the list is redrawn: keep the keyboard on the same button
    const again = document.querySelector(`[data-id="${id}"][data-step="${by}"]`);
    if (again) again.focus({ preventScroll: true });
    return;
  }
  if (e.target.closest("#confirm")) {
    // No order or payment service is connected yet: say so instead of pretending
    const note = document.getElementById("confirm-note");
    note.textContent = "Le prenotazioni online non sono ancora attive: nessun ordine è stato inviato.";
    note.classList.add("show");
  }
});
// another tab changed the cart, or the page came back with the back button
window.addEventListener("storage", () => { readCart(); render(); });
window.addEventListener("pageshow", () => { readCart(); render(); });
readCart();
render();
