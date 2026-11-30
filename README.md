# Project Grimoire

**Project Grimoire** è una libreria interattiva di componenti UI pensata per sviluppatori. Il nome richiama sia l'alias dell'autore, *Grim*, sia l'idea di un grimorio: una raccolta di elementi pronti da esplorare, adattare e riutilizzare.

L'obiettivo è rendere ogni componente più di un semplice snippet: chi visita il sito potrà partire da preset creati dall'autore, osservarne il risultato e modificarli direttamente per ottenere una variante adatta al proprio progetto.

## Visione del prodotto

Grimoire raccoglierà componenti comuni dell'interfaccia — ad esempio header, hero, button e sezioni di layout — disponibili come preset per Angular e React.

Per ogni componente, l'esperienza prevista è:

- visualizzare il componente e le sue varianti;
- scegliere un preset come punto di partenza;
- modificare dal vivo HTML, CSS/SCSS e linguaggi derivati supportati;
- vedere immediatamente l'anteprima delle modifiche;
- copiare il codice del componente da riutilizzare nel proprio progetto;
- creare e confrontare più versioni dello stesso componente in base a esigenze diverse.

L'obiettivo non è solo catalogare componenti, ma offrire uno spazio pratico di sperimentazione: una libreria dove adattare rapidamente design e codice prima di integrarli in un'applicazione reale.

## Stato attuale

Il progetto è inizializzato con Angular 22. L'implementazione della libreria, dei preset e dell'editor live verrà definita e sviluppata progressivamente; al momento il focus è stabilire basi solide, testabili, accessibili e manutenibili.

## Sviluppo locale

Per avviare il server di sviluppo:

```bash
npm start
```

L'applicazione sarà disponibile su `http://localhost:4200/` e si aggiornerà automaticamente durante le modifiche.

## Comandi utili

```bash
# Build di produzione
npm run build

# Test unitari
npm test
```

## Principi tecnici

- Angular moderno con componenti standalone, signal e TypeScript strict;
- componenti piccoli, riutilizzabili e accessibili;
- conformità WCAG AA e verifiche AXE;
- architettura pronta a crescere verso preset e output sia Angular sia React.
