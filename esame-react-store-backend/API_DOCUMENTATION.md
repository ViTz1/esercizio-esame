# API Documentation - Exam Store

Base URL:

```txt
http://127.0.0.1:3333
```

Formato risposta corretta:

```json
{
  "success": true,
  "data": {}
}
```

Formato risposta con errore:

```json
{
  "success": false,
  "error": {
    "code": "ERROR_CODE",
    "message": "Messaggio leggibile",
    "details": null
  }
}
```

## Header utili

Per JSON:

```txt
Content-Type: application/json
```

Per carrello:

```txt
X-Session-Id: tua-sessione-stabile
```

Per admin:

```txt
Authorization: Bearer exam-admin-token
```

## Utility

### GET /api/health

Controlla se il server è attivo.

### GET /api/meta

Restituisce statistiche e opzioni generali.

Esempio:

```bash
curl "http://127.0.0.1:3333/api/meta"
```

## Categorie

### GET /api/categories

Restituisce tutte le categorie con il numero di prodotti associati.

Esempio:

```bash
curl "http://127.0.0.1:3333/api/categories"
```

## Prodotti

### GET /api/products

Restituisce i prodotti con filtri, ordinamento e paginazione.

Query params disponibili:

| Parametro | Esempio | Descrizione |
|---|---:|---|
| `search` | `notebook` | Ricerca testuale su nome, descrizione, brand, tag e categoria. |
| `category` | `notebook` | Slug categoria oppure id categoria. |
| `brand` | `Aster` | Filtro per brand. |
| `minPrice` | `100` | Prezzo minimo. |
| `maxPrice` | `800` | Prezzo massimo. |
| `featured` | `true` | Solo prodotti in evidenza. |
| `inStock` | `true` | Solo prodotti disponibili. |
| `sort` | `price_asc` | Ordinamento. |
| `page` | `1` | Pagina corrente. |
| `limit` | `8` | Numero elementi per pagina, massimo 50. |
| `_delay` | `800` | Ritardo artificiale in millisecondi, massimo 3000. |

Valori `sort`:

```txt
price_asc
price_desc
rating_desc
name_asc
newest
```

Esempi:

```bash
curl "http://127.0.0.1:3333/api/products"
```

```bash
curl "http://127.0.0.1:3333/api/products?search=notebook&category=notebook&sort=price_asc&page=1&limit=6"
```

```bash
curl "http://127.0.0.1:3333/api/products?featured=true&limit=4"
```

### GET /api/products/:idOrSlug

Restituisce il dettaglio di un prodotto, con recensioni e prodotti correlati.

Esempi:

```bash
curl "http://127.0.0.1:3333/api/products/prd-1001"
```

```bash
curl "http://127.0.0.1:3333/api/products/asterbook-pro-14"
```

## Recensioni

### GET /api/reviews

Restituisce tutte le recensioni.

### GET /api/reviews?productId=prd-1001

Restituisce le recensioni di un prodotto.

## Coupon

### GET /api/coupons

Restituisce i coupon disponibili.

Coupon disponibili:

| Codice | Effetto |
|---|---|
| `STUDENT10` | 10% di sconto con subtotale minimo di 100 €. |
| `FREESHIP` | Sconto sulla spedizione con subtotale minimo di 80 €. |
| `EXAM25` | 25 € di sconto con subtotale minimo di 250 €. |

## Carrello

Il carrello usa l'header `X-Session-Id`. Se non lo passi, viene usata la sessione `guest-session`.

### GET /api/cart

Legge il carrello corrente.

```bash
curl "http://127.0.0.1:3333/api/cart" \
  -H "X-Session-Id: demo-session"
```

### POST /api/cart/items

Aggiunge un prodotto al carrello.

Body:

```json
{
  "productId": "prd-1001",
  "quantity": 1
}
```

Esempio:

```bash
curl -X POST "http://127.0.0.1:3333/api/cart/items" \
  -H "Content-Type: application/json" \
  -H "X-Session-Id: demo-session" \
  -d '{"productId":"prd-1001","quantity":1}'
```

### PATCH /api/cart/items/:productId

Aggiorna la quantità di un prodotto nel carrello.

Body:

```json
{
  "quantity": 2
}
```

Se `quantity` è `0`, il prodotto viene rimosso.

### DELETE /api/cart/items/:productId

Rimuove un prodotto dal carrello.

### DELETE /api/cart

Svuota il carrello.

### POST /api/cart/coupon

Applica un coupon.

Body:

```json
{
  "code": "STUDENT10"
}
```

### DELETE /api/cart/coupon

Rimuove il coupon applicato.

## Ordini

### POST /api/orders

Crea un ordine partendo dal carrello corrente.

Body:

```json
{
  "customer": {
    "firstName": "Mario",
    "lastName": "Rossi",
    "email": "mario.rossi@example.com",
    "phone": "3331234567",
    "address": "Via Roma 1",
    "city": "Torino",
    "zip": "10100"
  },
  "paymentMethod": "card",
  "notes": "Consegna al pomeriggio"
}
```

Esempio:

```bash
curl -X POST "http://127.0.0.1:3333/api/orders" \
  -H "Content-Type: application/json" \
  -H "X-Session-Id: demo-session" \
  -d '{"customer":{"firstName":"Mario","lastName":"Rossi","email":"mario.rossi@example.com","phone":"3331234567","address":"Via Roma 1","city":"Torino","zip":"10100"},"paymentMethod":"card","notes":""}'
```

### GET /api/orders/:id

Legge un ordine creato durante la sessione del server.

Gli ordini sono in memoria: se riavvii il server vengono persi.

## Auth admin opzionale

### POST /api/auth/login

Body:

```json
{
  "email": "admin@exam.local",
  "password": "Exam123!"
}
```

Risposta corretta:

```json
{
  "success": true,
  "data": {
    "token": "exam-admin-token",
    "user": {
      "id": "usr-admin",
      "name": "Exam Admin",
      "email": "admin@exam.local",
      "role": "admin"
    }
  }
}
```

## Rotte admin opzionali

Richiedono:

```txt
Authorization: Bearer exam-admin-token
```

### POST /api/admin/products

Crea un nuovo prodotto.

Campi minimi obbligatori:

```json
{
  "name": "Nuovo prodotto",
  "categoryId": "cat-accessori",
  "brand": "DemoBrand",
  "price": 99.99,
  "stock": 10,
  "shortDescription": "Descrizione breve",
  "description": "Descrizione completa"
}
```

### PATCH /api/admin/products/:productId

Aggiorna parzialmente un prodotto.

Esempio:

```json
{
  "price": 89.99,
  "stock": 4
}
```

### DELETE /api/admin/products/:productId

Elimina un prodotto.
