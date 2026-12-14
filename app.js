const TARGET_DATE = new Date("2027-12-31T23:59:59");
const STORAGE_KEY = "kaoi-mission-2027-v1";

const STATUS_LABELS = { todo: "offen", doing: "in Arbeit", done: "erledigt" };
const STATUS_ORDER = ["todo", "doing", "done"];

function quarterActions(months) {
  const out = [];
  months.forEach((m, mi) => {
    for (let d = 1; d <= 30; d++) {
      const task = m.tasks[(d - 1) % m.tasks.length].replaceAll("{n}", String(d));
      out.push("Monat " + (mi + 1) + ", Tag " + d + " – " + m.theme + ": " + task);
    }
  });
  return out;
}

const DEFAULT_STATE = {
  milestones: [
    {
      id: "m-q1",
      quarter: "Q1 2027",
      title: "Nische und Zielgruppe schärfen",
      desc: "Top-3 rentabelste Fördertöpfe pro Zielgruppe identifiziert, kaOi-Markenauftritt steht.",
      status: "todo",
      actions: quarterActions([
        {
          theme: "Menschliche Erkundung",
          tasks: [
            "Rufe {n} Unternehmen der Zielgruppe an und erfrage deren Fördererfahrung. Deliverable: {n} Gesprächsnotizen (Name, Topf, Bedarf).",
            "Frage {n} Kontakte aus deinem Netzwerk persönlich nach Förder-Erfahrungen. Deliverable: {n} Notizen mit Namen und Zitat.",
            "Besuche {n} Unternehmen vor Ort zu einem kurzen Kennenlernen. Deliverable: {n} Besuchsnotizen mit Kontaktdaten.",
            "Führe {n} Telefonate mit Förderberatern. Deliverable: {n} Protokolle mit Kernaussagen.",
            "Bitte {n} Bekannte um eine persönliche Empfehlung an Entscheider. Deliverable: {n} Introductions.",
            "Nimm an {n} Netzwerk-Events teil und sprich aktiv Personen an. Deliverable: {n} gewonnene Kontakte.",
            "Frage {n} potenzielle Kunden im persönlichen Gespräch nach ihrem größten Förder-Frust. Deliverable: {n} dokumentierte Pain Points.",
            "Rufe {n} Kammern oder Verbände an und erfrage internes Wissen zu Töpfen. Deliverable: {n} Gesprächsnotizen.",
            "Hole dir {n} ehrliches Feedback zu deinem Auftritt von Menschen aus der Zielgruppe. Deliverable: {n} Feedback-Protokolle.",
            "Dokumentiere {n} Erkenntnisse aus persönlichen Gesprächen (nicht öffentlich recherchierbar). Deliverable: {n} Einträge in deiner Datenbank."
          ]
        },
        {
          theme: "Definition mit menschlichem Urteil",
          tasks: [
            "Diskutiere deine Nischen-Definition – Version {n} – mit einem Mentor oder einer Mentorin. Deliverable: 1 Feedback-Gespräch mit {n} Verbesserungsvorschlägen.",
            "Teste {n} Formulierungen deiner Positionierung in echten Gesprächen. Deliverable: {n} Gesprächsnotizen mit Reaktion.",
            "Lass dir {n} Ausschlusskriterien von einem erfahrenen Berater gegenlesen. Deliverable: {n} kommentierte Kriterien.",
            "Führe {n} Kundengespräche zur Validierung deiner Segment-Hypothese. Deliverable: {n} validierte oder invalidierte Annahmen.",
            "Teste {n} Sätze deines Leistungsversprechens live im Gespräch. Deliverable: {n} Sätze mit Resonanz-Bewertung.",
            "Erstelle mit {n} Pilotkunden gemeinsam eine Segment-Topf-Zuordnung. Deliverable: Tabelle mit {n} bestätigten Zeilen.",
            "Bitte {n} Kontakte um Weiterleitung deines One-Pagers. Deliverable: {n} Weiterleitungen.",
            "Verhandle {n} Konditionen für eine Test-Kooperation mündlich. Deliverable: {n} mündliche Zusagen mit Protokoll.",
            "Lass {n} Angebotsformulierungen von echten Kunden bewerten. Deliverable: {n} Kundenbewertungen (1–5).",
            "Dokumentiere {n} Entscheidungen mit persönlicher Begründung. Deliverable: {n} dokumentierte Entscheidungen."
          ]
        },
        {
          theme: "Sichtbarkeit durch persönlichen Kontakt",
          tasks: [
            "Veröffentliche Beitrag {n} zu einem Fördertopf unter deinem Namen. Deliverable: 1 Live-Link zum Beitrag.",
            "Führe {n} persönliche Gespräche mit potenziellen Kunden. Deliverable: {n} Gesprächsprotokolle.",
            "Verschicke {n} personalisierte Nachrichten und führe die daraus entstehenden Gespräche. Deliverable: {n} Gespräche aus Outreach.",
            "Baue {n} neue Kontakte durch persönliche Gespräche auf. Deliverable: {n} neue Kontakte in der Kontaktliste.",
            "Halte {n} Kurzbeiträge persönlich vor Publikum. Deliverable: {n} gehaltene Beiträge mit Nachweis.",
            "Frage {n} Interessenten persönlich nach Kontakten (DSGVO-konform, mit Einverständnis). Deliverable: {n} genehmigte Kontakte.",
            "Teste {n} Ansprachen persönlich im direkten Gespräch. Deliverable: {n} Varianten mit dokumentierter Reaktion.",
            "Organisiere {n} persönliche Treffen oder Events. Deliverable: 1 Event mit {n} Anmeldungen.",
            "Bitte {n} Menschen um ehrliches Feedback zu dir. Deliverable: {n} eingeholte Feedbacks.",
            "Dokumentiere {n} persönliche Learnings für den Q1-Review. Deliverable: {n} Einträge im Review-Dokument."
          ]
        }
      ])
    },
    {
      id: "m-q2",
      quarter: "Q2 2027",
      title: "Moat-Experimente starten",
      desc: "Kuratierte Förderdatenbank aufgebaut, erste Partnerschaften mit Förderberatern angebahnt.",
      status: "todo",
      actions: quarterActions([
        {
          theme: "Menschlich verifizierte Datenbank",
          tasks: [
            "Rufe {n} Bewilligungsstellen an und lass dir Konditionen mündlich bestätigen. Deliverable: {n} bestätigte Konditionen mit Datum und Ansprechpartner.",
            "Kläre {n} Unklarheiten telefonisch mit Sachbearbeitern. Deliverable: {n} geklärte Punkte mit Namen.",
            "Dokumentiere {n} Fallstricke aus echten Beratungsgesprächen mit Kunden. Deliverable: {n} Fallstricke mit Kundenzustimmung.",
            "Frage {n} erfahrene Antragsteller nach versteckten Fristen-Fallen. Deliverable: {n} Insider-Tipps.",
            "Bewerte {n} Töpfe nach persönlichem Eindruck aus Gesprächen. Deliverable: {n} Bewertungen (1–5) mit Begründung.",
            "Lass {n} Checklisten von einem Kollegen oder einer Kollegin gegenprüfen. Deliverable: {n} gegengeprüfte Checklisten.",
            "Verifiziere {n} Einträge durch Rückfrage beim Antragsteller. Deliverable: {n} verifizierte Einträge.",
            "Dokumentiere {n} Quellen als persönliche Kontakte (Name, Stelle). Deliverable: {n} Ansprechpartner.",
            "Markiere {n} Töpfe nach Infos aus Gesprächen als öffentlich bzw. nicht öffentlich. Deliverable: {n} markierte Einträge.",
            "Review: {n} Einträge mit einem menschlichen Sparringspartner. Deliverable: {n} freigegebene Einträge."
          ]
        },
        {
          theme: "Partnerschaften durch persönliche Verhandlung",
          tasks: [
            "Sprich {n} potenzielle Partner persönlich an. Deliverable: {n} Partner-Gespräche.",
            "Verschicke {n} personalisierte Kooperationsangebote und bespreche sie telefonisch. Deliverable: {n} besprochene Angebote.",
            "Führe {n} Verhandlungsgespräche mit Partnern. Deliverable: {n} Verhandlungsprotokolle.",
            "Verhandle {n} Kooperationsmodelle mündlich aus. Deliverable: {n} mündliche Vereinbarungen.",
            "Teste {n} Pitches in echten Gesprächen. Deliverable: {n} Varianten mit Resonanz.",
            "Hole {n} schriftliches Feedback von Partnern ein. Deliverable: {n} Feedbacks.",
            "Schließe {n} Absichtserklärungen durch persönliche Unterschrift ab. Deliverable: {n} unterschriebene LoI.",
            "Erarbeite {n} gemeinsame Dokumente in persönlichen Abstimmungsgesprächen. Deliverable: {n} abgestimmte Dokumente.",
            "Vereinbare {n} persönliche Austauschtermine. Deliverable: {n} Termine im Kalender.",
            "Bewerte {n} Partnerschaften im persönlichen Gespräch. Deliverable: {n} Nutzenbewertungen."
          ]
        },
        {
          theme: "Service-Moat durch persönliche Leistung",
          tasks: [
            "Erbringe {n} persönliche 24h-Erstbewertungen (du selbst, nicht automatisiert). Deliverable: {n} Bewertungen mit Zeitstempel unter 24h.",
            "Miss {n} eigene Bearbeitungszeiten und optimiere sie persönlich. Deliverable: {n} Zeiten unter 24h.",
            "Nutze {n} persönliche Textbausteine in echten Kundengesprächen. Deliverable: {n} genutzte Bausteine mit Kundennamen.",
            "Besprich {n} Qualitätskriterien direkt mit Kunden. Deliverable: {n} kundenseitig bestätigte Kriterien.",
            "Lass {n} Antrags-Templates von Kunden persönlich testen. Deliverable: {n} dokumentierte Kundentests.",
            "Führe {n} Debriefings mit Kunden nach Antragstellung. Deliverable: {n} Lessons Learned.",
            "Erstelle die Segment-Übersicht aus {n} persönlichen Kundengesprächen. Deliverable: Tabelle mit {n} Segmenten.",
            "Teste {n} Kommunikationskanäle persönlich mit Kunden. Deliverable: {n} Kanal-Tests mit Ergebnis.",
            "Hole {n} persönliche Kundenfeedbacks zur Bewertung ein. Deliverable: {n} Feedbacks (Note 1–5).",
            "Review: {n} Verbesserungen für Q3 persönlich mit Kunden oder Sparringspartner. Deliverable: {n} priorisierte Maßnahmen."
          ]
        }
      ])
    },
    {
      id: "m-q3",
      quarter: "Q3 2027",
      title: "Erste zahlende Kunden",
      desc: "10 Pilotkunden gewonnen, Case Studies veröffentlicht, Bewilligungsdaten gesammelt.",
      status: "todo",
      actions: quarterActions([
        {
          theme: "Persönlicher Vertrieb",
          tasks: [
            "Verschicke {n} personalisierte Angebote und besprich sie am Telefon. Deliverable: {n} telefonierte Angebote.",
            "Führe {n} Erstgespräche persönlich oder per Video. Deliverable: {n} Protokolle mit vereinbartem nächsten Schritt.",
            "Optimiere {n} Angebotsvorlagen nach Kundenfeedback aus echten Gesprächen. Deliverable: {n} überarbeitete Versionen.",
            "Gewinne {n} neue Leads durch persönliche Empfehlungen. Deliverable: {n} empfohlene Leads im CRM.",
            "Teste {n} Akquise-Kanäle anhand persönlicher Gespräche. Deliverable: {n} Kanäle mit Conversion-Rate.",
            "Sammle {n} Einwände in Kundengesprächen und entwickle Antworten gemeinsam. Deliverable: {n} FAQ-Einträge.",
            "Entwickle {n} Case-Study-Skizzen aus persönlichen Kundengesprächen. Deliverable: {n} Skizzen.",
            "Frage {n} Interessenten im Gespräch nach ihrem dringendsten Förderbedarf. Deliverable: {n} Bedarfsnotizen.",
            "Verhandle {n} Preise persönlich. Deliverable: {n} Verhandlungsergebnisse.",
            "Führe {n} Follow-up-Gespräche persönlich. Deliverable: {n} Follow-ups mit Antwortquote."
          ]
        },
        {
          theme: "Persönlicher Abschluss und Betreuung",
          tasks: [
            "Schließe {n} Verträge durch persönliche Unterschrift ab. Deliverable: {n} unterschriebene Verträge.",
            "Begleite {n} Anträge persönlich bis zur Bewilligung (Nachfassen, Unterlagen klären). Deliverable: {n} abgeschlossene Antragsprozesse.",
            "Dokumentiere {n} Bewilligungsdaten aus persönlichen Rückmeldungen. Deliverable: {n} Einträge in der Statistik.",
            "Bitte {n} Kunden persönlich um Weiterempfehlung. Deliverable: {n} gewonnene Empfehlungen.",
            "Erstelle mit {n} Kunden gemeinsam anonymisierte Case Studies. Deliverable: {n} freigegebene Case Studies.",
            "Analysiere {n} Ablehnungen im persönlichen Gespräch mit Sachbearbeitern. Deliverable: {n} kategorisierte Gründe.",
            "Optimiere {n} Antragstexte aufgrund von Antragsgesprächen. Deliverable: {n} überarbeitete Textbausteine.",
            "Schule {n} Personen persönlich auf deine Antrags-Workflows. Deliverable: {n} geschulte Personen.",
            "Halte {n} Status-Calls mit Kunden. Deliverable: {n} Calls mit Protokoll.",
            "Präsentiere {n} Kennzahlen persönlich im Monatsgespräch. Deliverable: {n} gehaltene Präsentationen."
          ]
        },
        {
          theme: "Persönliche Sichtbarkeit",
          tasks: [
            "Veröffentliche {n} Case Studies mit echter Kundengeschichte (mit Einverständnis). Deliverable: {n} Live-Links.",
            "Gewinne {n} Empfehlungen durch persönliche Gespräche. Deliverable: {n} gewonnene Empfehlungen.",
            "Knüpfe {n} neue Kontakte auf Events persönlich. Deliverable: {n} neue Kontakte.",
            "Halte {n} Vorträge oder Webinare persönlich. Deliverable: {n} Events mit Teilnehmerzahl.",
            "Sammle {n} persönliche Video- oder Text-Testimonials. Deliverable: {n} Testimonials.",
            "Verhandle {n} Abo-Modelle persönlich mit Pilotkunden. Deliverable: {n} Pilotvereinbarungen.",
            "Analysiere {n} Kundensegmente in persönlichen Reviews. Deliverable: {n} Segmente in der Auswertung.",
            "Dokumentiere {n} Best Practices aus echten Projekten. Deliverable: {n} dokumentierte Practices.",
            "Plane {n} Ausbauschritte mit persönlichem Verantwortlichen. Deliverable: {n} Maßnahmen mit Namen.",
            "Review: {n} Learnings für Q4 persönlich mit Sparringspartner. Deliverable: {n} Einträge im Review-Dokument."
          ]
        }
      ])
    },
    {
      id: "m-q4",
      quarter: "Q4 2027",
      title: "Im Markt etabliert",
      desc: "25+ Kunden, wiederkehrende Umsätze, Moat nachweisbar (z. B. Exklusivzugänge). Ziel erreicht.",
      status: "todo",
      actions: quarterActions([
        {
          theme: "Persönliche Skalierung",
          tasks: [
            "Gewinne {n} Neukunden durch persönliche Vertragsverhandlungen. Deliverable: {n} neue Verträge.",
            "Baue {n} wiederkehrende Verträge persönlich auf. Deliverable: {n} aktive Abo- oder Wartungsverträge.",
            "Verhandle {n} Rahmenverträge persönlich. Deliverable: {n} dokumentierte Konditionen.",
            "Schule {n} Personen persönlich auf deine Prozesse. Deliverable: {n} geschulte Personen.",
            "Prüfe {n} Personalbedarf in persönlichen Gesprächen. Deliverable: {n} Entscheidungen mit Begründung.",
            "Analysiere {n} Kundensegmente in persönlichen Kundeninterviews. Deliverable: {n} Segment-Rentabilitäten.",
            "Optimiere {n} Marketing-Maßnahmen aufgrund persönlicher Kundenfeedbacks. Deliverable: {n} Maßnahmen mit ROI.",
            "Dokumentiere {n} Abläufe und lass sie von Menschen testen. Deliverable: {n} getestete SOPs.",
            "Setze {n} Ziele für 2028 in einem persönlichen Planungsgespräch. Deliverable: {n} formulierte SMART-Ziele.",
            "Review: {n} KPIs im persönlichen Gespräch mit Mentor. Deliverable: {n} Zielerreichungsgrade in %."
          ]
        },
        {
          theme: "Moat-Nachweis durch menschliche Beziehungen",
          tasks: [
            "Verhandle {n} Exklusiv-Partnerschaften persönlich. Deliverable: {n} Exklusivvereinbarungen.",
            "Veröffentliche {n} Quoten auf Basis persönlich geführter Projekte. Deliverable: {n} veröffentlichte Kennzahlen.",
            "Bewerte {n} Moats nach Gesprächen mit Wettbewerbern oder Kunden. Deliverable: {n} Bewertungen (1–5).",
            "Sichere {n} proprietäre Quellen durch persönliche Kontakte. Deliverable: {n} benannte Quellen.",
            "Dokumentiere {n} Alleinstellungsmerkmale aus persönlichen Kundengesprächen. Deliverable: {n} USPs im Dokument.",
            "Lass {n} Verträge rechtlich von einem Menschen prüfen. Deliverable: {n} geprüfte Verträge.",
            "Baue {n} Feedback-Loops durch persönliche Gespräche auf. Deliverable: {n} aktive Loops.",
            "Teste {n} neue Moat-Ideen im persönlichen Pilot mit Kunden. Deliverable: {n} Pilot-Ergebnisse.",
            "Erstelle {n} Vergleiche auf Basis persönlicher Wettbewerbsgespräche. Deliverable: {n} dokumentierte Vergleiche.",
            "Review: {n} Moat-Elemente mit externem Sparringspartner persönlich. Deliverable: {n} Wirksamkeitsbewertungen."
          ]
        },
        {
          theme: "Persönliche Zielerreichung",
          tasks: [
            "Gewinne {n} weitere Kunden durch persönliche Abschlüsse. Deliverable: Kundenzahl im CRM.",
            "Feiere {n} erreichte Meilensteine persönlich mit deinem Netzwerk. Deliverable: {n} dokumentierte Feiern.",
            "Dokumentiere {n} Erfolgsgeschichten aus persönlichen Kundengesprächen. Deliverable: {n} Storys.",
            "Reflektiere {n} Learnings in einem persönlichen Retrospektive-Gespräch. Deliverable: {n} dokumentierte Learnings.",
            "Definiere {n} Ziele für 2028 persönlich mit Mentor. Deliverable: {n} SMART-Ziele 2028.",
            "Plane {n} Produktverbesserungen in einem persönlichen Workshop. Deliverable: {n} priorisierte Maßnahmen.",
            "Stärke {n} Partnerschaften durch persönliche Treffen. Deliverable: {n} Termine mit Partnern.",
            "Baue die Content-Pipeline in einem persönlichen Redaktionsmeeting. Deliverable: Redaktionsplan mit {n} Themen.",
            "Hole {n} externes Feedback persönlich ein. Deliverable: {n} Feedback-Protokolle.",
            "Schreibe den Q1-2028-Plan und lasse ihn persönlich reviewen. Deliverable: freigegebener Plan."
          ]
        }
      ])
    }
  ],
  moats: [
    {
      id: "moat-1",
      title: "Manuell verifizierte Förderdatenbank",
      desc: "Konditionen, Fristen und Fallstricke von Menschen geprüft – Scraping liefert nur Rohdaten.",
      status: "todo",
      note: "",
      actions: quarterActions([
        {
          theme: "Menschlich verifizierte Datenbank",
          tasks: [
            "Rufe {n} Bewilligungsstellen an und bestätige Konditionen mündlich. Deliverable: {n} bestätigte Konditionen mit Ansprechpartner.",
            "Kläre {n} Richtlinien-Unklarheiten telefonisch mit Sachbearbeitern. Deliverable: {n} geklärte Punkte mit Namen.",
            "Dokumentiere {n} Fallstricke aus echten Kundengesprächen. Deliverable: {n} Fallstricke mit Kundenzustimmung.",
            "Verifiziere {n} Datenbank-Einträge durch Rückfrage beim Antragsteller. Deliverable: {n} verifizierte Einträge.",
            "Lass {n} Checklisten von einem Kollegen oder einer Kollegin gegenprüfen. Deliverable: {n} gegengeprüfte Listen.",
            "Dokumentiere {n} persönliche Ansprechpartner pro Topf. Deliverable: {n} Kontakte (Name, Stelle).",
            "Markiere {n} Töpfe nach Gesprächen als öffentlich bzw. nicht öffentlich. Deliverable: {n} markierte Einträge.",
            "Frage {n} erfahrene Antragsteller nach versteckten Fristen-Fallen. Deliverable: {n} Insider-Tipps.",
            "Bewerte {n} Töpfe nach persönlichem Eindruck (1–5). Deliverable: {n} Bewertungen mit Begründung.",
            "Review: {n} Einträge mit einem menschlichen Sparringspartner. Deliverable: {n} freigegebene Einträge."
          ]
        }
      ])
    },
    {
      id: "moat-2",
      title: "Exklusive Partnerschaften",
      desc: "Förderberater, Kammern, Banken: Zugang zu Töpfen und Konditionen, die nicht öffentlich ausgeschrieben sind.",
      status: "todo",
      note: "",
      actions: quarterActions([
        {
          theme: "Partnerschaften persönlich verhandeln",
          tasks: [
            "Sprich {n} potenzielle Partner persönlich an. Deliverable: {n} Partner-Gespräche.",
            "Verhandle {n} Kooperationsangebote mündlich. Deliverable: {n} Verhandlungsprotokolle.",
            "Schließe {n} Absichtserklärungen durch persönliche Unterschrift ab. Deliverable: {n} unterschriebene LoI.",
            "Vereinbare {n} persönliche Austauschtermine. Deliverable: {n} Kalendereinträge.",
            "Erarbeite {n} gemeinsame Dokumente in Abstimmungsgesprächen. Deliverable: {n} abgestimmte Dokumente.",
            "Hole {n} schriftliches Feedback von Partnern ein. Deliverable: {n} Feedbacks.",
            "Verhandle {n} Exklusivitätsklauseln persönlich. Deliverable: {n} vereinbarte Klauseln.",
            "Bewerte {n} Partnerschaften im persönlichen Gespräch. Deliverable: {n} Nutzenbewertungen.",
            "Teste {n} Pitches in echten Gesprächen. Deliverable: {n} Varianten mit Resonanz.",
            "Dokumentiere {n} mündliche Zusagen mit Zeitstempel. Deliverable: {n} dokumentierte Zusagen."
          ]
        }
      ])
    },
    {
      id: "moat-3",
      title: "Bewilligungsdaten als Netzwerkeffekt",
      desc: "Jeder echte Antrag macht die Match-Empfehlung für den rentabelsten Topf präziser.",
      status: "todo",
      note: "",
      actions: quarterActions([
        {
          theme: "Bewilligungsdaten persönlich sammeln",
          tasks: [
            "Führe {n} Debriefings mit Kunden nach Antragstellung. Deliverable: {n} erfasste Bewilligungsdaten.",
            "Dokumentiere {n} Erfolgsquoten pro Topf aus echten Fällen. Deliverable: {n} Statistik-Einträge.",
            "Analysiere {n} Ablehnungen im persönlichen Gespräch mit Sachbearbeitern. Deliverable: {n} kategorisierte Gründe.",
            "Bitte {n} Kunden um Erlaubnis, ihren Fall anonymisiert auszuwerten. Deliverable: {n} Einverständnisse.",
            "Erstelle {n} Vergleiche Topf vs. Bewilligungsquote. Deliverable: {n} Auswertungen.",
            "Frage {n} Bestandskunden nach ihren Bewilligungserfahrungen. Deliverable: {n} Datenpunkte.",
            "Aktualisiere {n} Match-Empfehlungen aufgrund neuer Daten. Deliverable: {n} aktualisierte Empfehlungen.",
            "Präsentiere {n} Kennzahlen persönlich im Monatsgespräch. Deliverable: {n} gehaltene Präsentationen.",
            "Identifiziere {n} Muster in erfolgreichen Anträgen gemeinsam mit Kunden. Deliverable: {n} dokumentierte Muster.",
            "Review: {n} Datenpunkte auf Qualität mit Sparringspartner. Deliverable: {n} geprüfte Einträge."
          ]
        }
      ])
    },
    {
      id: "moat-4",
      title: "Tiefenwissen in einer Nische",
      desc: "Statt breitem Scraping: eine Branche so tief verstehen, dass jede Antragstellung sitzt.",
      status: "todo",
      note: "",
      actions: quarterActions([
        {
          theme: "Nischenwissen durch persönliche Gespräche",
          tasks: [
            "Führe {n} Expertengespräche in deiner Nische. Deliverable: {n} Gesprächsprotokolle.",
            "Besuche {n} Branchenevents persönlich. Deliverable: {n} gewonnene Kontakte.",
            "Frage {n} Praktiker nach ungeschriebenen Regeln der Branche. Deliverable: {n} dokumentierte Regeln.",
            "Kommentiere {n} Richtlinien persönlich mit Quellenverweis. Deliverable: {n} kommentierte Richtlinien.",
            "Teste {n} Hypothesen zu Branchenspezifika in Kundengesprächen. Deliverable: {n} validierte Annahmen.",
            "Dokumentiere {n} Branchenspezifika, die nirgendwo öffentlich stehen. Deliverable: {n} Einträge.",
            "Diskutiere {n} Fälle mit einem Mentor oder einer Mentorin. Deliverable: {n} Mentor-Feedbacks.",
            "Erstelle {n} Fallbeispiele aus echten Projekten. Deliverable: {n} anonymisierte Fälle.",
            "Halte {n} Vorträge zu deinem Nischenwissen. Deliverable: {n} gehaltene Vorträge.",
            "Review: {n} Wissenslücken mit Sparringspartner. Deliverable: {n} Lückenliste."
          ]
        }
      ])
    },
    {
      id: "moat-5",
      title: "Garantierte menschliche Erstbewertung",
      desc: "24h-Garantie für eine echte Ersteinschätzung – ein Service-Moat, den reines Scraping nicht kopieren kann.",
      status: "todo",
      note: "",
      actions: quarterActions([
        {
          theme: "Persönliche 24h-Erstbewertung",
          tasks: [
            "Erbringe {n} persönliche Erstbewertungen in unter 24h. Deliverable: {n} Bewertungen mit Zeitstempel.",
            "Miss {n} eigene Bearbeitungszeiten. Deliverable: {n} Zeiten unter 24h.",
            "Frage {n} Kunden nach der Qualität deiner Bewertung. Deliverable: {n} Feedbacks (Note 1–5).",
            "Optimiere {n} Abläufe persönlich aufgrund von Kundenfeedback. Deliverable: {n} umgesetzte Verbesserungen.",
            "Nutze {n} persönliche Textbausteine in echten Kundengesprächen. Deliverable: {n} genutzte Bausteine mit Kundennamen.",
            "Definiere {n} Qualitätskriterien gemeinsam mit Kunden. Deliverable: {n} kundenseitig bestätigte Kriterien.",
            "Führe {n} Debriefings nach Bewertungen durch. Deliverable: {n} Lessons Learned.",
            "Teste {n} Kommunikationskanäle persönlich mit Kunden. Deliverable: {n} Kanal-Tests mit Ergebnis.",
            "Dokumentiere {n} Garantiefälle (wann 24h knapp wurde). Deliverable: {n} Analysen.",
            "Review: {n} Verbesserungen für die nächste Woche. Deliverable: {n} priorisierte Maßnahmen."
          ]
        }
      ])
    },
    {
      id: "moat-6",
      title: "Sichtbarkeit durch Bewilligungsquoten",
      desc: "Veröffentlichte Erfolgsquoten und Erfolgsgeschichten als Vertrauensanker und Content-Motor.",
      status: "todo",
      note: "",
      actions: quarterActions([
        {
          theme: "Vertrauen persönlich aufbauen",
          tasks: [
            "Veröffentliche {n} Kennzahlen aus echten, persönlich geführten Projekten. Deliverable: {n} Veröffentlichungen mit Link.",
            "Erstelle {n} Erfolgsgeschichten mit Einverständnis der Kunden. Deliverable: {n} freigegebene Storys.",
            "Halte {n} Vorträge zu deinen Quoten persönlich. Deliverable: {n} gehaltene Vorträge.",
            "Sammle {n} Testimonials persönlich. Deliverable: {n} Testimonials.",
            "Gewinne {n} Empfehlungen durch persönliche Gespräche. Deliverable: {n} Empfehlungen.",
            "Baue {n} Kontakte durch persönliche Events auf. Deliverable: {n} neue Kontakte.",
            "Bitte {n} Kunden persönlich um Weiterempfehlung. Deliverable: {n} Weiterleitungen.",
            "Teste {n} Botschaften in persönlichen Gesprächen. Deliverable: {n} Varianten mit Resonanz.",
            "Dokumentiere {n} Reichweitenzuwächse. Deliverable: {n} Zahlen.",
            "Review: {n} Inhalte mit Sparringspartner. Deliverable: {n} Review-Notizen."
          ]
        }
      ])
    }
  ],
  checkins: [],
  actionOffset: 0,
  actionFeedback: {}
};

