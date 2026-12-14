// Alle Haushaltsaufgaben werden in diesem Array gespeichert.
let aufgaben = ladeAufgaben();

const aufgabenListe = document.getElementById("aufgaben-liste");
const kalender = document.getElementById("kalender");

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

// Ein Datum des Formats TT.MM.JJJJ prüfen und als Kalendertag liefern.
function datumPruefen(datum) {
  if (typeof datum !== "string") {
    return null;
  }

  const teile = datum.split(".");
  if (teile.length !== 3) {
    return null;
  }

  const tag = Number(teile[0]);
  const monat = Number(teile[1]);
  const jahr = Number(teile[2]);

  if (
    !Number.isInteger(tag) ||
    !Number.isInteger(monat) ||
    !Number.isInteger(jahr) ||
    teile[0].length !== 2 ||
    teile[1].length !== 2 ||
    teile[2].length !== 4
  ) {
    return null;
  }

  const datumAlsZahl = Date.UTC(jahr, monat - 1, tag);
  const geprueftesDatum = new Date(datumAlsZahl);

  if (
    geprueftesDatum.getUTCFullYear() !== jahr ||
    geprueftesDatum.getUTCMonth() !== monat - 1 ||
    geprueftesDatum.getUTCDate() !== tag
  ) {
    return null;
  }

  return datumAlsZahl;
}

// Eine verständliche Angabe für die vergangenen Kalendertage liefern.
function zeigeVergangeneTage(datum) {
  if (typeof datum !== "string" || datum === "") {
    return "Noch nicht erfasst";
  }

  const datumAlsZahl = datumPruefen(datum);
  if (datumAlsZahl === null) {
    return "Ungültiges Datum";
  }

  const heute = new Date();
  const heuteAlsZahl = Date.UTC(
    heute.getFullYear(),
    heute.getMonth(),
    heute.getDate()
  );

  const tage = Math.round((heuteAlsZahl - datumAlsZahl) / 86400000);

  if (tage < 0) {
    return "Ungültiges Datum";
  }

  if (tage === 0) {
    return "Heute";
  }

  if (tage === 1) {
    return "Gestern";
  }

  return "Vor " + tage + " Tagen";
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
    letzterStart.textContent =
      letzterStart.textContent +
      " – " +
      zeigeVergangeneTage(aufgabe.zuletztGestartet);

    const letztesAusraeumen = document.createElement("p");
    letztesAusraeumen.textContent =
      "Zuletzt ausgeräumt: " + zeigeDatum(aufgabe.zuletztAusgeraeumt);
    letztesAusraeumen.textContent =
      letztesAusraeumen.textContent +
      " – " +
      zeigeVergangeneTage(aufgabe.zuletztAusgeraeumt);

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

  zeigeKalender();
}

