import { cambiaPagina, mostraClassifica } from "./navigazione.js";
import { caricaClassifica, caricaClassificaCostruttori } from "./classifiche.js";
import { caricaCalendario } from "./calendario.js";
import { caricaSimulatore, simulaMondiale } from "./simulatore.js";
import { caricaHome } from "./home.js";
import { inizializzaLingua } from "./lingua.js";
window.cambiaPagina = cambiaPagina;
window.mostraClassifica = mostraClassifica;
window.simulaMondiale = simulaMondiale;
window.aggiornaStagione = async function (annoSelezionato) {
    const selezioniStagione = document.querySelectorAll(".selettore-stagione");
    const stagione = Number(annoSelezionato || selezioniStagione[0].value);
    selezioniStagione.forEach(selezione => {
        selezione.value = String(stagione);
        selezione.disabled = true;
    });
    try {
        await Promise.all([
            caricaClassifica(stagione),
            caricaClassificaCostruttori(stagione),
            caricaCalendario(stagione),
            caricaSimulatore(stagione),
            caricaHome(stagione)
        ]);
    } finally {
        selezioniStagione.forEach(selezione => {
            selezione.disabled = false;
        });
    }
}

function preparaSelettoreStagione() {
    const selezioniStagione = document.querySelectorAll(".selettore-stagione");
    const annoCorrente = new Date().getFullYear();
    selezioniStagione.forEach(selezione => {
        const opzioni = [];
        for (let anno = annoCorrente + 1; anno >= 2020; anno -= 1) {
            opzioni.push(new Option(String(anno), String(anno)));
        }
        selezione.replaceChildren(...opzioni);
        selezione.value = String(annoCorrente);
    });
}

function configuraTema() {
    const pulsante = document.getElementById("cambiaTema");
    const temaSalvato = localStorage.getItem("inf1ght-tema");
    const applicaTema = tema => {
        document.documentElement.dataset.tema = tema;
        pulsante.textContent = tema === "scuro" ? "Tema chiaro" : "Tema scuro";
        pulsante.setAttribute("aria-pressed", String(tema === "scuro"));
    };

    applicaTema(temaSalvato === "scuro" ? "scuro" : "chiaro");
    pulsante.addEventListener("click", () => {
        const tema = document.documentElement.dataset.tema === "scuro" ? "chiaro" : "scuro";
        localStorage.setItem("inf1ght-tema", tema);
        applicaTema(tema);
    });
}

async function inizializzaSito() {
    inizializzaLingua();
    preparaSelettoreStagione();
    configuraTema();
    cambiaPagina("home");
    await window.aggiornaStagione();
}

document.addEventListener("DOMContentLoaded", inizializzaSito);
