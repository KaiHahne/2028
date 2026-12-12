# kaOi · Mission 2027

Motivations-App für das Ziel, die Agentur **kaOi** bis Ende 2027 im Markt der
Fördergeldakquise zu etablieren – mit einem Moat, der über KI-agentisches
Scraping hinausgeht: den rentabelsten Fördertopf für die jeweilige Zielgruppe
finden.

## Funktionen

- **Countdown** bis 31.12.2027 (Tage/Stunden/Minuten/Sekunden)
- **Gesamtfortschritt** als Balken, abgeleitet aus Meilensteinen und Moat-Experimenten
- **Tages-Check-in** mit Streak-Zähler und tageswechselndem Motivationssatz
- **Heutige Handlungsanweisung**: pro Meilenstein eine Liste konkreter Aktionen; die App schlägt jeden Tag eine davon vor (bezogen auf den aktiven Meilenstein), manuell weiterschaltbar
- **Meilensteine 2027** (Q1–Q4) mit Status: offen → in Arbeit → erledigt
- **Moat-Lab**: sechs Moat-Hypothesen jenseits von Scraping (verifizierte Förderdatenbank,
  exklusive Partnerschaften, Bewilligungsdaten als Netzwerkeffekt, Nischen-Tiefenwissen,
  24h-Erstbewertung, Bewilligungsquoten als Vertrauensanker) – jeweils mit Status und Notizen

## Nutzung

Einfach `index.html` im Browser öffnen. Keine Installation, keine Abhängigkeiten,
kein Build-Schritt. Alle Daten werden lokal im Browser gespeichert (`localStorage`).

## Tech

Vanilla HTML/CSS/JavaScript, eine Datei pro Schicht: `index.html`, `styles.css`, `app.js`.