const QUOTES = [
  "Der rentabelste Fördertopf nützt nichts, wenn ihn alle finden. Der Moat entscheidet.",
  "Scraping kopiert jeder. Vertrauen nicht.",
  "Ein Kunde pro Woche ist kein Marketingplan – es ist ein Versprechen an dich selbst.",
  "2027 ist nicht das Datum auf dem Kalender. Es ist das Ergebnis der heutigen Entscheidung.",
  "Die beste Datenbank ist die, die keiner außer dir kuratiert hat.",
  "Jeder Antrag, den du begleiten darfst, macht deine Empfehlung wertvoller.",
  "Kleine Schritte, jeden Tag – das ist der einzige Plan, der bis 2027 durchhält.",
  "Deine Nische kennt dich noch nicht. Zeit, das zu ändern."
];

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_STATE);
    const parsed = JSON.parse(raw);
    return { ...structuredClone(DEFAULT_STATE), ...parsed };
  } catch {
    return structuredClone(DEFAULT_STATE);
  }
}

function saveState(state) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function todayKey() {
  return new Date().toISOString().slice(0, 10);
}

function computeStreak(checkins) {
  if (!checkins.length) return 0;
  const days = [...new Set(checkins)].sort();
  const dayMs = 86400000;
  let streak = 1;
  for (let i = days.length - 1; i > 0; i--) {
    const diff = (new Date(days[i]) - new Date(days[i - 1])) / dayMs;
    if (diff === 1) streak++;
    else break;
  }
  const last = new Date(days[days.length - 1]);
  const today = new Date(todayKey());
  const diffToToday = (today - last) / dayMs;
  if (diffToToday > 1) return 0;
  return streak;
}

