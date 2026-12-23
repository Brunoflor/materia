# Materia

Sito statico di Materia.

- `/` collezione: Balloon Dog, Pen Lamp, Coming Soon.
- `/balloon-dog/` e `/pen-lamp/` schede dei prodotti, `/carrello/` carrello, `termini.html` e `privacy.html`.
- `/preventivi/nome-cliente/` un preventivo per cliente, ognuno con il suo link.

## Prezzi e carrello

Il prezzo di un prodotto sta in due punti: la sua pagina e `PRODUCTS` in `js/carrello.js`. I preventivi hanno il loro prezzo a parte.
Il carrello resta nel browser del visitatore. "Conferma prenotazione" non invia ancora nulla: va collegato a un servizio di ordini o pagamento.

## Nuovo preventivo

1. Copia la cartella `preventivi/emanuele-de-crescenzo` e chiamala `preventivi/nome-cliente` (minuscolo, trattini al posto degli spazi).
2. In `index.html` e `preventivo.html` cambia nome del cliente, prodotto e prezzo.
3. Sostituisci `nome.m4a` con la voce che dice il nuovo nome, oppure cancella il file e togli `data-voice` da `index.html`.

La pagina `/preventivi/` non elenca i clienti di proposito: il sito è pubblico.
