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
          theme: "Recherche",
          tasks: [
            "Recherchiere {n} Unternehmen deiner Zielgruppe und welche Töpfe sie bereits nutzen. Deliverable: {n} Einträge (Name + genutzter Topf) in der Datenbank.",
            "Vergleiche {n} Fördertöpfe nach Fördersumme und Antragshürde. Deliverable: Tabelle mit {n} Töpfen inkl. Fördersumme und Hürde.",
            "Notiere {n} Fallstricke (Ausschlusskriterien), die reines Scraping übersieht. Deliverable: {n} dokumentierte Fallstricke pro relevantem Topf.",
            "Finde {n} Wettbewerber-Angebote und deren Lücken. Deliverable: {n} analysierte Angebote mit je 1 erkannter Lücke.",
            "Sammle {n} Stimmen aus Netzwerken zum Thema Förder-Frust. Deliverable: {n} dokumentierte Zitate oder Notizen.",
            "Prüfe {n} Töpfe auf Antragsfrist 2027. Deliverable: {n} Töpfe mit eingetragener Frist.",
            "Erstelle eine Rangliste der Töpfe nach Rentabilität für die Zielgruppe. Deliverable: Rangliste mit {n} Töpfen und Punktbewertung.",
            "Recherchiere {n} neue Förderprogramme, die 2027 starten. Deliverable: {n} Programm-Steckbriefe.",
            "Bewerte {n} Töpfe mit einer Skala (1–5) für Passgenauigkeit. Deliverable: {n} Bewertungen pro Topf.",
            "Dokumentiere {n} Erkenntnisse in deiner Datenbank. Deliverable: {n} neue oder verfeinerte Datenbank-Einträge."
          ]
        },
        {
          theme: "Struktur und Definition",
          tasks: [
            "Formuliere die Nischen-Definition weiter – Version {n}. Deliverable: 1 aktualisierter Definitionssatz (max. 25 Wörter).",
            "Definiere {n} klare Ausschlusskriterien für kaOi. Deliverable: Liste mit {n} Kriterien.",
            "Erstelle eine One-Pager-Skizze für {n} Kundensegmente. Deliverable: {n} Skizzen.",
            "Gewichte {n} Töpfe nach Aufwand und Ertrag. Deliverable: Gewichtung (1–5) für {n} Töpfe.",
            "Schreibe {n} Sätze für dein Leistungsversprechen. Deliverable: {n} Formulierungen im Dokument.",
            "Baue eine Tabelle Kundensegment × rentabelster Topf. Deliverable: Tabelle mit {n} Zeilen.",
            "Teste {n} Formulierungen deiner Positionierung im Gespräch. Deliverable: {n} Gesprächsnotizen mit Feedback.",
            "Erstelle {n} Kurzbeschreibungen für deine Top-Töpfe. Deliverable: {n} Texte à max. 80 Wörter.",
            "Prüfe {n} Begriffe auf Konformität mit Förder-Richtlinien. Deliverable: {n} geprüfte Begriffe mit Quellenangabe.",
            "Aktualisiere dein Angebot mit {n} neuen Erkenntnissen. Deliverable: {n} Änderungen im Angebotsdokument."
          ]
        },
        {
          theme: "Sichtbarkeit und Kontakt",
          tasks: [
            "Veröffentliche Beitrag {n} zu einem Fördertopf deiner Nische. Deliverable: 1 Live-Link zum Beitrag.",
            "Führe {n} Gespräche mit potenziellen Kunden. Deliverable: {n} Gesprächsprotokolle.",
            "Verschicke {n} personalisierte Nachrichten an Zielkontakte. Deliverable: {n} versendete Nachrichten samt Antworten.",
            "Baue {n} neue Kontakte in relevanten Netzwerken auf. Deliverable: {n} neue Kontakte in der Kontaktliste.",
            "Halte {n} Kurzbeiträge in Kammern oder Verbänden. Deliverable: {n} gehaltene Beiträge mit Nachweis.",
            "Sammle {n} Kontaktdaten potenzieller Kunden (DSGVO-konform). Deliverable: {n} Einträge im CRM.",
            "Teste {n} Betreffzeilen für Cold-Outreach. Deliverable: {n} getestete Varianten mit Öffnungsrate.",
            "Organisiere ein kleines Online-Event zu Fördertöpfen (Thema {n}). Deliverable: 1 Event mit {n} Anmeldungen.",
            "Bitte {n} Kontakte um Feedback zu deinem Auftritt. Deliverable: {n} eingeholte Feedbacks.",
            "Dokumentiere {n} Learnings für den Q1-Review. Deliverable: {n} Einträge im Review-Dokument."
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
          theme: "Kuratierte Datenbank",
          tasks: [
            "Erweitere die manuell geprüfte Datenbank um {n} Töpfe. Deliverable: {n} neue geprüfte Einträge.",
            "Prüfe {n} Konditionen händisch auf Aktualität. Deliverable: {n} aktualisierte Konditionen mit Prüfdatum.",
            "Dokumentiere {n} Fallstricke pro Topf. Deliverable: {n} Fallstricke in der Datenbank.",
            "Erfasse {n} Antragsfristen mit internem Puffer. Deliverable: {n} Fristen inkl. Puffer.",
            "Bewerte {n} Töpfe nach Prüfaufwand. Deliverable: Aufwandsschätzung in Minuten für {n} Töpfe.",
            "Erstelle {n} Checklisten pro Topf. Deliverable: {n} Checklisten.",
            "Kontrolliere {n} Einträge auf Dubletten. Deliverable: {n} bereinigte Einträge.",
            "Erfasse {n} Quellenangaben pro Topf. Deliverable: {n} Quellenlinks.",
            "Markiere {n} Töpfe als öffentlich bzw. nicht öffentlich. Deliverable: {n} entsprechend markierte Einträge.",
            "Review: {n} Datenbank-Einträge auf Vollständigkeit prüfen. Deliverable: {n} geprüfte Einträge mit Checkdatum."
          ]
        },
        {
          theme: "Partnerschaften",
          tasks: [
            "Recherchiere {n} potenzielle Partner (Förderberater, Kammern, Banken). Deliverable: {n} Partner-Profile.",
            "Kontaktiere {n} potenzielle Partner mit einem Kooperationsangebot. Deliverable: {n} versendete Angebote.",
            "Führe {n} Erstgespräche mit Partnern. Deliverable: {n} Gesprächsprotokolle.",
            "Definiere {n} Kooperationsmodelle (Provision, Exklusivität). Deliverable: {n} Modellbeschreibungen.",
            "Teste {n} Pitch-Formulierungen für Partnerschaften. Deliverable: {n} Varianten mit Resonanz.",
            "Dokumentiere {n} Partner-Feedbacks. Deliverable: {n} Feedback-Einträge.",
            "Schließe {n} Absichtserklärungen (LoI) ab. Deliverable: {n} unterschriebene LoI.",
            "Erstelle {n} gemeinsame Dokumente (z. B. Topf-Übersichten). Deliverable: {n} Dokumente im gemeinsamen Ablageort.",
            "Vereinbare {n} regelmäßige Austauschtermine. Deliverable: {n} Termine im Kalender.",
            "Bewerte {n} Partnerschaften nach Nutzen. Deliverable: Nutzenbewertung für {n} Partner."
          ]
        },
        {
          theme: "Service-Moat und Prozesse",
          tasks: [
            "Teste die 24h-Erstbewertung an {n} Beispielfällen. Deliverable: {n} gemessene Durchlaufzeiten.",
            "Miss und optimiere {n} Durchlaufzeiten. Deliverable: {n} optimierte Zeiten unter 24h.",
            "Erstelle {n} Standard-Antworten für häufige Fragen. Deliverable: {n} Textbausteine.",
            "Definiere {n} Qualitätskriterien für Bewertungen. Deliverable: {n} Kriterien im Qualitätsdokument.",
            "Baue {n} Templates für Antragsunterlagen. Deliverable: {n} Templates.",
            "Dokumentiere {n} Lessons Learned pro Fall. Deliverable: {n} Einträge im Lessons-Dokument.",
            "Erstelle eine Übersicht rentabelster Topf pro Segment. Deliverable: Tabelle mit {n} Segmenten.",
            "Teste {n} Kommunikationskanäle mit Kunden. Deliverable: {n} Kanal-Tests mit Ergebnis.",
            "Hole {n} Kundenfeedbacks zur Bewertung ein. Deliverable: {n} Feedbacks (Note 1–5).",
            "Review: {n} Verbesserungen für Q3 festhalten. Deliverable: {n} priorisierte Maßnahmen."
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
          theme: "Angebot und Outreach",
          tasks: [
            "Verschicke {n} personalisierte Angebote. Deliverable: {n} Angebote mit Versanddatum.",
            "Führe {n} Erstgespräche. Deliverable: {n} Protokolle mit vereinbartem nächsten Schritt.",
            "Optimiere {n} Angebots-Vorlagen. Deliverable: {n} überarbeitete Versionen.",
            "Recherchiere {n} neue Leads. Deliverable: {n} qualifizierte Leads im CRM.",
            "Teste {n} Kanäle für die Kundengewinnung. Deliverable: {n} Kanäle mit Conversion-Rate.",
            "Dokumentiere {n} Einwände und deine Antworten darauf. Deliverable: {n} FAQ-Einträge.",
            "Erstelle {n} Case-Study-Skizzen. Deliverable: {n} Skizzen.",
            "Frage {n} Interessenten nach ihrem dringendsten Förderbedarf. Deliverable: {n} Bedarfsnotizen.",
            "Verfeinere {n} Preismodelle. Deliverable: {n} Kalkulationen.",
            "Sende {n} Follow-ups nach. Deliverable: {n} Follow-ups mit Antwortquote."
          ]
        },
        {
          theme: "Abschluss und Bewilligung",
          tasks: [
            "Schließe {n} neue Kundenverträge ab. Deliverable: {n} unterschriebene Verträge.",
            "Begleite {n} Anträge bis zur Bewilligung. Deliverable: {n} abgeschlossene Antragsprozesse.",
            "Dokumentiere {n} Bewilligungsdaten. Deliverable: {n} Einträge in der Statistik.",
            "Frage {n} Kunden nach Weiterempfehlungen. Deliverable: {n} gewonnene Empfehlungen oder Introductions.",
            "Erstelle {n} anonymisierte Case Studies. Deliverable: {n} freigegebene Case Studies.",
            "Analysiere {n} Ablehnungsgründe. Deliverable: {n} kategorisierte Gründe.",
            "Optimiere {n} Antragstexte basierend auf Feedback. Deliverable: {n} überarbeitete Textbausteine.",
            "Baue {n} Workflows für wiederkehrende Anträge. Deliverable: {n} dokumentierte Workflows.",
            "Halte {n} Status-Calls mit Kunden. Deliverable: {n} Calls mit Protokoll.",
            "Berechne {n} Kennzahlen (Erfolgsquote, durchschnittlicher Förderbetrag). Deliverable: {n} Kennzahlen im Dashboard."
          ]
        },
        {
          theme: "Sichtbarkeit und Skalierung",
          tasks: [
            "Veröffentliche {n} Case Studies. Deliverable: {n} Live-Links.",
            "Gewinne {n} Empfehlungen durch Bestandskunden. Deliverable: {n} gewonnene Empfehlungen.",
            "Erhöhe deine Reichweite um {n} relevante Kontakte. Deliverable: {n} neue Follower oder Kontakte.",
            "Veranstalte {n} Beiträge oder Webinare zu Förderthemen. Deliverable: {n} Events mit Teilnehmerzahl.",
            "Sammle {n} Bewertungen und Testimonials. Deliverable: {n} Testimonials.",
            "Teste {n} neue Preis- oder Abo-Modelle. Deliverable: {n} Modelltests mit Ergebnis.",
            "Analysiere {n} Kunden nach Segment und Topf. Deliverable: {n} Segmente in der Auswertung.",
            "Dokumentiere {n} Best Practices. Deliverable: {n} dokumentierte Practices.",
            "Plane {n} nächste Ausbauschritte. Deliverable: {n} Maßnahmen mit Verantwortlichem.",
            "Review: {n} Learnings für Q4. Deliverable: {n} Einträge im Review-Dokument."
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
          theme: "Skalierung",
          tasks: [
            "Gewinne {n} Neukunden über dein Netzwerk. Deliverable: {n} neue Verträge.",
            "Baue {n} wiederkehrende Umsatzströme auf. Deliverable: {n} aktive Abo- oder Wartungsverträge.",
            "Verhandle {n} Rahmenverträge mit Partnern. Deliverable: {n} dokumentierte Konditionen.",
            "Skaliere {n} Prozesse (Templates, Checklisten). Deliverable: {n} dokumentierte Abläufe.",
            "Prüfe {n} Unterstützungsbedarf (z. B. Einstellung). Deliverable: {n} Entscheidungen mit Begründung.",
            "Analysiere {n} Kundensegmente nach Rentabilität. Deliverable: {n} Segment-Rentabilitäten.",
            "Optimiere {n} Marketing-Maßnahmen. Deliverable: {n} Maßnahmen mit ROI.",
            "Dokumentiere {n} Standardabläufe. Deliverable: {n} SOPs.",
            "Setze {n} Ziele für 2028. Deliverable: {n} formulierte SMART-Ziele.",
            "Review: {n} KPIs des Jahres. Deliverable: {n} KPIs mit Zielerreichungsgrad in %."
          ]
        },
        {
          theme: "Moat-Nachweis",
          tasks: [
            "Verhandle {n} Exklusiv-Partnerschaften. Deliverable: {n} Exklusivvereinbarungen.",
            "Veröffentliche {n} Bewilligungsquoten als Vertrauensbeweis. Deliverable: {n} veröffentlichte Kennzahlen.",
            "Analysiere {n} Moats nach Kopierbarkeit durch Wettbewerber. Deliverable: {n} Bewertungen (1–5).",
            "Erweitere {n} proprietäre Datenquellen. Deliverable: {n} neue Datenquellen.",
            "Dokumentiere {n} Alleinstellungsmerkmale. Deliverable: {n} USPs im Dokument.",
            "Sichere {n} rechtliche Grundlagen (Verträge, DSGVO). Deliverable: {n} geprüfte Verträge.",
            "Baue {n} Feedback-Loops mit Kunden aus. Deliverable: {n} aktive Loops.",
            "Teste {n} neue Moat-Ideen als Pilot. Deliverable: {n} Pilot-Ergebnisse.",
            "Vergleiche {n} Wettbewerbsangebote. Deliverable: {n} dokumentierte Vergleiche.",
            "Review: {n} Moat-Elemente auf Wirksamkeit. Deliverable: {n} Wirksamkeitsbewertungen."
          ]
        },
        {
          theme: "Zielerreichung und Ausblick",
          tasks: [
            "Erreiche {n} weitere zahlende Kunden (Ziel: 25+). Deliverable: Kundenzahl im CRM.",
            "Feiere erreichte Meilensteine mit {n} kleinen Ritualen. Deliverable: {n} dokumentierte Feiern.",
            "Dokumentiere {n} Erfolgsgeschichten. Deliverable: {n} Storys.",
            "Reflektiere {n} Learnings aus 2027. Deliverable: {n} dokumentierte Learnings.",
            "Definiere {n} Ziele für 2028. Deliverable: {n} SMART-Ziele 2028.",
            "Plane {n} Produktverbesserungen. Deliverable: {n} priorisierte Maßnahmen.",
            "Stärke {n} bestehende Partnerschaften. Deliverable: {n} gepflegte Kontakte mit Termin.",
            "Baue eine Content-Pipeline für 2028. Deliverable: Redaktionsplan mit {n} Themen.",
            "Hole {n} externes Feedback ein (Mentor, Beirat). Deliverable: {n} Feedback-Protokolle.",
            "Schreibe den Plan für Q1 2028. Deliverable: fertiger Q1-Plan."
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
      note: ""
    },
    {
      id: "moat-2",
      title: "Exklusive Partnerschaften",
      desc: "Förderberater, Kammern, Banken: Zugang zu Töpfen und Konditionen, die nicht öffentlich ausgeschrieben sind.",
      status: "todo",
      note: ""
    },
    {
      id: "moat-3",
      title: "Bewilligungsdaten als Netzwerkeffekt",
      desc: "Jeder echte Antrag macht die Match-Empfehlung für den rentabelsten Topf präziser.",
      status: "todo",
      note: ""
    },
    {
      id: "moat-4",
      title: "Tiefenwissen in einer Nische",
      desc: "Statt breitem Scraping: eine Branche so tief verstehen, dass jede Antragstellung sitzt.",
      status: "todo",
      note: ""
    },
    {
      id: "moat-5",
      title: "Garantierte menschliche Erstbewertung",
      desc: "24h-Garantie für eine echte Ersteinschätzung – ein Service-Moat, den reines Scraping nicht kopieren kann.",
      status: "todo",
      note: ""
    },
    {
      id: "moat-6",
      title: "Sichtbarkeit durch Bewilligungsquoten",
      desc: "Veröffentlichte Erfolgsquoten und Erfolgsgeschichten als Vertrauensanker und Content-Motor.",
      status: "todo",
      note: ""
    }
  ],
  checkins: [],
  actionOffset: 0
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

function renderAction(state) {
  const active = state.milestones.find(m => m.status !== "done");
  const label = document.getElementById("action-milestone");
  const text = document.getElementById("action-text");
  if (!active) {
    label.textContent = "Alle Meilensteine erledigt";
    text.textContent = "Ziel 2027 erreicht – definiere jetzt das nächste Ziel.";
    return;
  }
  const dayIndex = Math.floor((new Date().setHours(0, 0, 0, 0) - new Date("2026-12-12").getTime()) / 86400000);
  const total = active.actions.length;
  const idx = (((dayIndex + (state.actionOffset || 0)) % total) + total) % total;
  label.textContent = active.quarter + " · " + active.title + " (" + STATUS_LABELS[active.status] + ") – Aktion " + (idx + 1) + " von " + total;
  text.textContent = active.actions[idx];
}

function render(state) {
  const pct = computeProgress(state);
  document.getElementById("progress-pct").textContent = pct + " %";
  document.getElementById("progress-fill").style.width = pct + "%";

  document.getElementById("streak-num").textContent = computeStreak(state.checkins);
  document.getElementById("checkin-total").textContent = new Set(state.checkins).size;
  document.getElementById("quote").textContent = "„" + quoteOfTheDay() + "“";

  renderAction(state);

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