function computeProgress(state) {
  const weight = s => (s === "done" ? 1 : s === "doing" ? 0.5 : 0);
  const m = state.milestones.reduce((a, x) => a + weight(x.status), 0);
  const w = state.moats.reduce((a, x) => a + weight(x.status), 0);
  const total = state.milestones.length + state.moats.length;
  return Math.round(((m + w) / total) * 100);
}

function quoteOfTheDay() {
  const start = new Date("2026-12-12").getTime();
  const now = new Date().setHours(0, 0, 0, 0);
  const idx = Math.floor((now - start) / 86400000) % QUOTES.length;
  return QUOTES[idx];
}

function fbKey(milestoneId, actionIndex) {
  return milestoneId + ":" + actionIndex;
}

function currentAction(state) {
  const active = state.milestones.find(m => m.status !== "done");
  if (!active) return null;
  const dayIndex = Math.floor((new Date().setHours(0, 0, 0, 0) - new Date("2026-12-12").getTime()) / 86400000);
  const total = active.actions.length;
  const pool = [];
  for (let i = 0; i < total; i++) {
    const fb = state.actionFeedback[fbKey(active.id, i)];
    if (!fb || !fb.flagged) pool.push(i);
  }
  const usable = pool.length ? pool : Array.from({ length: total }, (_, i) => i);
  const pos = (((dayIndex + (state.actionOffset || 0)) % usable.length) + usable.length) % usable.length;
  const index = usable[pos];
  return { milestone: active, index, total, fb: state.actionFeedback[fbKey(active.id, index)] || {}, flaggedCount: total - pool.length };
}

