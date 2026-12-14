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


