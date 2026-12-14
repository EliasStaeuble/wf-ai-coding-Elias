// Alle Haushaltsaufgaben werden in diesem Array gespeichert.
let aufgaben = ladeAufgaben();

const letzterWaschtermin = document.getElementById("letzter-waschtermin");
const knopfWaescheGewaschen = document.getElementById("waesche-gewaschen");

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

// Den zuletzt gespeicherten Waschtermin anzeigen.
function zeigeLetztenWaschtermin() {
  const waschmaschine = aufgaben.find(function (aufgabe) {
    return aufgabe.name === "Waschmaschine";
  });

  if (
    waschmaschine &&
    typeof waschmaschine.zuletztGestartet === "string" &&
    waschmaschine.zuletztGestartet !== ""
  ) {
    letzterWaschtermin.textContent = waschmaschine.zuletztGestartet;
  } else {
    letzterWaschtermin.textContent = "Noch nicht erfasst";
  }
}

// Das heutige Datum für die Waschmaschine speichern.
function markiereWaescheAlsGewaschen() {
  const heute = new Date();
  const tag = String(heute.getDate()).padStart(2, "0");
  const monat = String(heute.getMonth() + 1).padStart(2, "0");
  const datumHeute = tag + "." + monat + "." + heute.getFullYear();

  const waschmaschine = aufgaben.find(function (aufgabe) {
    return aufgabe.name === "Waschmaschine";
  });

  if (waschmaschine) {
    waschmaschine.zuletztGestartet = datumHeute;
  } else {
    aufgaben.push({
      name: "Waschmaschine",
      zuletztGestartet: datumHeute,
      zuletztAusgeraeumt: "",
      sauber: false
    });
  }

  localStorage.setItem("aufgaben", JSON.stringify(aufgaben));
  zeigeLetztenWaschtermin();
}

knopfWaescheGewaschen.addEventListener("click", markiereWaescheAlsGewaschen);
zeigeLetztenWaschtermin();
