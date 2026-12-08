// Indirizzo a cui arrivano le richieste di preventivo.
const QUOTE_EMAIL = "preventivi@example.com";
const UNIT_PRICE = 149;

const form = document.getElementById("preventivo");
const qty = document.getElementById("quantita");
const stima = document.getElementById("stima");
const sent = document.getElementById("sent");
const eur = new Intl.NumberFormat("it-IT", { style: "currency", currency: "EUR", maximumFractionDigits: 0 });

function quantity() {
  const n = parseInt(qty.value, 10);
  return Number.isFinite(n) && n > 0 ? n : 1;
}

function updateEstimate() {
  stima.textContent = eur.format(quantity() * UNIT_PRICE);
}

qty.addEventListener("input", updateEstimate);
updateEstimate();

form.addEventListener("submit", (e) => {
  e.preventDefault();
  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }
  const d = new FormData(form);
  const body = [
    "Richiesta di preventivo — Pen Lamp",
    "",
    `Nome: ${d.get("nome")}`,
    `Email: ${d.get("email")}`,
    `Telefono: ${d.get("telefono") || "-"}`,
    `Quantità: ${quantity()}`,
    `Colore tappo: ${d.get("tappo")}`,
    `Stima indicativa: ${eur.format(quantity() * UNIT_PRICE)}`,
    "",
    `Note: ${d.get("note") || "-"}`,
  ].join("\n");
  const subject = `Preventivo Pen Lamp — ${d.get("nome")}`;
  window.location.href = `mailto:${QUOTE_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  sent.textContent = "Si è aperta la tua app email con la richiesta già compilata: premi Invia per mandarcela.";
  sent.classList.add("show");
});
