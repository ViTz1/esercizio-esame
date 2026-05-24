# Simulazione prova d'esame: front-end React per e-commerce

## Scenario

Devi realizzare il front-end di un piccolo e-commerce di tecnologia chiamato **Exam Store**.

Il back-end è già disponibile e fornisce API REST documentate. Il tuo compito è creare una Single Page Application front-end in React, usando Bootstrap per layout e componenti grafici.

La prova simula un esame da 6 ore. Non devi modificare il back-end, ma solo consumare correttamente le API.

## Tecnologie richieste

- React.
- React Router, se disponibile durante l'esame.
- Bootstrap.
- JavaScript moderno.
- CSS personale solo dove necessario.
- `fetch` oppure libreria equivalente se consentita dal docente.

## Obiettivo generale

Realizzare un sito front-end completo che permetta di:

1. Visualizzare una home page.
2. Visualizzare il catalogo prodotti.
3. Filtrare, cercare, ordinare e paginare i prodotti.
4. Visualizzare il dettaglio di un prodotto.
5. Gestire un carrello.
6. Applicare un coupon.
7. Completare un checkout.
8. Visualizzare una pagina di conferma ordine.
9. Gestire correttamente loading, errori e stati vuoti.

## Pagine richieste

### 1. Home page

La home page deve contenere:

- navbar principale;
- hero section con titolo, testo introduttivo e pulsante verso il catalogo;
- elenco categorie;
- sezione prodotti in evidenza;
- piccolo blocco con statistiche provenienti da `/api/meta`;
- footer.

Endpoint consigliati:

- `GET /api/meta`
- `GET /api/categories`
- `GET /api/products?featured=true&limit=4`

### 2. Pagina catalogo prodotti

La pagina catalogo deve contenere:

- griglia responsive di prodotti;
- ricerca testuale;
- filtro per categoria;
- filtro disponibilità;
- ordinamento;
- paginazione;
- messaggio se non ci sono prodotti;
- stato di caricamento;
- gestione errore se la chiamata fallisce.

Endpoint consigliato:

```txt
GET /api/products?search=&category=&sort=&page=&limit=&inStock=true
```

### 3. Pagina dettaglio prodotto

La pagina dettaglio deve contenere:

- immagine prodotto;
- nome;
- marca;
- categoria;
- prezzo;
- vecchio prezzo se presente;
- descrizione;
- specifiche tecniche;
- disponibilità;
- recensioni;
- prodotti correlati;
- pulsante per aggiungere al carrello.

Endpoint consigliato:

```txt
GET /api/products/:idOrSlug
```

### 4. Pagina carrello

La pagina carrello deve contenere:

- elenco prodotti aggiunti;
- quantità modificabile;
- pulsante rimozione prodotto;
- riepilogo prezzi;
- campo coupon;
- pulsante svuota carrello;
- pulsante per andare al checkout.

Endpoint consigliati:

- `GET /api/cart`
- `POST /api/cart/items`
- `PATCH /api/cart/items/:productId`
- `DELETE /api/cart/items/:productId`
- `DELETE /api/cart`
- `POST /api/cart/coupon`
- `DELETE /api/cart/coupon`

### 5. Pagina checkout

La pagina checkout deve contenere un form con:

- nome;
- cognome;
- email;
- telefono opzionale;
- indirizzo;
- città;
- CAP;
- metodo di pagamento;
- note opzionali.

Il form deve validare almeno i campi obbligatori lato front-end.

Endpoint consigliato:

```txt
POST /api/orders
```

### 6. Pagina conferma ordine

Dopo il checkout devi mostrare:

- numero ordine;
- stato ordine;
- dati cliente;
- prodotti ordinati;
- totale pagato.

Puoi usare i dati restituiti da `POST /api/orders` oppure leggere l'ordine con:

```txt
GET /api/orders/:id
```

### 7. Pagina 404

Se l'utente visita una rotta non valida, mostra una pagina di errore chiara con pulsante per tornare alla home.

## Requisiti funzionali obbligatori

- La navbar deve permettere di navigare tra home, prodotti e carrello.
- Le chiamate API devono essere centralizzate in almeno un file dedicato, ad esempio `src/services/api.js`.
- I componenti devono essere separati in modo ordinato.
- La UI deve essere responsive.
- Il carrello deve mantenere una sessione stabile usando lo stesso valore di `X-Session-Id`.
- Ogni errore API deve essere mostrato all'utente con un messaggio comprensibile.
- I pulsanti devono essere disabilitati durante le operazioni asincrone più importanti.
- Il checkout non deve partire se il carrello è vuoto.

## Requisiti tecnici consigliati

Struttura suggerita:

```txt
src/
  components/
    AppNavbar.jsx
    Footer.jsx
    ProductCard.jsx
    LoadingSpinner.jsx
    ErrorAlert.jsx
    Pagination.jsx
  pages/
    HomePage.jsx
    ProductsPage.jsx
    ProductDetailPage.jsx
    CartPage.jsx
    CheckoutPage.jsx
    OrderConfirmationPage.jsx
    NotFoundPage.jsx
  services/
    api.js
  utils/
    formatters.js
  App.jsx
  main.jsx
```

## Funzionalità bonus

Queste funzionalità non sono obbligatorie, ma aumentano il livello della soluzione:

- area admin con login;
- creazione prodotto da pannello admin;
- modifica prodotto;
- eliminazione prodotto;
- badge carrello nella navbar;
- persistenza del valore `X-Session-Id` in `localStorage`;
- debounce sulla ricerca prodotti;
- skeleton loading;
- gestione completa degli errori di validazione del checkout;
- pagina preferiti gestita lato front-end;
- filtro per fascia prezzo;
- filtro per brand.

Endpoint admin opzionali:

- `POST /api/auth/login`
- `POST /api/admin/products`
- `PATCH /api/admin/products/:productId`
- `DELETE /api/admin/products/:productId`

## Criteri di valutazione

### Funzionamento

- Le pagine richieste sono presenti.
- Le API sono consumate correttamente.
- Il carrello funziona.
- Il checkout genera un ordine.
- Gli errori non rompono l'app.

### Qualità del codice

- Componenti separati.
- Nomi chiari.
- Stato gestito in modo comprensibile.
- Chiamate API non duplicate inutilmente.
- Nessun codice enorme tutto dentro `App.jsx`.

### UI/UX

- Layout responsive.
- Interfaccia leggibile.
- Feedback durante loading ed errori.
- Navigazione semplice.
- Uso sensato di Bootstrap.

### Completezza

- Filtri e ricerca funzionanti.
- Paginazione funzionante.
- Dettaglio prodotto completo.
- Checkout validato.
- Conferma ordine chiara.

## Tempo consigliato durante le 6 ore

### Prima ora

- Setup progetto React.
- Router.
- Layout base.
- Navbar.
- File API centralizzato.

### Seconda ora

- Home page.
- Categorie.
- Prodotti in evidenza.

### Terza ora

- Catalogo prodotti.
- Ricerca.
- Filtri.
- Ordinamento.
- Paginazione.

### Quarta ora

- Dettaglio prodotto.
- Aggiunta al carrello.
- Pagina carrello.

### Quinta ora

- Checkout.
- Conferma ordine.
- Gestione errori.

### Sesta ora

- Rifinitura UI.
- Responsive.
- Test finale.
- Pulizia codice.

## Regola pratica per non bloccarti

Prima fai funzionare il flusso minimo:

```txt
home → prodotti → dettaglio → aggiungi al carrello → checkout → conferma ordine
```

Solo dopo aggiungi filtri avanzati, admin e dettagli grafici.
