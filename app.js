const TARGET_DATE = new Date("2027-12-31T23:59:59");
const SPRINT_START = new Date("2026-12-14T00:00:00");
const SPRINT_DAYS = 14;
const STORAGE_KEY = "kaoi-sprint-2027-v2";

const PHASES = [
  {
    until: 6,
    title: "Phase 1 · Fundament: Forschungszulage-Nische + technische Basis (forschungszulage.app via IONOS + kaOi.de)",
    focus: [
      "Domain forschungszulage.app (IONOS) anbinden: DNS/CNAME bei IONOS auf kaihahne.github.io richten. Deliverable: https://forschungszulage.app lädt die App mit SSL (siehe Manual).",
      "BSFZ-Prozess persönlich kennenlernen: Antragsweg, Fristen, Nachweispflichten. Deliverable: dokumentierter Prozess-Überblick.",
      "10 FuE-Unternehmen persönlich kennenlernen. Deliverable: 10 Gesprächsprotokolle.",
      "Ersten Forschungszulage-Antrag (BSFZ) persönlich begleiten. Deliverable: 1 Antrag mit Bescheid.",
      "Fördersumme pro FuE-Projekt kalkulieren (Zulage auf Bemessungsgrundlage). Deliverable: 1 Kalkulationsbeispiel.",
      "One-Pager „Forschungszulage“ in echten Gesprächen testen. Deliverable: 5 dokumentierte Testgespräche."
    ]
  },
  {
    until: 13,
    title: "Phase 2 · Moat aufbauen: verifizierte BSFZ-Kriterien, Steuerberater-Partnerschaften, 24h-Service",
    focus: [
      "Verifizierte BSFZ-Kriterien-Datenbank aufbauen (mündlich geklärt). Deliverable: 10 verifizierte Kriterien.",
      "Partnerschaft mit Steuerberater oder BW-Ministerium persönlich verhandeln. Deliverable: 1 Vereinbarung oder LoI.",
      "Bewilligungsdaten aus 5 echten BSFZ-Anträgen dokumentieren. Deliverable: 5 Statistik-Einträge.",
      "24h-Erstbewertung für FuE-Projekte nachweisen. Deliverable: 3 Zeitstempel unter 24h.",
      "Nischenwissen Forschungszulage in 3 Vorträgen persönlich teilen. Deliverable: 3 gehaltene Vorträge.",
      "Exklusivzugang zu nicht öffentlich kommunizierten Programmhinweisen sichern. Deliverable: 1 Exklusivvereinbarung."
    ]
  },
  {
    until: 20,
    title: "Phase 3 · Go-to-Positionierung für Forschungszulage: Kunden, Case Studies, Sichtbarkeit in der FuE-Szene",
    focus: [
      "10 zahlende FuE-Kunden gewinnen. Deliverable: 10 unterschriebene Verträge.",
      "Bewilligungsquote bei der Forschungszulage veröffentlichen. Deliverable: 1 Live-Veröffentlichung.",
      "5 Weiterempfehlungen persönlich einholen. Deliverable: 5 dokumentierte Empfehlungen.",
      "Wöchentliche Sichtbarkeit in FuE-Kanälen aufbauen. Deliverable: 1 Beitrag pro Woche mit Link.",
      "Standard-BSFZ-Antragsprozess dokumentieren und schulen. Deliverable: 1 SOP + 1 geschulte Person.",
      "Rahmenverträge mit Partnern persönlich abschließen. Deliverable: 1 Rahmenvertrag."
    ]
  },
  {
    until: 28,
    title: "Phase 4 · Etablieren und skalieren bis 31.12.2027",
    focus: [
      "25+ aktive FuE-Kunden halten. Deliverable: Kundenzahl im CRM.",
      "Wiederkehrende Umsätze über Abos oder Wartungsverträge sichern. Deliverable: aktive Abo-Liste.",
      "Go-to-Status für Forschungszulage nachweisen (Top-3-Sichtbarkeit in der FuE-Szene). Deliverable: dokumentierte Rankings/Erwähnungen.",
      "Moat gegen Kopieren prüfen (Exklusivität, Daten, Beziehungen). Deliverable: Moat-Review mit Sparringspartner.",
      "Team und Prozesse skalieren. Deliverable: dokumentierte Skalierungsentscheidungen.",
      "Ziel 2027 erreicht – Review und Ausblick 2028. Deliverable: freigegebenes Review-Dokument."
    ]
  }
];

