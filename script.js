// Alle Haushaltsaufgaben werden in diesem Array gespeichert.
let aufgaben = ladeAufgaben();

const aufgabenListe = document.getElementById("aufgaben-liste");

// Daten aus dem Browser-Speicher laden.
function ladeAufgaben() {
  const gespeicherteAufgaben = localStorage.getItem("aufgaben");

  if (gespeicherteAufgaben === null) {
    return [];
  }

  try {
    const aufgabenAusSpeicher = JSON.parse(gespeicherteAufgaben);
    return Array.isArray(aufgabenAusSpeicher) ? aufgabenAusSpeicher : [];
  } catch (fehler) {
    return [];
  }
}

// Fehlende Standardaufgaben ergänzen, ohne vorhandene Daten zu überschreiben.
function ergaenzeFehlendeAufgaben() {
  const aufgabenNamen = ["Geschirrspüler", "Waschmaschine", "Tumbler"];
  let wurdeErgaenzt = false;

  for (const name of aufgabenNamen) {
    const vorhandeneAufgabe = aufgaben.find(function (aufgabe) {
      return aufgabe.name === name;
    });

    if (!vorhandeneAufgabe) {
      aufgaben.push({
        name: name,
        zuletztGestartet: "",
        zuletztAusgeraeumt: "",
        sauber: false
      });
      wurdeErgaenzt = true;
    }
  }

  if (wurdeErgaenzt) {
    localStorage.setItem("aufgaben", JSON.stringify(aufgaben));
  }
}

// Einen fehlenden Datumswert verständlich anzeigen.
function zeigeDatum(datum) {
  if (typeof datum === "string" && datum !== "") {
    return datum;
  }

  return "Noch nicht erfasst";
}

// Das heutige Datum im benötigten Format liefern.
function heutigesDatum() {
  const heute = new Date();
  const tag = String(heute.getDate()).padStart(2, "0");
  const monat = String(heute.getMonth() + 1).padStart(2, "0");
  return tag + "." + monat + "." + heute.getFullYear();
}

// Nur ein Datum einer bestimmten Haushaltsaufgabe aktualisieren.
function aktualisiereTermin(name, feld) {
  if (feld !== "zuletztGestartet" && feld !== "zuletztAusgeraeumt") {
    return;
  }

  const aufgabe = aufgaben.find(function (eintrag) {
    return eintrag.name === name;
  });

  if (!aufgabe) {
    return;
  }

  aufgabe[feld] = heutigesDatum();
  localStorage.setItem("aufgaben", JSON.stringify(aufgaben));
  zeigeAlleAufgaben();
}

// Alle Haushaltsaufgaben in einer Übersicht anzeigen.
function zeigeAlleAufgaben() {
  aufgabenListe.textContent = "";
  const angezeigteNamen = [];
  const aufgabenNamen = ["Geschirrspüler", "Waschmaschine", "Tumbler"];

  for (const aufgabe of aufgaben) {
    if (!aufgabenNamen.includes(aufgabe.name)) {
      continue;
    }

    if (angezeigteNamen.includes(aufgabe.name)) {
      continue;
    }

    angezeigteNamen.push(aufgabe.name);

    const aufgabenBereich = document.createElement("article");
    aufgabenBereich.className = "aufgabe";

    const ueberschrift = document.createElement("h3");
    ueberschrift.textContent = aufgabe.name;

    const letzterStart = document.createElement("p");
    letzterStart.textContent =
      "Zuletzt gestartet: " + zeigeDatum(aufgabe.zuletztGestartet);

    const letztesAusraeumen = document.createElement("p");
    letztesAusraeumen.textContent =
      "Zuletzt ausgeräumt: " + zeigeDatum(aufgabe.zuletztAusgeraeumt);

    const buttonBereich = document.createElement("div");
    buttonBereich.className = "aufgaben-buttons";

    const gestartetButton = document.createElement("button");
    gestartetButton.textContent = "Gestartet";
    gestartetButton.addEventListener("click", function () {
      aktualisiereTermin(aufgabe.name, "zuletztGestartet");
    });

    const ausgeraeumtButton = document.createElement("button");
    ausgeraeumtButton.textContent = "Ausgeräumt";
    ausgeraeumtButton.addEventListener("click", function () {
      aktualisiereTermin(aufgabe.name, "zuletztAusgeraeumt");
    });

    aufgabenBereich.appendChild(ueberschrift);
    aufgabenBereich.appendChild(letzterStart);
    aufgabenBereich.appendChild(letztesAusraeumen);
    buttonBereich.appendChild(gestartetButton);
    buttonBereich.appendChild(ausgeraeumtButton);
    aufgabenBereich.appendChild(buttonBereich);
    aufgabenListe.appendChild(aufgabenBereich);
  }
}

ergaenzeFehlendeAufgaben();
zeigeAlleAufgaben();
