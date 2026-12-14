# kaOi · Mission 2027

Motivations-App für das Ziel, die Agentur **kaOi** bis Ende 2027 im Markt der
Fördergeldakquise zu etablieren – mit einem Moat, der über KI-agentisches
Scraping hinausgeht: den rentabelsten Fördertopf für die jeweilige Zielgruppe
finden.

## Funktionen

- **Countdown** bis 31.12.2027 (Tage/Stunden/Minuten/Sekunden)
- **Gesamtfortschritt** als Balken, abgeleitet aus Meilensteinen und Moat-Experimenten
- **Tages-Check-in** mit Streak-Zähler und tageswechselndem Motivationssatz
- **Heutige Handlungsanweisung**: täglich eine konkrete Aktion für den aktiven Meilenstein; pro Meilenstein (Quartal) sind 3 Monate × 30 Tage = 90 Aktionen hinterlegt; jede Aktion fordert ein konkretes, messbares Deliverable nach dem SMART-Prinzip („Deliverable: …“ mit Zahl/Artefakt) und ist bewusst **nur menschlich erledigbar** (keine agentisch per KI-Scraping lösbaren Rechercheaufgaben), mit Anzeige „Aktion X von 90“, manuell weiterschaltbar
- **Iteratives Verbessern der Empfehlungen:** Aktionen bewerten („Passt“), als „agentisch erledigbar“ markieren (werden aus der täglichen Rotation entfernt) oder eine eigene Version der Aktion eintragen – Feedback wird lokal gespeichert
- **KI + du im Zusammenspiel:** Neben der Meilenstein-Aktion gibt es täglich eine **Moat-Aktion** (Rotation über alle aktiven Moats, je 30 Aktionen); die App positioniert sich als KI-Partnerin, die vorschlägt, während du menschlich ausführst und per Feedback die Vorschläge steuerst
- **Meilensteine 2027** (Q1–Q4) mit Status: offen → in Arbeit → erledigt
- **Moat-Lab**: sechs Moat-Hypothesen jenseits von Scraping (verifizierte Förderdatenbank,
  exklusive Partnerschaften, Bewilligungsdaten als Netzwerkeffekt, Nischen-Tiefenwissen,
  24h-Erstbewertung, Bewilligungsquoten als Vertrauensanker) – jeweils mit Status und Notizen

## Nutzung

Einfach `index.html` im Browser öffnen. Keine Installation, keine Abhängigkeiten,
kein Build-Schritt. Alle Daten werden lokal im Browser gespeichert (`localStorage`).

## Tech

Vanilla HTML/CSS/JavaScript, eine Datei pro Schicht: `index.html`, `styles.css`, `app.js`.