const DEFAULT_TODOS = [
  {
    id: "todo-1",
    text: "Domain forschungszulage.app (gehostet bei IONOS) an diese App anbinden. Deliverable: https://forschungszulage.app lädt die App mit SSL.",
    done: false,
    manual: [
      "IONOS-Kundenlogin öffnen → ‚Domains‘ → forschungszulage.app → ‚DNS‘ / ‚DNS-Verwaltung‘.",
      "CNAME-Record anlegen: Host-Feld ‚@‘ (Apex) oder leer lassen, ‚Zeigt auf‘ = kaihahne.github.io, TTL z. B. 3600 → speichern. Hinweis: Manche IONOS-Setups erlauben CNAME nur für Subdomains – dann ‚www‘ als CNAME auf kaihahne.github.io und Apex per A/AAAA-Records auf die GitHub-Pages-IPs (185.199.108–111.153).",
      "Optional: Subdomain ‚www‘ als weiteren CNAME auf kaihahne.github.io eintragen.",
      "SSL/TLS-Zertifikat (Let's Encrypt) in IONOS für forschungszulage.app aktivieren.",
      "GitHub: Repo KaiHahne/2028 → Settings → Pages → ‚Custom domain‘ = forschungszulage.app → Save; ‚Enforce HTTPS‘ aktivieren.",
      "DNS-Propagierung abwarten (meist Minuten, max. 24h) und https://forschungszulage.app im Browser prüfen.",
      "Wenn die App unter der Domain lädt: To-do hier in der App abhaken und im Fragebogen-Log als Deliverable eintragen."
    ]
  },
  { id: "todo-2", text: "Schritt 5 des Manuals ausführen: Custom Domain ‚forschungszulage.app‘ in den GitHub-Pages-Settings eintragen + Enforce HTTPS. Deliverable: Pages-Eintrag aktiv.", done: false },
  { id: "todo-3", text: "kaOi.de (Agentur-Auftritt) um Produkt-Link auf forschungszulage.app ergänzen, damit beide Domains zusammenspielen. Deliverable: Live-Link von kaOi.de auf die App.", done: false },
  { id: "todo-4", text: "Impressum- und Datenschutz-Seiten für forschungszulage.app und kaOi.de prüfen/ergänzen. Deliverable: beide Seiten live und konform.", done: false },
  { id: "todo-5", text: "BSFZ-Antragsprozess (Forschungszulage) dokumentieren. Deliverable: internes Prozessdokument.", done: false },
  { id: "todo-6", text: "Ersten Pilotkunden für Forschungszulage gewinnen. Deliverable: 1 unterschriebener Vertrag.", done: false }
];

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { log: [], todos: structuredClone(DEFAULT_TODOS) };
    const parsed = JSON.parse(raw);
    return {
      log: Array.isArray(parsed.log) ? parsed.log : [],
      todos: Array.isArray(parsed.todos) ? parsed.todos : structuredClone(DEFAULT_TODOS)
    };
  } catch {
    return { log: [], todos: structuredClone(DEFAULT_TODOS) };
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

  const todoList = document.getElementById("todo-list");
  todoList.innerHTML = "";
  state.todos.forEach(t => {
    const li = document.createElement("li");
    li.className = "milestone" + (t.done ? " done-item" : "");
    const cb = document.createElement("input");
    cb.type = "checkbox";
    cb.checked = t.done;
    cb.addEventListener("change", () => {
      t.done = cb.checked;
      saveState(state);
      render(state);
    });
    const body = document.createElement("div");
    body.className = "body";
    const title = document.createElement("div");
    title.className = "title";
    title.textContent = t.text;
    body.appendChild(title);
    if (t.manual) {
      const details = document.createElement("details");
      details.className = "manual";
      const summary = document.createElement("summary");
      summary.textContent = "Manual des Agenten (" + t.manual.length + " Schritte)";
      const ol = document.createElement("ol");
      t.manual.forEach(step => {
        const liStep = document.createElement("li");
        liStep.textContent = step;
        ol.appendChild(liStep);
      });
      details.append(summary, ol);
      body.appendChild(details);
    }
    li.append(cb, body);
    todoList.appendChild(li);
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
