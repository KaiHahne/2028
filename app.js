const TARGET_DATE = new Date("2027-12-31T23:59:59");
const SPRINT_START = new Date("2026-12-14T00:00:00");
const SPRINT_DAYS = 14;
const STORAGE_KEY = "kaoi-sprint-2027-v2";

const PHASES = [
  {
    until: 6,
    title: "Phase 1 · Fundament: Nische, Topf-Match, erster Auftritt",
    focus: [
      "Nische definieren und 10 Zielkunden persönlich kennenlernen. Deliverable: 10 dokumentierte Gespräche.",
      "Top-3 rentabelste Töpfe für die Nische mündlich bei Bewilligungsstellen verifizieren. Deliverable: 3 bestätigte Topf-Steckbriefe.",
      "Ersten Förderantrag persönlich begleiten bis zur Bewilligung. Deliverable: 1 abgeschlossener Antrag mit Entscheidung.",
      "One-Pager und 24h-Erstbewertung als Angebot in echten Gesprächen testen. Deliverable: 5 dokumentierte Testgespräche.",
      "Erste Case Study aus einem echten Projekt erstellen. Deliverable: 1 freigegebene Case Study.",
      "5 persönliche Gespräche mit potenziellen Kunden führen. Deliverable: 5 Protokolle mit nächstem Schritt."
    ]
  },
  {
    until: 13,
    title: "Phase 2 · Moat aufbauen: verifizierte Datenbank, Partnerschaften, 24h-Service",
    focus: [
      "Verifizierte Datenbank um 10 Töpfe erweitern (mündlich bestätigt). Deliverable: 10 bestätigte Einträge.",
      "Erste Partnerschaft mit Kammer, Bank oder Förderberater persönlich verhandeln. Deliverable: 1 unterschriebene Vereinbarung oder LoI.",
      "Bewilligungsdaten aus 5 echten Anträgen dokumentieren. Deliverable: 5 Statistik-Einträge.",
      "24h-Garantie in 3 Beispielfällen nachweisen. Deliverable: 3 Zeitstempel unter 24h.",
      "Nischen-Tiefenwissen in 3 Vorträgen persönlich teilen. Deliverable: 3 gehaltene Vorträge.",
      "Exklusivzugang zu einem nicht öffentlich ausgeschriebenen Topf sichern. Deliverable: 1 Exklusivvereinbarung."
    ]
  },
  {
    until: 20,
    title: "Phase 3 · Go-to-Positionierung: Kunden, Case Studies, Sichtbarkeit",
    focus: [
      "10 zahlende Kunden gewinnen. Deliverable: 10 unterschriebene Verträge.",
      "Bewilligungsquote öffentlich als Vertrauensbeweis veröffentlichen. Deliverable: 1 Live-Veröffentlichung.",
      "5 Weiterempfehlungen persönlich einholen. Deliverable: 5 dokumentierte Empfehlungen.",
      "Wöchentliche Sichtbarkeit aufbauen. Deliverable: 1 Beitrag pro Woche mit Link.",
      "Standard-Antragsprozess dokumentieren und mindestens 1 Person schulen. Deliverable: 1 SOP + 1 geschulte Person.",
      "Erste Rahmenverträge mit Partnern persönlich abschließen. Deliverable: 1 Rahmenvertrag."
    ]
  },
  {
    until: 28,
    title: "Phase 4 · Etablieren und skalieren bis 31.12.2027",
    focus: [
      "25+ aktive Kunden halten. Deliverable: Kundenzahl im CRM.",
      "Wiederkehrende Umsätze über Abos oder Wartungsverträge sichern. Deliverable: aktive Abo-Liste.",
      "Go-to-Status in der Nische nachweisen (Top-3-Sichtbarkeit). Deliverable: dokumentierte Rankings/Erwähnungen.",
      "Moat gegen Kopieren prüfen (Exklusivität, Daten, Beziehungen). Deliverable: Moat-Review mit Sparringspartner.",
      "Team und Prozesse skalieren. Deliverable: dokumentierte Skalierungsentscheidungen.",
      "Ziel 2027 erreicht – Review und Ausblick 2028. Deliverable: freigegebenes Review-Dokument."
    ]
  }
];

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { log: [] };
    const parsed = JSON.parse(raw);
    return { log: Array.isArray(parsed.log) ? parsed.log : [] };
  } catch {
    return { log: [] };
  }
}

