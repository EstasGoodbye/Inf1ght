const traduzioni = new Map(Object.entries({
    "Impostazioni": "Settings",
    "Seleziona la stagione": "Select season",
    "Lingua": "Language",
    "Seleziona la lingua": "Select language",
    "Navigazione principale": "Main navigation",
    "Tema scuro": "Dark theme",
    "Tema chiaro": "Light theme",
    "Classifiche": "Standings",
    "Calendario": "Calendar",
    "Simulatore": "Simulator",
    "Stagione": "Season",
    "Caricamento...": "Loading...",
    "Benvenuto su F1 HUB": "Welcome to F1 HUB",
    "Il tuo punto di riferimento per la Formula 1.": "Your Formula 1 hub.",
    "Prossimo weekend": "Next race weekend",
    "Caricamento calendario...": "Loading calendar...",
    "Apri weekend": "Open race weekend",
    "Formula 1, oggi nella storia": "On this day in Formula 1",
    "Mostra la storia di oggi": "Show today's F1 history",
    "Nascondi la storia di oggi": "Hide today's F1 history",
    "Ricerca di eventi storici...": "Searching for historical events...",
    "Top 3 piloti": "Top 3 drivers",
    "Top 3 costruttori": "Top 3 constructors",
    "Caricamento classifica...": "Loading standings...",
    "Ultime notizie F1": "Latest F1 news",
    "Aggiorna": "Refresh",
    "Mostra più": "Show more",
    "Caricamento notizie...": "Loading news...",
    "Notizie Formula 1": "Formula 1 news",
    "Torna alla home": "Back to home",
    "Simulatore mondiale": "Championship simulator",
    "Pilota da seguire": "Driver to follow",
    "Seleziona un pilota": "Select a driver",
    "Costruttore da seguire": "Constructor to follow",
    "Seleziona un costruttore": "Select a constructor",
    "Proiezione fino a fine stagione": "Season-end projection",
    "Calcolo della stima...": "Calculating estimate...",
    "Calcolo della proiezione a fine stagione...": "Calculating the season-end projection...",
    "Quando è matematicamente assegnato il titolo piloti?": "When is the drivers' championship mathematically clinched?",
    "Titolo certo per punti:": "Clinched on points:",
    "il leader ha più punti di quanti ogni rivale possa ancora ottenere. Il massimo residuo considera 25 punti per gara, i punti Sprint previsti dal regolamento della stagione (fino a 8 dal 2022) e, nelle stagioni 2020–2024, l'eventuale punto per il giro veloce.": "the leader has more points than any rival can still score. The maximum remaining points include 25 per race, the season's scheduled Sprint points (up to 8 from 2022) and, in seasons 2020–2024, the possible fastest-lap point.",
    "Parità ancora possibile:": "A tie is still possible:",
    "se un rivale può raggiungere il leader, i punti da soli non bastano a dichiarare il titolo. Il campione può essere stabilito solo se il conteggio degli spareggi lo favorisce: vittorie, poi secondi posti, terzi posti e così via.": "if a rival can catch the leader, points alone are not enough to clinch the title. The champion can be determined only if the tie-break count favours them: wins, then second places, third places, and so on.",
    "Stagione conclusa:": "Season completed:",
    "vince chi ha più punti; a pari punti si applicano gli stessi spareggi. Le decisioni ufficiali e le eventuali penalità possono modificare il conteggio.": "the driver with the most points wins; the same tie-break rules apply if points are level. Official decisions and penalties may change the standings.",
    "La proiezione qui sotto è una stima e non assegna ufficialmente il titolo.": "The projection below is an estimate and does not officially award the title.",
    "Classifica stimata a fine stagione": "Projected drivers' standings at season end",
    "Pos.": "Pos.",
    "Pilota": "Driver",
    "Punti attuali": "Current points",
    "Punti stimati rimanenti": "Projected remaining points",
    "Totale stimato": "Projected total",
    "Esito della simulazione": "Simulation outcome",
    "Classifica costruttori stimata a fine stagione": "Projected constructors' standings at season end",
    "Costruttore": "Constructor",
    "Esito del costruttore selezionato": "Selected constructor's outcome",
    "← Torna al calendario": "← Back to calendar",
    "← Torna indietro": "← Go back",
    "Sessione:": "Session:",
    "Scuderia": "Team",
    "Tempo / Stato": "Time / Status",
    "Punti": "Points",
    "Tipo di classifica": "Standings type",
    "Piloti": "Drivers",
    "Costruttori": "Constructors",
    "Classifica piloti": "Drivers' standings",
    "Posizione": "Position",
    "Vittorie": "Wins",
    "Classifica costruttori": "Constructors' standings",
    "Calendario e risultati dei Gran Premi.": "Grand Prix calendar and results.",
    "Concluso": "Completed",
    "In corso": "In progress",
    "Da disputare": "Upcoming",
    "Verifica non disponibile": "Status unavailable",
    "Circuito": "Circuit",
    "Località": "Location",
    "Data": "Date",
    "Stato": "Status",
    "Prove libere 1": "Practice 1",
    "Prove libere 2": "Practice 2",
    "Prove libere 3": "Practice 3",
    "Qualifiche Sprint": "Sprint qualifying",
    "Qualifiche": "Qualifying",
    "Gara": "Race",
    "Squalificato": "Disqualified",
    "Non partito": "Did not start",
    "Ritirato": "Retired",
    "Vincitore": "Winner",
    "N/D": "N/A",
    "Errore": "Error",
    "Nessun tempo disponibile per questa sessione.": "No lap times found for this session.",
    "Impossibile caricare il calendario: verifica la connessione e riprova.": "Unable to load the calendar: check your connection and try again.",
    "Nessun risultato disponibile per questa sessione.": "No results available for this session.",
    "Calendario 2027 non disponibile al momento.": "The 2027 calendar is currently unavailable.",
    "OpenF1": "OpenF1",
    "Il calendario {anno} non è ancora stato pubblicato.": "The {anno} calendar has not been published yet.",
    "Risultati non ancora disponibili: la sessione deve ancora disputarsi.": "Results are not available yet: the session has not taken place.",
    "Fonte alternativa OpenF1; il numero di vittorie non è fornito.": "Alternative source: OpenF1; the number of wins is not provided.",
    "Classifica non disponibile.": "Standings unavailable.",
    "Nessun dato disponibile per questa stagione.": "No data available for this season.",
    "Scuderia non disponibile": "Team unavailable",
    "Risultati storici Jolpica": "Jolpica historical results",
    "Archivio storico consultato:": "Historical archive consulted:",
    "Approfondisci:": "Read more:",
    "Weekend F1": "F1 weekend",
    "Il calendario {anno} non è ancora disponibile.": "The {anno} calendar is not available yet.",
    "Non ci sono altri weekend in programma in questa stagione.": "There are no more race weekends scheduled this season.",
    "Weekend in corso": "Race weekend in progress",
    "Stima non disponibile: non risultano ancora weekend disputati in questa stagione.": "Estimate unavailable: no race weekends have taken place this season.",
    "Classifica piloti non disponibile.": "Drivers' standings unavailable.",
    "Classifica costruttori non disponibile.": "Constructors' standings unavailable.",
    "Non ancora disponibile": "Not available yet",
    "Caricamento statistiche...": "Loading statistics...",
    "Statistiche stagione {anno}": "Season {anno} statistics",
    "Numero": "Number",
    "Non ancora disponibili": "Not available yet",
    "Dati non disponibili": "Data unavailable",
    "Non disponibile": "Unavailable",
    "Miglior posizione in gara": "Best race finish",
    "Miglior posizione in qualifica": "Best qualifying position",
    "Fonte alternativa OpenF1.": "Alternative source: OpenF1.",
    "Classifica da OpenF1: i punti sono aggiornati all'ultimo Gran Premio disponibile.": "Standings from OpenF1: points are up to date through the latest available Grand Prix.",
    "Impossibile aggiornare il feed Sky Sport.": "Could not refresh the Sky Sport feed.",
    "Notizie F1 momentaneamente non disponibili da Sky Sport.": "F1 news from Sky Sport are temporarily unavailable.",
    "Fonte: Sky Sport · aggiornato il": "Source: Sky Sport · updated at",
    "Dati non ancora disponibili": "Data not available yet",
    "Caricamento piloti...": "Loading drivers...",
    "Caricamento costruttori...": "Loading constructors...",
    "La simulazione non è disponibile.": "The simulation is unavailable.",
    "Nessun risultato di gara disponibile per il {anno}; la stima a fine stagione non è calcolabile.": "No race results are available for {anno}; the season-end estimate cannot be calculated.",
    "La stagione {anno} non è ancora iniziata o i suoi dati non sono stati pubblicati.": "The {anno} season has not started yet or its data has not been published.",
    "La stagione {anno} risulta conclusa: la classifica stimata coincide con quella attuale.": "The {anno} season is complete: the projected standings match the current standings.",
    "Classifica piloti {anno} non disponibile.": "Drivers' standings for {anno} are unavailable.",
    "Classifica costruttori {anno} non disponibile.": "Constructors' standings for {anno} are unavailable.",
    "Impossibile calcolare la stima:": "Could not calculate the estimate:",
    "Alcuni dati provengono dalla fonte alternativa OpenF1.": "Some data comes from the alternative source OpenF1.",
    "Classifica": "Standings"
}));

