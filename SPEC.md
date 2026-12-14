# Projektname

> **SPEC.md – Ihr Projektsteckbrief.** Diese Datei beschreibt, *was* Ihre App können soll.
> Sie wächst über alle vier Kurstage und ist Ihr wichtigster Kontext für die KI.
> Ersetzen Sie die Platzhalter in *kursiv*. Ein Beispiel finden Sie ganz unten.

## Idee
*Was macht die App – in einem Satz?*
Die App soll dem Nutzer helfen, seinen AHushalt zu bewältigen und eine Übersicht über erldegite Aufgaben bieten.
## Für wen
*Wer nutzt die App? In welcher Situation?*
Jeden, der im Haushalt tätig ist.
## User Stories
*Format: Als … möchte ich …, damit …*

- Als Benutzer möchte ich alle Haushaltsaufgaben in einer Übersicht sehen, damit ich jederzeit weiss, wann die einzelnen Aufgaben zuletzt erledigt wurden.
- Als Benutzer möchte ich für jede Haushaltsaufgabe den Start und das Ausräumen per Knopfdruck erfassen können, damit ich jederzeit den aktuellen Stand meiner Haushaltsaufgaben kenne.
- Als Benutzer möchte ich das Ausräumen des Geschirrspülers verfolgen, damit ich weiss, ob ich ihn schon länger nicht mehr gestartet habe.
- Als Benutzer möchte ich wissen, wann ich zuletzt Wäsche gewaschen habe, damit ich abschätzen kann, wie viele saubere T-Shirts ich habe.
- Als Benutzer möchte ich verfolgen, wann mein Tumbler zuletzt meine Sportsocken getrocknet hat, damit ich meine Sporttasche wieder packen kann.

## Datenmodell
// Objekt: Aufgabentracker · Zweck: Zeiten und Aufgaben tracken
[
    {
        name: "Geschirrspüler",
        zuletztGestartet: "15.10.2026",
        zuletztAusgeraeumt: "16.10.2026",
        sauber: true
    },
    {
        name: "Waschmaschine",
        zuletztGestartet: "17.10.2026",
        zuletztAusgeraeumt: "17.10.2026",
        sauber: true
    },
    {
        name: "Tumbler",
        zuletztGestartet: "18.10.2026",
        zuletztAusgeraeumt: "17.10.2026",
        sauber: false
    }
]
## Datenkarte
| Frage | Meine App |
| --- | --- |
| Welche Daten gibt es? | |
| Welche Eingaben braucht es? | |
| Welche Entscheidungen werden getroffen? | |
| Was wird wiederholt? | |
| Was ist der Zustand? | |
| Welche Ausgabe entsteht? | |

## Offene Fragen
*Was ist noch unklar? (z. B. Antworten aus dem KI-Sparring an Tag 1)*

- …

## Nicht im Umfang
*Was die App bewusst NICHT kann – hilft gegen ausufernde KI-Vorschläge.*

- …

---

<details>
<summary>Beispiel: SPEC.md v0 «Giess-Planer»</summary>

```
# Giess-Planer

## Idee
Erinnert mich, wann welche Zimmerpflanze Wasser braucht.

## Für wen
Mich und meine WG

## User Stories
- Als Nutzer:in möchte ich Pflanzen erfassen, damit ich den Überblick habe.
- Als Nutzer:in möchte ich sehen, welche Pflanze heute Wasser braucht.
- Als Nutzer:in möchte ich eine Pflanze als gegossen markieren,
  damit der nächste Termin neu berechnet wird.

## Datenmodell
// Objekt: Pflanze · Zweck: Giess-Erinnerung
{
  name: "Monstera",
  intervall_tage: 7,
  zuletzt_gegossen: "2026-11-01"
}
```
</details>