function currentMoatAction(state) {
  const active = state.moats.find(m => m.status !== "done");
  if (!active) return null;
  const dayIndex = Math.floor((new Date().setHours(0, 0, 0, 0) - new Date("2026-12-12").getTime()) / 86400000);
  const total = active.actions.length;
  const pool = [];
  for (let i = 0; i < total; i++) {
    const fb = state.actionFeedback["moat:" + active.id + ":" + i];
    if (!fb || !fb.flagged) pool.push(i);
  }
  const usable = pool.length ? pool : Array.from({ length: total }, (_, i) => i);
  const pos = (((dayIndex + (state.actionOffset || 0)) % usable.length) + usable.length) % usable.length;
  const index = usable[pos];
  return { moat: active, index, total };
}

function renderMoatAction(state) {
  const label = document.getElementById("moat-action-label");
  const text = document.getElementById("moat-action-text");
  const cur = currentMoatAction(state);
  if (!cur) {
    label.textContent = "Alle Moats erledigt";
    text.textContent = "";
    return;
  }
  label.textContent = "Moat-Aktion – " + cur.moat.title + " (" + STATUS_LABELS[cur.moat.status] + ") · Aktion " + (cur.index + 1) + " von " + cur.total;
  text.textContent = cur.moat.actions[cur.index];
}