const nodiOriginali = new WeakMap();
const attributiOriginali = new WeakMap();
let linguaCorrente = "it";
const corrispondenzeDinamiche = [
    [/^Il calendario (\d{4}) non è ancora stato pubblicato\.$/, "The $1 calendar has not been published yet."],
    [/^Il calendario (\d{4}) non è ancora disponibile\.$/, "The $1 calendar is not available yet."],
    [/^Classifica piloti (\d{4}) non disponibile\.$/, "Drivers' standings for $1 are unavailable."],
    [/^Classifica costruttori (\d{4}) non disponibile\.$/, "Constructors' standings for $1 are unavailable."],
    [/^Statistiche stagione (\d{4})$/, "Season $1 statistics"],
    [/^Circuito: (.+)$/, "Circuit: $1"],
    [/^Località: (.+)$/, "Location: $1"],
    [/^Data: (.+)$/, "Date: $1"],
    [/^Stato: (.+)$/, (_, stato) => `Status: ${traduzioni.get(stato) || stato}`],
    [/^Orario: (.+) \(ora locale\)\.$/, "Time: $1 (local time)."],
    [/^Pilota #(\d+)$/, "Driver #$1"],
    [/^Logo (.+)$/, "$1 logo"],
    [/^Numero (.+)$/, "Number $1"],
    [/^Approfondisci: (.+)$/, "Read more: $1"],
    [/^e altri (\d+) weekend$/, "and $1 other weekends"],
    [/^Calendario (\d{4}) fornito da (.+)\.$/, "$1 calendar provided by $2."],
    [/^Fonte: Sky Sport · aggiornato il (.+)\.$/, "Source: Sky Sport · updated at $1."],
    [/^Fonte dei risultati: (.+)$/, "Results source: $1"],
    [/^(.+): sessione non ancora disputata\.(.*)$/, "$1: session has not taken place yet.$2"],
    [/^(.+): risultati non disponibili\. Fonte alternativa: OpenF1\.(.*)$/, "$1: results unavailable. Alternative source: OpenF1.$2"],
    [/^OpenF1 offre risultati storici a partire dalla stagione 2023\.$/, "OpenF1 provides historical results from the 2023 season onward."],
    [/^OpenF1 non ha dati per questa sessione o questo weekend\.$/, "OpenF1 has no data for this session or race weekend."],
    [/^OpenF1 non ha tempi sul giro validi per questa sessione\.$/, "OpenF1 has no valid lap times for this session."],
    [/^Errore nel caricamento dei dati OpenF1\. Dettaglio: (.+)$/, "Could not load OpenF1 data. Details: $1"],
    [/^Impossibile calcolare la stima: (.+)$/, "Could not calculate the estimate: $1"],
    [/^Seleziona un pilota per evidenziare la sua posizione stimata\.$/, "Select a driver to highlight their projected position."],
    [/^Seleziona un costruttore per evidenziare la sua posizione stimata\.$/, "Select a constructor to highlight its projected position."],
    [/^Il pilota selezionato non è presente nella classifica\.$/, "The selected driver is not in the standings."],
    [/^Il costruttore selezionato non è presente nella classifica\.$/, "The selected constructor is not in the standings."],
    [/^Nessun risultato di gara disponibile per il (\d{4}); la stima a fine stagione non è calcolabile\.$/, "No race results are available for $1; the season-end estimate cannot be calculated."],
    [/^La stagione (\d{4}) non è ancora iniziata o i suoi dati non sono stati pubblicati\.$/, "The $1 season has not started yet or its data has not been published."],
    [/^La stagione (\d{4}) risulta conclusa: la classifica stimata coincide con quella attuale\.$/, "The $1 season is complete: the projected standings match the current standings."],
    [/^(.+): posizione stimata (\d+) a fine stagione, con (.+) punti attuali e (.+) punti stimati sui (\d+) weekend rimanenti, per un totale di (.+)\.$/, "$1: projected position $2 at season end, with $3 current points and $4 projected points across the remaining $5 weekends, for a total of $6."],
    [/^Stima basata sulla media degli ultimi (\d+) weekend disputati \((.+)\), includendo i punti sprint quando presenti, proiettata sui (\d+) weekend rimanenti\.(.*)$/, "Estimate based on the average from the last $1 completed weekends ($2), including Sprint points where applicable, projected across the remaining $3 weekends.$4"],
    [/^Stima a fine stagione basata sulla media degli ultimi (\d+) weekend disputati e proiettata sui (\d+) weekend rimanenti\.(.*)$/, "Season-end estimate based on the average from the last $1 completed weekends, projected across the remaining $2 weekends.$3"],
    [/^Formula 1, nella storia · (.+) \(prova\)$/, "On this day in Formula 1 · $1 (preview)"]
];

function traduciTesto(testo) {
    if (linguaCorrente !== "en") {
        return testo;
    }

    const inizio = testo.match(/^\s*/)[0];
    const fine = testo.match(/\s*$/)[0];
    const frase = testo.slice(inizio.length, testo.length - fine.length);
    const traduzione = traduzioni.get(frase);
    if (traduzione) {
        return `${inizio}${traduzione}${fine}`;
    }

    for (const [espressione, modello] of corrispondenzeDinamiche) {
        if (espressione.test(frase)) {
            return `${inizio}${frase.replace(espressione, modello)}${fine}`;
        }
    }

    return testo;
}

function localizzaNodo(testo) {
    if (!nodiOriginali.has(testo)) {
        nodiOriginali.set(testo, testo.data);
    }
    const tradotto = traduciTesto(nodiOriginali.get(testo));
    if (testo.data !== tradotto) {
        testo.data = tradotto;
    }
}

function localizzaAttributi(elemento) {
    ["aria-label", "alt", "title"].forEach(nome => {
        if (!elemento.hasAttribute(nome)) {
            return;
        }
        let valori = attributiOriginali.get(elemento);
        if (!valori) {
            valori = new Map();
            attributiOriginali.set(elemento, valori);
        }
        if (!valori.has(nome)) {
            valori.set(nome, elemento.getAttribute(nome));
        }
        const tradotto = traduciTesto(valori.get(nome));
        if (elemento.getAttribute(nome) !== tradotto) {
            elemento.setAttribute(nome, tradotto);
        }
    });
}

function localizzaSottoalbero(radice) {
    if (radice.nodeType === Node.TEXT_NODE) {
        localizzaNodo(radice);
        return;
    }

    if (radice.nodeType !== Node.ELEMENT_NODE && radice.nodeType !== Node.DOCUMENT_NODE) {
        return;
    }

    if (radice.nodeType === Node.ELEMENT_NODE) {
        localizzaAttributi(radice);
    }
    const elementi = radice.querySelectorAll
        ? radice.querySelectorAll("[aria-label], [alt], [title]")
        : [];
    elementi.forEach(localizzaAttributi);

    const testo = document.createTreeWalker(radice, NodeFilter.SHOW_TEXT);
    let nodo;
    while ((nodo = testo.nextNode())) {
        if (!nodo.parentElement.closest("script, style")) {
            localizzaNodo(nodo);
        }
    }
}

function impostaLingua(lingua) {
    linguaCorrente = lingua === "en" ? "en" : "it";
    document.documentElement.lang = linguaCorrente;
    localStorage.setItem("inf1ght-lingua", linguaCorrente);
    localizzaSottoalbero(document.documentElement);
}

export function getLingua() {
    return linguaCorrente;
}

export function inizializzaLingua() {
    const selettore = document.getElementById("lingua");
    const linguaSalvata = localStorage.getItem("inf1ght-lingua");
    linguaCorrente = linguaSalvata === "en" ? "en" : "it";
    selettore.value = linguaCorrente;
    selettore.addEventListener("change", () => impostaLingua(selettore.value));
    impostaLingua(linguaCorrente);

    const osservatore = new MutationObserver(modifiche => {
        modifiche.forEach(modifica => {
            if (modifica.type === "characterData") {
                localizzaNodo(modifica.target);
            } else {
                modifica.addedNodes.forEach(localizzaSottoalbero);
            }
        });
    });
    osservatore.observe(document.documentElement, {
        childList: true,
        characterData: true,
        subtree: true
    });
}
