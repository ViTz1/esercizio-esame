# Esame React Store Backend

Back-end REST locale per esercitarti su una prova d'esame front-end con React e Bootstrap.

Il progetto simula un e-commerce completo: prodotti, categorie, filtri, dettaglio prodotto, carrello, coupon, checkout, ordine e piccola area admin opzionale.

## Versioni consigliate

- Node.js: 24 LTS consigliato, oppure Node.js >= 20.11.0.
- React per il front-end da creare: React 19.
- Bootstrap per il front-end da creare: Bootstrap 5.3.

Il back-end non usa dipendenze esterne: è scritto con il modulo HTTP nativo di Node.js.

## Avvio

Apri il terminale dentro questa cartella e lancia:

```bash
npm start
```

Oppure, durante lo sviluppo:

```bash
npm run dev
```

L'API parte su:

```txt
http://127.0.0.1:3333
```

Test rapido:

```bash
curl http://127.0.0.1:3333/api/health
```

## Uso con React

Nel tuo progetto React puoi impostare una costante:

```js
const API_BASE_URL = "http://127.0.0.1:3333";
```

E fare richieste con `fetch`:

```js
const response = await fetch(`${API_BASE_URL}/api/products`);
const result = await response.json();
```

Per il carrello usa sempre lo stesso header `X-Session-Id`, altrimenti il back-end userà il carrello guest predefinito.

```js
await fetch(`${API_BASE_URL}/api/cart/items`, {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    "X-Session-Id": "vittorio-demo-session"
  },
  body: JSON.stringify({
    productId: "prd-1001",
    quantity: 1
  })
});
```

## File inclusi

- `CONSEGNA_ESAME.md`: traccia completa della prova.
- `API_DOCUMENTATION.md`: documentazione degli endpoint.
- `server.mjs`: server REST locale.
- `test_api.http`: richieste pronte per VS Code REST Client.
- `package.json`: script di avvio.

## Credenziali area admin opzionale

Endpoint login:

```txt
POST /api/auth/login
```

Credenziali:

```txt
email: admin@exam.local
password: Exam123!
```

Token restituito:

```txt
exam-admin-token
```

Per le rotte admin usa:

```txt
Authorization: Bearer exam-admin-token
```