function renderAction(state) {
  const label = document.getElementById("action-milestone");
  const text = document.getElementById("action-text");
  const cur = currentAction(state);
  if (!cur) {
    label.textContent = "Alle Meilensteine erledigt";
    text.textContent = "Ziel 2027 erreicht – definiere jetzt das nächste Ziel.";
    return;
  }
  const m = cur.milestone;
  label.textContent = m.quarter + " · " + m.title + " (" + STATUS_LABELS[m.status] + ") – Aktion " + (cur.index + 1) + " von " + cur.total + (cur.flaggedCount ? " · " + cur.flaggedCount + " als agentisch erledigbar markiert" : "");
  let t = cur.fb.custom || m.actions[cur.index];
  if (cur.fb.custom) t += " (deine Version)";
  if (cur.fb.flagged) t += " ⚠ als agentisch erledigbar markiert";
  text.textContent = t;
  const input = document.getElementById("action-custom");
  if (input && document.activeElement !== input) input.value = cur.fb.custom || "";
}

function renderActions(state) {
  renderAction(state);
  renderMoatAction(state);
}

function render(state) {
  const pct = computeProgress(state);
  document.getElementById("progress-pct").textContent = pct + " %";
  document.getElementById("progress-fill").style.width = pct + "%";

  document.getElementById("streak-num").textContent = computeStreak(state.checkins);
  document.getElementById("checkin-total").textContent = new Set(state.checkins).size;
  document.getElementById("quote").textContent = "„" + quoteOfTheDay() + "“";

  renderActions(state);

  const list = document.getElementById("milestone-list");
  list.innerHTML = "";
  state.milestones.forEach(m => {
    const li = document.createElement("li");
    li.className = "milestone" + (m.status === "done" ? " done-item" : "");
    li.innerHTML =
      '<span class="quarter">' + m.quarter + "</span>" +
      '<div class="body"><div class="title">' + m.title + "</div>" +
      '<div class="desc">' + m.desc + "</div></div>";
    const btn = document.createElement("button");
    btn.className = "btn " + m.status;
    btn.textContent = STATUS_LABELS[m.status];
    btn.addEventListener("click", () => {
      const next = STATUS_ORDER[(STATUS_ORDER.indexOf(m.status) + 1) % STATUS_ORDER.length];
      m.status = next;
      saveState(state);
      render(state);
    });
    li.appendChild(btn);
    list.appendChild(li);
  });

  const grid = document.getElementById("moat-grid");
  grid.innerHTML = "";
  state.moats.forEach(moat => {
    const card = document.createElement("div");
    card.className = "moat";
    const title = document.createElement("div");
    title.className = "title";
    title.textContent = moat.title;
    const desc = document.createElement("div");
    desc.className = "desc";
    desc.textContent = moat.desc;
    const select = document.createElement("select");
    STATUS_ORDER.forEach(s => {
      const opt = document.createElement("option");
      opt.value = s;
      opt.textContent = STATUS_LABELS[s];
      if (moat.status === s) opt.selected = true;
      select.appendChild(opt);
    });
    select.addEventListener("change", () => {
      moat.status = select.value;
      saveState(state);
      render(state);
    });
    const note = document.createElement("textarea");
    note.placeholder = "Notizen zum Experiment …";
    note.value = moat.note;
    note.addEventListener("input", () => {
      moat.note = note.value;
      saveState(state);
    });
    card.append(title, desc, select, note);
    grid.appendChild(card);
  });
}

