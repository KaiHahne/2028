const TARGET_DATE = new Date("2027-12-31T23:59:59");
const STORAGE_KEY = "kaoi-mission-2027-v1";

const STATUS_LABELS = { todo: "offen", doing: "in Arbeit", done: "erledigt" };
const STATUS_ORDER = ["todo", "doing", "done"];

function quarterActions(months) {
  const out = [];
  months.forEach((m, mi) => {
    for (let d = 1; d <= 30; d++) {
      const task = m.tasks[(d - 1) % m.tasks.length].replace("{n}", String(d));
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
            "Recherchiere {n} Unternehmen deiner Zielgruppe und welche Töpfe sie bereits nutzen.",
            "Vergleiche {n} Fördertöpfe nach Fördersumme und Antragshürde.",
            "Notiere {n} Fallstricke (Ausschlusskriterien), die reines Scraping übersieht.",
            "Finde {n} Wettbewerber-Angebote und deren Lücken.",
            "Sammle {n} Stimmen aus Netzwerken zum Thema Förder-Frust.",
            "Prüfe {n} Töpfe auf Antragsfrist 2027.",
            "Erstelle eine Rangliste: Topf {n} nach Rentabilität für die Zielgruppe.",
            "Recherchiere {n} neue Förderprogramme, die 2027 starten.",
            "Bewerte {n} Töpfe mit einer Skala für Passgenauigkeit.",
            "Dokumentiere {n} Erkenntnisse in deiner Datenbank."
          ]
        },
        {
          theme: "Struktur und Definition",
          tasks: [
            "Formuliere die Nischen-Definition weiter – Version {n}.",
            "Definiere {n} klare Ausschlusskriterien für kaOi.",
            "Erstelle eine One-Pager-Skizze für {n} Kundensegmente.",
            "Gewichte {n} Töpfe nach Aufwand und Ertrag.",
            "Schreibe {n} Sätze für dein Leistungsversprechen.",
            "Baue eine Tabelle: Kundensegment × rentabelster Topf ({n} Einträge).",
            "Teste {n} Formulierungen deiner Positionierung im Gespräch.",
            "Erstelle {n} Kurzbeschreibungen für deine Top-Töpfe.",
            "Prüfe {n} Begriffe auf Konformität mit Förder-Richtlinien.",
            "Aktualisiere dein Angebot mit {n} neuen Erkenntnissen."
          ]
        },
        {
          theme: "Sichtbarkeit und Kontakt",
          tasks: [
            "Veröffentliche Beitrag {n} zu einem Fördertopf deiner Nische.",
            "Führe {n} Gespräche mit potenziellen Kunden.",
            "Verschicke {n} personalisierte Nachrichten an Zielkontakte.",
            "Baue {n} neue Kontakte in relevanten Netzwerken auf.",
            "Halte {n} Kurzbeiträge in Kammern oder Verbänden.",
            "Sammle {n} Kontaktdaten potenzieller Kunden (DSGVO-konform).",
            "Teste {n} Betreffzeilen für Cold-Outreach.",
            "Organisiere ein kleines Online-Event zu Fördertöpfen (Thema {n}).",
            "Bitte {n} Kontakte um Feedback zu deinem Auftritt.",
            "Dokumentiere {n} Learnings für den Q1-Review."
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
            "Erweitere die manuell geprüfte Datenbank um {n} Töpfe.",
            "Prüfe {n} Konditionen händisch auf Aktualität.",
            "Dokumentiere {n} Fallstricke pro Topf.",
            "Erfasse {n} Antragsfristen mit Puffer.",
            "Bewerte {n} Töpfe nach Prüfaufwand.",
            "Erstelle {n} Checklisten pro Topf.",
            "Kontrolliere {n} Einträge auf Dubletten.",
            "Erfasse {n} Quellenangaben pro Topf.",
            "Markiere {n} Töpfe als öffentlich bzw. nicht öffentlich.",
            "Review: {n} Datenbank-Einträge auf Vollständigkeit prüfen."
          ]
        },
        {
          theme: "Partnerschaften",
          tasks: [
            "Recherchiere {n} potenzielle Partner (Förderberater, Kammern, Banken).",
            "Kontaktiere {n} potenzielle Partner mit einem Kooperationsangebot.",
            "Führe {n} Erstgespräche mit Partnern.",
            "Definiere {n} Kooperationsmodelle (Provision, Exklusivität).",
            "Teste {n} Pitch-Formulierungen für Partnerschaften.",
            "Dokumentiere {n} Partner-Feedbacks.",
            "Schließe {n} Absichtserklärungen (LoI) ab.",
            "Erstelle {n} gemeinsame Dokumente (z. B. Topf-Übersichten).",
            "Vereinbare {n} regelmäßige Austauschtermine.",
            "Bewerte {n} Partnerschaften nach Nutzen."
          ]
        },
        {
          theme: "Service-Moat und Prozesse",
          tasks: [
            "Teste die 24h-Erstbewertung an {n} Beispielfällen.",
            "Miss und optimiere {n} Durchlaufzeiten.",
            "Erstelle {n} Standard-Antworten für häufige Fragen.",
            "Definiere {n} Qualitätskriterien für Bewertungen.",
            "Baue {n} Templates für Antragsunterlagen.",
            "Dokumentiere {n} Lessons Learned pro Fall.",
            "Erstelle eine Übersicht: rentabelster Topf pro Segment ({n} Einträge).",
            "Teste {n} Kommunikationskanäle mit Kunden.",
            "Hole {n} Kundenfeedbacks zur Bewertung ein.",
            "Review: {n} Verbesserungen für Q3 festhalten."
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
            "Verschicke {n} personalisierte Angebote.",
            "Führe {n} Erstgespräche.",
            "Optimiere {n} Angebots-Vorlagen.",
            "Recherchiere {n} neue Leads.",
            "Teste {n} Kanäle für die Kundengewinnung.",
            "Dokumentiere {n} Einwände und deine Antworten darauf.",
            "Erstelle {n} Case-Study-Skizzen.",
            "Frage {n} Interessenten nach ihrem dringendsten Förderbedarf.",
            "Verfeinere {n} Preismodelle.",
            "Sende {n} Follow-ups nach."
          ]
        },
        {
          theme: "Abschluss und Bewilligung",
          tasks: [
            "Schließe {n} neue Kundenverträge ab.",
            "Begleite {n} Anträge bis zur Bewilligung.",
            "Dokumentiere {n} Bewilligungsdaten.",
            "Frage {n} Kunden nach Weiterempfehlungen.",
            "Erstelle {n} anonymisierte Case Studies.",
            "Analysiere {n} Ablehnungsgründe.",
            "Optimiere {n} Antragstexte basierend auf Feedback.",
            "Baue {n} Workflows für wiederkehrende Anträge.",
            "Halte {n} Status-Calls mit Kunden.",
            "Berechne {n} Kennzahlen (Erfolgsquote, durchschnittlicher Förderbetrag)."
          ]
        },
        {
          theme: "Sichtbarkeit und Skalierung",
          tasks: [
            "Veröffentliche {n} Case Studies.",
            "Gewinne {n} Empfehlungen durch Bestandskunden.",
            "Erhöhe deine Reichweite um {n} relevante Kontakte.",
            "Veranstalte {n} Beiträge oder Webinare zu Förderthemen.",
            "Sammle {n} Bewertungen und Testimonials.",
            "Teste {n} neue Preis- oder Abo-Modelle.",
            "Analysiere {n} Kunden nach Segment und Topf.",
            "Dokumentiere {n} Best Practices.",
            "Plane {n} nächste Ausbauschritte.",
            "Review: {n} Learnings für Q4."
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
            "Gewinne {n} Neukunden über dein Netzwerk.",
            "Baue {n} wiederkehrende Umsatzströme auf.",
            "Verhandle {n} Rahmenverträge mit Partnern.",
            "Skaliere {n} Prozesse (Templates, Checklisten).",
            "Prüfe {n} Unterstützungsbedarf (z. B. Einstellung).",
            "Analysiere {n} Kundensegmente nach Rentabilität.",
            "Optimiere {n} Marketing-Maßnahmen.",
            "Dokumentiere {n} Standardabläufe.",
            "Setze {n} Ziele für 2028.",
            "Review: {n} KPIs des Jahres."
          ]
        },
        {
          theme: "Moat-Nachweis",
          tasks: [
            "Verhandle {n} Exklusiv-Partnerschaften.",
            "Veröffentliche {n} Bewilligungsquoten als Vertrauensbeweis.",
            "Analysiere {n} Moats nach Kopierbarkeit durch Wettbewerber.",
            "Erweitere {n} proprietäre Datenquellen.",
            "Dokumentiere {n} Alleinstellungsmerkmale.",
            "Sichere {n} rechtliche Grundlagen (Verträge, DSGVO).",
            "Baue {n} Feedback-Loops mit Kunden aus.",
            "Teste {n} neue Moat-Ideen als Pilot.",
            "Vergleiche {n} Wettbewerbsangebote.",
            "Review: {n} Moat-Elemente auf Wirksamkeit."
          ]
        },
        {
          theme: "Zielerreichung und Ausblick",
          tasks: [
            "Erreiche {n} weitere zahlende Kunden (Ziel: 25+).",
            "Feiere erreichte Meilensteine mit {n} kleinen Ritualen.",
            "Dokumentiere {n} Erfolgsgeschichten.",
            "Reflektiere {n} Learnings aus 2027.",
            "Definiere {n} Ziele für 2028.",
            "Plane {n} Produktverbesserungen.",
            "Stärke {n} bestehende Partnerschaften.",
            "Baue eine Content-Pipeline für 2028 ({n} Ideen).",
            "Hole {n} externes Feedback ein (Mentor, Beirat).",
            "Schreibe den Plan für Q1 2028."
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