// Die letzten 31 Tage mit den erfassten Terminen anzeigen.
function zeigeKalender() {
  kalender.textContent = "";

  const heute = new Date();
  const heuteAlsZahl = Date.UTC(
    heute.getFullYear(),
    heute.getMonth(),
    heute.getDate()
  );
  const ersterTagAlsZahl = heuteAlsZahl - 30 * 86400000;
  const tage = [];
  const tageNachDatum = new Map();

  for (
    let datumAlsZahl = ersterTagAlsZahl;
    datumAlsZahl <= heuteAlsZahl;
    datumAlsZahl += 86400000
  ) {
    const datum = new Date(datumAlsZahl);
    const datumText = datum.toISOString().slice(0, 10);
    const tag = {
      datumAlsZahl: datumAlsZahl,
      datumText: datumText,
      ereignisse: []
    };

    tage.push(tag);
    tageNachDatum.set(datumText, tag);
  }

  const kalenderFelder = [
    { feld: "zuletztGestartet", bezeichnung: "Gestartet" },
    { feld: "zuletztAusgeraeumt", bezeichnung: "Ausgeräumt" }
  ];
  const geraeteFarben = {
    "Geschirrspüler": "geschirrspueler",
    "Waschmaschine": "waschmaschine",
    "Tumbler": "tumbler"
  };

  for (const aufgabe of aufgaben) {
    const farbklasse = geraeteFarben[aufgabe.name];
    if (!farbklasse) {
      continue;
    }

    for (const kalenderFeld of kalenderFelder) {
      const zeitpunkt = datumPruefen(aufgabe[kalenderFeld.feld]);
      if (zeitpunkt === null) {
        continue;
      }

      const datumText = new Date(zeitpunkt).toISOString().slice(0, 10);
      const tag = tageNachDatum.get(datumText);
      if (tag) {
        tag.ereignisse.push({
          name: aufgabe.name,
          farbklasse: farbklasse,
          bezeichnung: kalenderFeld.bezeichnung
        });
      }
    }
  }

  const wochentage = ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"];
  const tageNachMonat = new Map();

  for (const tag of tage) {
    const datum = new Date(tag.datumAlsZahl);
    const monatsSchluessel =
      datum.getUTCFullYear() + "-" + datum.getUTCMonth();

    if (!tageNachMonat.has(monatsSchluessel)) {
      tageNachMonat.set(monatsSchluessel, []);
    }
    tageNachMonat.get(monatsSchluessel).push(tag);
  }

  for (const monatstage of tageNachMonat.values()) {
    const erstesDatum = new Date(monatstage[0].datumAlsZahl);
    const monatsBereich = document.createElement("section");
    monatsBereich.className = "kalender-monat";

    const monatsUeberschrift = document.createElement("h3");
    monatsUeberschrift.textContent = new Intl.DateTimeFormat("de-CH", {
      month: "long",
      year: "numeric",
      timeZone: "UTC"
    }).format(erstesDatum);
    monatsBereich.appendChild(monatsUeberschrift);

    const wochentagsBereich = document.createElement("ol");
    wochentagsBereich.className = "kalender-wochentage";
    for (const wochentag of wochentage) {
      const wochentagElement = document.createElement("li");
      wochentagElement.textContent = wochentag;
      wochentagsBereich.appendChild(wochentagElement);
    }
    monatsBereich.appendChild(wochentagsBereich);

    const tageBereich = document.createElement("ol");
    tageBereich.className = "kalender-tage";

    const versatz = (erstesDatum.getUTCDay() + 6) % 7;
    for (let position = 0; position < versatz; position += 1) {
      const leererTag = document.createElement("li");
      leererTag.setAttribute("aria-hidden", "true");
      tageBereich.appendChild(leererTag);
    }

    for (const tag of monatstage) {
      const datum = new Date(tag.datumAlsZahl);
      const tagElement = document.createElement("li");
      const datumElement = document.createElement("time");
      const datumText = tag.datumText;

      datumElement.dateTime = datumText;
      datumElement.textContent = String(datum.getUTCDate());
      tagElement.appendChild(datumElement);

      const datumFuerAnzeige = new Intl.DateTimeFormat("de-CH", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
        timeZone: "UTC"
      }).format(datum);
      tagElement.setAttribute("aria-label", datumFuerAnzeige);

      if (tag.datumAlsZahl === heuteAlsZahl) {
        tagElement.classList.add("kalender-tag--heute");
      }

      if (tag.ereignisse.length > 0) {
        const ereignisseBereich = document.createElement("ul");
        ereignisseBereich.className = "kalender-ereignisse";

        for (const ereignis of tag.ereignisse) {
          const ereignisElement = document.createElement("li");
          ereignisElement.className =
            "kalender-ereignis--" + ereignis.farbklasse;
          ereignisElement.textContent =
            ereignis.name + ": " + ereignis.bezeichnung;
          ereignisseBereich.appendChild(ereignisElement);
        }

        tagElement.appendChild(ereignisseBereich);
      }

      tageBereich.appendChild(tagElement);
    }

    monatsBereich.appendChild(tageBereich);
    kalender.appendChild(monatsBereich);
  }
}

ergaenzeFehlendeAufgaben();
zeigeAlleAufgaben();
