# Fazzini Pollami

Sito vetrina e negozio di Fazzini Pollami: uova fresche di galline livornesi bianche e galletti moroseta, a Casargo (Valsassina).

- Sito pubblicato con GitHub Pages dal branch `main`.
- Pagine: `index.html`, `negozio.html`, `galline.html`, `storia.html`, `consegna.html`, `sconti.html`, `app.html`, `privacy.html`.
- Logica di carrello, ordini, lettore musicale e installazione app: `cart.js`. Stili: `style.css`.
- Gli ordini arrivano via WhatsApp o e-mail (indirizzo mascherato sul sito per ridurre lo spam); pagamento alla consegna o PayPal.

## Come modificare

1. Crea un branch da `main`.
2. Modifica i file HTML/CSS/JS.
3. Apri una pull request verso `main` e uniscila dopo la verifica: GitHub Pages aggiorna il sito.
4. Se cambi pagine o file principali, aggiorna anche la lista `CORE` e il nome `CACHE` in `sw.js`, così l'app sul telefono riceve la nuova versione.