function saveState(state) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function todayKey() {
  return new Date().toISOString().slice(0, 10);
}

function daysSinceStart() {
  return Math.floor((new Date().setHours(0, 0, 0, 0) - SPRINT_START) / 86400000);
}

function totalSprints() {
  return Math.ceil((TARGET_DATE - SPRINT_START) / 86400000 / SPRINT_DAYS);
}

function sprintInfo() {
  const total = totalSprints();
  const n = Math.min(Math.floor(daysSinceStart() / SPRINT_DAYS) + 1, total);
  const start = new Date(SPRINT_START.getTime() + (n - 1) * SPRINT_DAYS * 86400000);
  const end = new Date(Math.min(SPRINT_START.getTime() + n * SPRINT_DAYS * 86400000, TARGET_DATE.getTime()));
  const phase = PHASES.find(p => n <= p.until) || PHASES[PHASES.length - 1];
  const focus = phase.focus[(n - 1) % phase.focus.length];
  const daysLeft = Math.max(0, Math.ceil((end - new Date()) / 86400000));
  return { n, total, start, end, phase, focus, daysLeft };
}

function fmt(d) {
  return d.toLocaleDateString("de-DE", { day: "2-digit", month: "2-digit", year: "numeric" });
}

function computeStreak(log) {
  const days = [...new Set(log.map(e => e.date))].sort();
  if (!days.length) return 0;
  let streak = 1;
  for (let i = days.length - 1; i > 0; i--) {
    if ((new Date(days[i]) - new Date(days[i - 1])) / 86400000 === 1) streak++;
    else break;
  }
  if ((new Date(todayKey()) - new Date(days[days.length - 1])) / 86400000 > 1) return 0;
  return streak;
}

function computeProgress() {
  const info = sprintInfo();
  const done = info.n - 1;
  const frac = Math.min(daysSinceStart() / SPRINT_DAYS, info.total) / info.total;
  return Math.round(((done + (frac * info.total - done)) / info.total) * 100);
}

function agentSuggestion(state, info) {
  const today = todayKey();
  const todays = state.log.filter(e => e.date === today);
  if (!todays.length) {
    return "Logge heute mindestens einen Beitrag über den Fragebogen – der Agent braucht deinen menschlichen Input, um den Sprint zu steuern.";
  }
  const last = state.log[state.log.length - 1];
  if (last.blocker) {
    return "Blocker angehen: „" + last.blocker + "“ – heute klären, eskalieren oder umplanen.";
  }
  if (last.next) {
    return "Nächster Schritt laut Log: „" + last.next + "“ – halte ihn heute ein.";
  }
  return "Weiter im Sprint " + info.n + " (" + info.phase.title.split("·")[0].trim() + "): " + info.focus;
}