function renderCountdown() {
  const diff = TARGET_DATE - new Date();
  if (diff <= 0) {
    document.getElementById("cd-days").textContent = "0";
    document.getElementById("cd-hours").textContent = "0";
    document.getElementById("cd-mins").textContent = "0";
    document.getElementById("cd-secs").textContent = "0";
    return;
  }
  const d = Math.floor(diff / 86400000);
  const h = Math.floor((diff % 86400000) / 3600000);
  const m = Math.floor((diff % 3600000) / 60000);
  const s = Math.floor((diff % 60000) / 1000);
  document.getElementById("cd-days").textContent = d;
  document.getElementById("cd-hours").textContent = h;
  document.getElementById("cd-mins").textContent = m;
  document.getElementById("cd-secs").textContent = s;
}

function init() {
  const state = loadState();

  document.getElementById("checkin-btn").addEventListener("click", () => {
    const today = todayKey();
    if (!state.checkins.includes(today)) {
      state.checkins.push(today);
      saveState(state);
    }
    render(state);
  });

  document.getElementById("action-next").addEventListener("click", () => {
    state.actionOffset = (state.actionOffset || 0) + 1;
    saveState(state);
    render(state);
  });

  document.getElementById("action-up").addEventListener("click", () => {
    const cur = currentAction(state);
    if (!cur) return;
    const key = fbKey(cur.milestone.id, cur.index);
    state.actionFeedback[key] = { ...(state.actionFeedback[key] || {}), liked: true };
    saveState(state);
    render(state);
  });

  document.getElementById("action-flag").addEventListener("click", () => {
    const cur = currentAction(state);
    if (!cur) return;
    const key = fbKey(cur.milestone.id, cur.index);
    const fb = { ...(state.actionFeedback[key] || {}) };
    fb.flagged = !fb.flagged;
    state.actionFeedback[key] = fb;
    saveState(state);
    render(state);
  });

  document.getElementById("action-save").addEventListener("click", () => {
    const cur = currentAction(state);
    if (!cur) return;
    const key = fbKey(cur.milestone.id, cur.index);
    const val = document.getElementById("action-custom").value.trim();
    state.actionFeedback[key] = { ...(state.actionFeedback[key] || {}), custom: val || undefined };
    saveState(state);
    render(state);
  });

  document.getElementById("reset-btn").addEventListener("click", () => {
    if (confirm("Gesamten Fortschritt wirklich zurücksetzen?")) {
      localStorage.removeItem(STORAGE_KEY);
      location.reload();
    }
  });

  render(state);
  renderCountdown();
  setInterval(renderCountdown, 1000);
}

document.addEventListener("DOMContentLoaded", init);
