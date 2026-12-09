# EpiBooks · W9-D4

Esercizio W9-D4: data fetching e CRUD con i commenti di striveschool-api.

Cliccando un libro si apre una finestra modale (`Modal` di React Bootstrap) con `CommentArea`, che carica i commenti in `componentDidMount`; chiudendo la modale il componente si smonta. La UI ha tre stati (caricamento, errore, dati): `isLoading` torna a `false` nel `finally`, gli errori HTTP diventano `throw new Error(...)` e la richiesta in corso si annulla con `AbortController` in `componentWillUnmount`. Dopo POST e DELETE la lista si ricarica.

## Requisiti

Node.js 22.12 o superiore (consigliato Node 24 LTS).

## Avvio

```bash
npm install
npm run dev
```

## Variabili d'ambiente

Copia `.env.example` in `.env` e inserisci i valori, poi **riavvia** `npm run dev` (Vite legge `.env` solo all'avvio):

- `VITE_API_TOKEN`: il tuo token personale di striveschool-api (https://striveschool-api.herokuapp.com/)

Vite espone al codice solo le variabili che iniziano con `VITE_` (`import.meta.env.VITE_…`). Il file `.env` è nel `.gitignore`: non va mai caricato su Git.

## Script

- `npm run dev`: server di sviluppo su http://localhost:5173
- `npm run build`: build di produzione in `dist/`
- `npm run preview`: anteprima della build
- `npm run lint`: controllo del codice con oxlint (regole degli hook incluse)