function render(state) {
  const info = sprintInfo();

  const pct = computeProgress();
  document.getElementById("progress-pct").textContent = pct + " %";
  document.getElementById("progress-fill").style.width = pct + "%";

  document.getElementById("sprint-line").textContent = "Sprint " + info.n + " von " + info.total + " · " + fmt(info.start) + " – " + fmt(info.end);
  document.getElementById("sprint-phase").textContent = info.phase.title;
  document.getElementById("sprint-focus").textContent = "Sprint-Fokus: " + info.focus;
  document.getElementById("sprint-days-left").textContent = info.daysLeft;
  document.getElementById("streak-num").textContent = computeStreak(state.log);
  document.getElementById("log-total").textContent = state.log.length;

  const sprintEntries = state.log.filter(e => e.sprint === info.n).length;
  const today = todayKey();
  const lastEntry = state.log[state.log.length - 1];
  const openBlockers = state.log.filter(e => e.blocker).length;
  const grid = document.getElementById("agent-grid");
  grid.innerHTML = "";
  const rows = [
    ["Letzter Log", lastEntry ? fmt(new Date(lastEntry.ts)) + " – „" + lastEntry.beitrag + "“" : "noch keiner"],
    ["Einträge gesamt", String(state.log.length)],
    ["Einträge in Sprint " + info.n, String(sprintEntries)],
    ["Geloggt heute", state.log.some(e => e.date === today) ? "ja" : "nein"],
    ["Offene Blocker (gesamt)", String(openBlockers)],
    ["Deliverables geloggt", String(state.log.filter(e => e.deliverable).length)]
  ];
  rows.forEach(([k, v]) => {
    const div = document.createElement("div");
    div.className = "agent-cell";
    const key = document.createElement("span");
    key.className = "agent-key";
    key.textContent = k;
    const val = document.createElement("span");
    val.className = "agent-val";
    val.textContent = v;
    div.append(key, val);
    grid.appendChild(div);
  });
  document.getElementById("agent-suggestion").textContent = "Agent-Vorschlag: " + agentSuggestion(state, info);

  const list = document.getElementById("log-list");
  list.innerHTML = "";
  state.log.slice(-5).reverse().forEach(e => {
    const li = document.createElement("li");
    li.className = "log-entry";
    li.innerHTML =
      '<span class="log-date">' + fmt(new Date(e.ts)) + " · Sprint " + e.sprint + "</span>" +
      '<div class="log-body"><strong>Beitrag:</strong> ' + e.beitrag +
      (e.deliverable ? "<br><strong>Deliverable:</strong> " + e.deliverable : "") +
      (e.topf ? "<br><strong>Topf/Kunde:</strong> " + e.topf : "") +
      (e.blocker ? "<br><strong>Blocker:</strong> " + e.blocker : "") +
      (e.next ? "<br><strong>Nächster Schritt:</strong> " + e.next : "") + "</div>";
    list.appendChild(li);
  });

  const road = document.getElementById("roadmap-list");
  road.innerHTML = "";
  PHASES.forEach(p => {
    const first = p === PHASES[0] ? 1 : PHASES[PHASES.indexOf(p) - 1].until + 1;
    const li = document.createElement("li");
    li.className = "milestone";
    li.innerHTML =
      '<span class="quarter">S' + first + "–S" + p.until + "</span>" +
      '<div class="body"><div class="title">' + p.title + "</div></div>";
    road.appendChild(li);
  });
}

function renderCountdown() {
  const diff = TARGET_DATE - new Date();
  if (diff <= 0) {
    ["cd-days", "cd-hours", "cd-mins", "cd-secs"].forEach(id => document.getElementById(id).textContent = "0");
    return;
  }
  document.getElementById("cd-days").textContent = Math.floor(diff / 86400000);
  document.getElementById("cd-hours").textContent = Math.floor((diff % 86400000) / 3600000);
  document.getElementById("cd-mins").textContent = Math.floor((diff % 3600000) / 60000);
  document.getElementById("cd-secs").textContent = Math.floor((diff % 60000) / 1000);
}

function init() {
  const state = loadState();

  document.getElementById("log-btn").addEventListener("click", () => {
    const beitrag = document.getElementById("q-beitrag").value.trim();
    if (!beitrag) {
      document.getElementById("q-beitrag").focus();
      return;
    }
    state.log.push({
      ts: Date.now(),
      date: todayKey(),
      sprint: sprintInfo().n,
      beitrag,
      deliverable: document.getElementById("q-deliverable").value.trim(),
      topf: document.getElementById("q-topf").value.trim(),
      blocker: document.getElementById("q-blocker").value.trim(),
      next: document.getElementById("q-next").value.trim()
    });
    saveState(state);
    ["q-beitrag", "q-deliverable", "q-topf", "q-blocker", "q-next"].forEach(id => document.getElementById(id).value = "");
    render(state);
  });

  document.getElementById("reset-btn").addEventListener("click", () => {
    if (confirm("Log wirklich zurücksetzen?")) {
      localStorage.removeItem(STORAGE_KEY);
      location.reload();
    }
  });

  render(state);
  renderCountdown();
  setInterval(renderCountdown, 1000);
}

document.addEventListener("DOMContentLoaded", init);
