# Prompt-Log

> **Ihr KI-Journal.** Halten Sie hier **jeden** KI-Einsatz fest – kurz, aber ehrlich.
> Das Prompt-Log ist Teil der Bewertung. Am wichtigsten ist die letzte Zeile:
> **Was habe ich selbst geprüft, geändert oder verworfen?**
>
> **Modus:** Browser-Chat · Ask · Inline-Chat · Agent · Cloud-Agent
>
> Diese Datei schreiben Sie selbst – nicht die KI.

## Vorlage (kopieren für jeden neuen Eintrag)

```
### #N · Tag X
Ziel:      Was wollte ich erreichen?
Modus:     Welcher KI-Modus / welches Werkzeug?
Prompt:    (kurz, oder die wichtigste Zeile)
Ergebnis:  Was kam heraus – brauchbar?
Korrektur: Was habe ich geprüft, geändert, verworfen?
```

---

### #1 · Tag 3
Ziel:      Datenmodell prüfen
Modus:     Ask
Prompt:    Prüfe das Datenmodell in SPEC.md gegen meine User Stories …
Ergebnis:  einige unklare Definitionen, unnötige Angaben
Korrektur: angeschaut, nichts geändert

### #2 · Tag 3
Ziel:      Plan erstellen
Modus:     Plan
Prompt:    Plane (noch nicht umsetzen) die User Story:
            «- Als Benutzer möchte ich wissen, wann ich zuletzt Wäsche gewaschen habe, damit ich abschätzen kann, wie viele saubere T-Shirts ich habe.».
            Halte dich an AGENTS.md und an das Datenmodell in SPEC.md. Nenne Dateien, Funktionen und Daten. Frag nach, wenn etwas unklar ist.
Ergebnis:  Plan für Umsetzung
Korrektur: keine

### #3 · Tag 3
Ziel:      Plan erstellen
Modus:     Plan
Prompt:    Setze den Plan mit folgenden Anpassungen um:
            Wenn noch kein Waschtermin erfasst wurde, zeige «Noch nicht erfasst» an. Erfinde kein Datum. Beschrifte den Button mit «Wäsche gewaschen».
            Speichere das aktuelle Datum beim Klick dauerhaft in localStorage.
            Halte dich an das Datenmodell in SPEC.md und die Regeln in AGENTS.md.
            Ändere nur index.html, script.js und style.css. Ergänze keine weiteren Features.
            Nenne anschliessend alle geänderten Dateien, erkläre die Änderungen und nenne mindestens drei Testfälle.
Ergebnis:  Erste Funktion programmiert
            Geänderte Dateien
            [index.html](C:/Users/elias/OneDrive - FHNW/5. Semester/AI Coding/wf-ai-coding-Elias/index.html): Zeigt die Waschmaschine, „Noch nicht erfasst“ und den Button „Wäsche gewaschen“.
            [script.js](C:/Users/elias/OneDrive - FHNW/5. Semester/AI Coding/wf-ai-coding-Elias/script.js): Speichert den letzten Waschtermin dauerhaft und verwendet dafür das Datenmodell aus [SPEC.md](C:/Users/elias/OneDrive - FHNW/5. Semester/AI Coding/wf-ai-coding-Elias/SPEC.md).
            [style.css](C:/Users/elias/OneDrive - FHNW/5. Semester/AI Coding/wf-ai-coding-Elias/style.css): Gestaltet den Waschmaschinen-Bereich übersichtlich.
            Testfälle zum selbst Prüfen
            Ohne gespeicherten Termin sollte «Noch nicht erfasst» erscheinen.
            Nach einem Klick auf «Wäsche gewaschen» sollte das heutige Datum im Format TT.MM.JJJJ angezeigt werden.
            Nach dem Neuladen der Seite sollte das gespeicherte Datum weiterhin sichtbar sein.
Korrektur: Erfundenes Startdatum aus dem ursprünglichen Plan gestrichen, damit keine falschen Waschtermine angezeigt werden. Stattdessen erscheint «Noch nicht erfasst».

### #4 · Tag 3
Ziel:      Übersicht aller Haushaltsaufgaben erstellen.
Modus:     Agent (Plan → Umsetzen)
Prompt:    Plane die folgende User Story, ohne sie bereits umzusetzen:

Als Benutzer möchte ich alle Haushaltsaufgaben in einer Übersicht sehen, damit ich jederzeit weiss, wann die einzelnen Aufgaben zuletzt erledigt wurden.

Anforderungen:

