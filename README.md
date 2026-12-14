# kaOi · Sprint-Methodik 2027

Agile, agentisch kollaborierende App für das Ziel: **kaOi bis Ende 2027 als
Go-to-Service positionieren, um Forschungszulage (BSFZ) zu beantragen** – inkl.
To-do-Backlog, dessen erstes To-do die Anbindung der Domain `forschungszulage.app`
(gehostet bei IONOS) an diese App ist – inklusive Schritt-für-Schritt-Manual des
Agenten direkt in der App; `forschungszulage.app` ergänzt den Agentur-Auftritt `kaOi.de`.

## Konzept

- **2-Wochen-Sprints** ab 14.12.2026 bis 31.12.2027 (26 Sprints) in 4 Phasen:
  Fundament → Moat aufbauen → Go-to-Positionierung → Etablieren & Skalieren
- **Fragebogen-Log:** Der Agent (KI) wird über ein kurzes Questionnaire auf Stand
  gehalten, was du als Mensch beigetragen hast: Beitrag, messbares Deliverable,
  Topf/Kunde, Blocker, nächster Schritt
- **Agent-Stand:** Übersicht über letzten Log, Einträge gesamt/im Sprint/heute,
  offene Blocker, geloggte Deliverables – plus ein regelbasierter **Agent-Vorschlag**
  für den nächsten Schritt (Log-Pflicht heute, Blocker klären, nächster Schritt aus dem Log)
- **Countdown** bis 31.12.2027, Gesamtfortschritt über Sprints, Streak = Tage mit Log

## Nutzung

`index.html` im Browser öffnen bzw. live unter
`https://kaihahne.github.io/2028/`. Alle Daten lokal via `localStorage`.

## Tech

Vanilla HTML/CSS/JavaScript, eine Datei pro Schicht: `index.html`, `styles.css`, `app.js`.