- Waschmaschine, Geschirrspüler und Tumbler anzeigen.
- Bestehendes Array aufgaben verwenden.
- Datenmodell aus SPEC.md unverändert übernehmen.
- Alle Aufgaben mit einer for...of-Schleife anzeigen.
- Für jede Aufgabe den letzten Starttermin und den letzten Ausräumtermin anzeigen.
- Bei fehlenden Datumsangaben «Noch nicht erfasst» anzeigen.
- Bereits gespeicherte Daten und bestehende Funktionen erhalten.
- Regeln aus AGENTS.md einhalten.
- Nur index.html, script.js und style.css bearbeiten.
Nenne die geplanten Änderungen und Funktionen. Ändere noch keine Dateien.
Ergebnis:  Die drei Haushaltsaufgaben werden dynamisch mit Start- und Ausräumdatum dargestellt. Fehlende Aufgaben werden automatisch ergänzt.
Korrektur: Den Plan vor der Umsetzung präzisiert, damit keine bestehenden Daten überschrieben, keine Datumswerte erfunden und keine Aufgaben doppelt angezeigt werden.

### #5 · Tag 3
Ziel:       Start- und Ausräumtermine aller Haushaltsaufgaben per Knopfdruck erfassen.
Modus:     Agent (Plan → Umsetzen)
Prompt:    Plane die folgende Erweiterung meines Aufgabentrackers, ohne sie bereits umzusetzen:

- Jede Haushaltsaufgabe erhält zwei eigene Buttons: «Gestartet» und «Ausgeräumt».
- Beim Klick auf «Gestartet» wird zuletztGestartet auf das heutige Datum gesetzt.
- Beim Klick auf «Ausgeräumt» wird zuletztAusgeraeumt auf das heutige Datum gesetzt.
- Es wird ausschliesslich die zugehörige Haushaltsaufgabe aktualisiert.
- Alle Änderungen werden dauerhaft in localStorage gespeichert.
- Die Übersicht wird nach jedem Klick aktualisiert.
- Der bisherige separate Button «Wäsche gewaschen» wird entfernt.
- Verwende gemeinsame Funktionen für alle Haushaltsaufgaben.
- Bestehende Daten dürfen nicht verloren gehen.
- Halte dich an SPEC.md und AGENTS.md.
- Ändere nur index.html, script.js und style.css.
Nenne die geplanten Änderungen, Funktionen und mögliche Fehlerquellen. Ändere noch keine Dateien.
Ergebnis: Alle drei Haushaltsaufgaben besitzen eigene Buttons. Die gemeinsame Funktion aktualisiert das jeweilige Datum und erneuert die Übersicht.
Korrektur: Den Plan präzisiert, damit nur das ausgewählte Datumsfeld geändert wird, keine doppelten Einträge entstehen und die Eigenschaft sauber unverändert bleibt.

### #6 · Tag 3
Ziel:      Vergangene Tage seit dem letzten Start und Ausräumen der Haushaltsgeräte anzeigen.
Modus:     Agent (Plan → Umsetzen)
Prompt:    Plane die folgende Erweiterung meines Aufgabentrackers, ohne sie bereits umzusetzen:

- Zeige bei jeder Haushaltsaufgabe zusätzlich an, wie viele Tage seit dem letzten Start und Ausräumen vergangen sind.
- Berechne die vergangenen Tage anhand des aktuellen Datums und der bereits gespeicherten Datumswerte.
- Bei einem heutigen Termin soll «Heute» stehen.
- Bei einem gestrigen Termin soll «Gestern» stehen.
- Bei älteren Terminen soll beispielsweise «Vor 5 Tagen» stehen.
- Bei fehlenden Datumswerten weiterhin «Noch nicht erfasst» anzeigen.
- Ungültige Datumswerte abfangen.
- Keine zusätzlichen Eigenschaften im Datenmodell speichern.
- Bestehende Buttons, Funktionen und gespeicherte Daten erhalten.
- Halte dich an SPEC.md und AGENTS.md.
- Ändere nur index.html, script.js und style.css, sofern notwendig.
Erstelle zuerst einen Plan und ändere noch keine Dateien.
Ergebnis: Die Aufgabenübersicht wurde um die Anzeige der vergangenen Tage erweitert. Das bestehende Datenmodell und die Buttons bleiben erhalten.
Korrektur: Den Plan präzisiert, damit Sommer- und Winterzeit berücksichtigt, ungültige Kalenderdaten erkannt und keine negativen Tagesangaben angezeigt werden. Berechnete Werte werden nicht gespeichert.

Mein Agent heute: Geholfen hat er Beim Erstellen der Aufgabenübersicht, beim Programmieren der Buttons, bei der dauerhaften Speicherung der Daten und bei der Berechnung der vergangenen Tage. Wiederholende Aufgaben konnte der Agent effizient umsetzen.. Eingreifen musste ich Bei der Präzisierung des Plans, damit keine Datumswerte erfunden und keine bestehenden Daten überschrieben werden. Zudem musste ich auf doppelte Einträge, ungültige Datumswerte und die korrekte Berechnung der Kalendertage achten.. Für Tag 4 nehme ich mit: …