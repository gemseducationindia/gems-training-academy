/* GEMS Training Academy: lead journey, admin handbook, counsellor training and quizzes. No build step. */
(function () {
  const CFG = window.GCT_CONFIG;
  const { MODULES, STAGES, REASONS } = window.GCT_CONTENT;
  const A = window.GTA_ADMIN;
  const app = document.getElementById("app");

  /* ---------- helpers ---------- */
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const fill = (s) => String(s).replace(/\{\{(\w+)\}\}/g, (_, k) => esc(CFG[k] || ""));
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const store = {
    get(k, d) { try { const v = localStorage.getItem("gta:" + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem("gta:" + k, JSON.stringify(v)); } catch (e) {} }
  };
  const go = (h) => { location.hash = h; };
  /* counsellor.html: only the lead journey, counsellor training and its quizzes. */
  const CO = window.GTA_MODE === "counsellor";
  /* reports-hub.html: only the Reports Hub tutorial. */
  const RH = window.GTA_MODE === "reports" || window.GTA_MODE === "reports-school";
  /* reports-hub-school.html: the same page, with the school leader film. */
  const RS = window.GTA_MODE === "reports-school";

  /* Simple line icons (24px grid, stroke = currentColor). */
  const ICON = {
    play: '<path d="M8 5.5v13l10.5-6.5z"/>',
    book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5"/>',
    screen: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>',
    check: '<path d="M9 11.5l2.5 2.5L16 9.5"/><rect x="3.5" y="3.5" width="17" height="17" rx="4"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    back: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
    full: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4-4"/>',
    phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a1 1 0 0 1-1 1A16 16 0 0 1 4 5a1 1 0 0 1 1-1z"/>',
    print: '<path d="M7 9V3h10v6M7 18H4v-8h16v8h-3M7 14h10v7H7z"/>'
  };
  const ic = (n, cls) => `<svg class="ico ${cls || ""}" viewBox="0 0 24 24" aria-hidden="true">${ICON[n]}</svg>`;

  /* ---------- the lead journey (today's CRM flow) ---------- */
  const JOURNEY = {
    enquiry: [
      { st: "New", t: "Enquiry comes in", d: "From the website, ads, QR codes, walk-in and event forms. Shared out to a counsellor by itself. Shows in Fresh leads.", to: "crm-basics/1" },
      { t: "Call the parent", d: "Phone button on the enquiry. The call goes out on Exotel. When it ends, the call log appears on the enquiry by itself.", to: "calling/0" },
      { t: "Update the call log", d: "Open the call, click the pencil, set the outcome (e.g. Spoke to parent) and Hot / Warm / Cold, then Update.", to: "calling/1" },
      { st: "Contacted", t: "Move to Contacted", d: "Change New to Contacted by hand, and only if the call connected.", to: "calling/3" },
      { st: "Visit Scheduled", t: "Book a visit", d: "Date, time and who meets the family. Saving it hands the family to the school.", to: "visits/0" },
      { st: "Visit Done", t: "Mark the visit", d: "After the family visits: Visit Done, how it went and a short note.", to: "visits/2" },
      { t: "Fees and discount", d: "Data tab of the enquiry. Check the fee grid. Enter any discount accurately, with its reason.", to: "financials/2" },
      { st: "Application Submitted", t: "Start Application", d: "The enquiry becomes an application. The fees and discount carry over.", to: "financials/4" }
    ],
    application: [
      { st: "Application Fee Paid", t: "Record the fee", d: "Amount, paid on, and the receipt or transaction number.", to: "application/1" },
      { st: "Documents Submitted", t: "Documents in", d: "Move the status when the family's documents are received.", to: "application/2" },
      { st: "Admission Letter Released", t: "Admission letter", d: "The letter is saved with the application.", to: "application/2" },
      { st: "Blocking Fee Paid", t: "Record the admission blocking fee", d: "Same payment dialog: amount, date, receipt.", to: "application/3" },
      { st: "Enrolled", t: "Seat confirmed", d: "All payments listed on the Data tab with receipts.", to: "application/3" }
    ],
    short: ["New", "Call", "Call log", "Contacted", "Book visit", "Visit Done", "Fees + discount", "Start Application", "Payments", "Enrolled"]
  };
  const lane = (title, sub, list, startNo, compact) => `
    <section class="lane">
      <header><h3>${title}</h3><span>${sub}</span></header>
      <ol class="jsteps ${compact ? "compact" : ""} c${list.length}">${list.map((s, i) => `
        <li><span class="n">${startNo + i}</span><div>
          ${s.st ? `<span class="tag">${esc(s.st)}</span>` : ""}<b>${esc(s.t)}</b>
          <p>${esc(s.d)}</p>${compact ? "" : `<a href="#/train/${s.to}">Learn this step ${ic("arrow")}</a>`}</div></li>`).join("")}
      </ol>
    </section>`;
  const journeyLanes = (compact) =>
    lane("1 · Enquiry", "Enquiries menu · the counsellor who owns the lead", JOURNEY.enquiry, 1, compact) +
    `<div class="handover">${ic("arrow")} Saving the visit hands the family to the school: the desk becomes School and the school counsellor owns the lead.</div>` +
    lane("2 · Application", "Applications menu · the school counsellor", JOURNEY.application, JOURNEY.enquiry.length + 1, compact);
  const journeyNotes = () => `
    <div class="notes4">
      <div class="box"><b>Call not answered</b><p>Set a task with a due time. It shows in Today's followup. Unanswered numbers show in DNP Leads.</p></div>
      <div class="box"><b>Visit missed</b><p>It shows in Visit No show. Call the family again and rebook the visit.</p></div>
      <div class="box"><b>Auto dialler (central team)</b><p>Marks every dialled lead Replied by itself, and New to Contacted when the call connects. Each lead opens in a new tab.</p></div>
      <div class="box"><b>Endings</b><p>Enquiry: <span class="chip">Junk</span> or <span class="chip">Lost</span>. Application: <span class="chip">Waitlisted</span> <span class="chip">Rejected</span> <span class="chip">Withdrawn</span>. Always pick the reason.</p></div>
    </div>`;
  const flowStrip = () => `<ol class="strip">${JOURNEY.short.map((s) => `<li>${esc(s)}</li>`).join("")}</ol>`;

  /* ---------- layout ---------- */
  function page(active, inner, cls) {
    const tabs = RH ? [["reports", "Reports Hub tutorial", "Tutorial"]] : (CO ? [["train", "Training"], ["journey", "Lead journey"], ["quizzes", "Quizzes"]]
      : [["journey", "Lead journey", "Journey"], ["handbook", "Admin handbook", "Handbook"], ["train", "Train a counsellor", "Train"], ["quizzes", "Quizzes"]]);
    app.innerHTML = `
      <header class="top"><div class="topin">
        <a class="brand" href="${RH ? "#/reports" : CO ? "#/train" : "#/"}"><img class="logo" src="assets/img/favicon-64.png" alt="GEMS"><span><b>Training Academy</b><small>${RS ? "Reports Hub · School leaders" : RH ? "Reports Hub" : CO ? "Counsellor training" : "Exotel + Admissions CRM"}</small></span></a>
        <nav class="tabs">${tabs.map(([h, t, sh]) => `<a href="#/${h}" class="${active === h ? "on" : ""}"${sh ? ` data-s="${sh}"` : ""}>${t}</a>`).join("")}</nav>
      </div></header>
      <main class="${cls || ""}">${inner}</main>`;
    window.scrollTo(0, 0);
  }
  const head = (kicker, title, text) => `<section class="phead">${kicker ? `<p class="kicker">${kicker}</p>` : ""}<h1>${title}</h1>${text ? `<p>${text}</p>` : ""}</section>`;
  const video = (name, poster, v) => `<figure class="media"><div class="vwrap"><video controls playsinline preload="metadata" poster="assets/video/${poster || name}.jpg${v || ""}" src="assets/video/${name}.mp4${v || ""}"></video></div>
      <div class="vctl"><button class="chipbtn" data-speed="0.75">0.75×</button><button class="chipbtn" data-speed="1">1×</button><button class="chipbtn" data-act="replay">Replay</button></div></figure>`;

  /* ---------- home ---------- */
  function viewHome() {
    const read = store.get("read", {});
    const total = A.SECTIONS.reduce((n, s) => n + s.topics.length, 0);
    const done = Object.keys(read).length;
    page("", `
      ${head("GEMS Admissions", "Learn it. Do it. Teach it.", "Short, step-by-step training for Exotel calling and the GEMS Admissions CRM. Every step has a clip recorded on the real CRM.")}
      <a class="feature" href="#/journey">
        <span class="thumb"><img src="assets/video/lead-journey.jpg?v=4" alt=""><span class="playbtn">${ic("play")}</span></span>
        <span class="ftext"><span class="kicker">Start here · 5 min film</span><b>The lead journey</b>
          <span>One family from first enquiry to Enrolled, recorded on the CRM. Then the steps to remember.</span>
          ${flowStrip()}</span>
      </a>
      <div class="cards3">
        <a class="card link" href="#/handbook">${ic("book", "big")}<b>Admin handbook</b><span>For the Exotel and CRM owner: counsellors, groups, flows and numbers, CRM users and telephony, fixing common problems.</span><em>${done} of ${total} topics read ${ic("arrow")}</em></a>
        <a class="card link" href="#/train">${ic("screen", "big")}<b>Train a counsellor</b><span>Share your screen and go step by step: calls and the call log, views, visits, fees and discount, application.</span><em>${MODULES.length} modules ${ic("arrow")}</em></a>
        <a class="card link" href="#/quizzes">${ic("check", "big")}<b>Quizzes</b><span>Admin quizzes for the platform owner, a quiz for every module and a final mix for counsellors.</span><em>Pass mark ${CFG.PASS_MARK}% ${ic("arrow")}</em></a>
      </div>
      <section class="card">
        <h2>How a call works</h2>
        ${extra("callmap")}
      </section>`);
  }

  /* ---------- lead journey ---------- */
  function viewJourney() {
    page("journey", `
      ${head("Lead journey", "From first enquiry to Enrolled", "Watch the film once. It follows one test family on the real CRM, slowly, step by step. Then learn the steps below.")}
      <div class="jtop">${video("lead-journey", null, "?v=4")}</div>
      <div class="jhead"><h2>The steps to remember</h2></div>
      ${flowStrip()}
      <div class="lanes">${journeyLanes(false)}</div>
      ${journeyNotes()}
      <section class="card worklists"><h3>Your work lists</h3><p class="muted">Left sidebar of the CRM, under Public Views.</p>
        <div class="chips">${["Fresh leads", "Leads not called", "DNP Leads", "Today's followup", "Missed Follow-up", "Visits today", "Visit No show", "Hot & Warm Leads", "Application Submitted"].map((v) => `<span class="chip">${esc(v)}</span>`).join("")}</div></section>
      <p class="center"><a class="btn" href="#/train/calling/0">Go through it step by step ${ic("arrow")}</a></p>`);
  }

  /* ---------- extras (diagrams, tables, templates) ---------- */
  function extra(kind) {
    if (kind === "callmap") return `
      <ol class="flowmap">
        <li><b>CRM</b><span>Counsellor clicks the phone button on the enquiry</span></li>
        <li><b>Exotel flow</b><span>Gems Outbound &lt;name&gt; → their group</span></li>
        <li><b>Counsellor's phone rings</b><span>Counsellor picks up, then the parent is dialled</span></li>
        <li><b>Parent's phone</b><span>Sees only the official GEMS number</span></li>
        <li><b>Back in the CRM</b><span>The call log appears on the enquiry by itself</span></li>
      </ol>
      <p class="muted small">Recorded every time. The parent never sees the counsellor's personal number.</p>`;
    if (kind === "newuser") return `<ol class="chips6">${["Add person", "Verify number", "Create group", "Duplicate flow", "Attach ExoPhone", "CRM telephony"].map((s, i) => `<li><span>${i + 1}</span>${s}</li>`).join("")}</ol>`;
    if (kind === "emailtemplate") return template(A.EMAIL_TEMPLATE);
    if (kind === "trainingemail") return template(A.TRAINING_EMAIL);
    if (kind === "journey") return `<div class="jstrip">${flowStrip()}</div>`;
    if (kind === "stages") return `<p class="k">Enquiry stages</p><ol class="strip">${STAGES.enquiry.map((s) => `<li>${esc(s)}</li>`).join("")}</ol>`;
    if (kind === "appstages") return `<p class="k">Application stages</p><ol class="strip">${STAGES.application.map((s) => `<li>${esc(s)}</li>`).join("")}</ol>`;
    if (kind === "rolestable") return table(["Who", "Roles to tick", "Takes new enquiries", "Campus permission"], A.ROLES_TABLE);
    if (kind === "statustable") return table(["Status", "Stage", "What it means"], A.STATUS_TABLE);
    if (kind === "viewstable") return table(["Quick view", "What it shows", "When to use"], A.VIEWS_TABLE);
    if (kind === "faq") return `<div class="faq">${A.FAQ.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("")}</div>`;
    if (kind === "walkins") return `<div class="walkins"><p class="k">Walk-in form links</p><div class="grid">${CFG.CAMPUSES.map((c) =>
      `<a class="campus ${c.brand}" target="_blank" rel="noopener" href="${CFG.WALKIN_BASE + c.slug}/new"><span>${esc(c.name)}</span><small>Open form ↗</small></a>`).join("")}</div>
      <p class="muted small">Don't submit test entries: every submit creates a real lead.</p></div>`;
    if (kind === "reasons") return `<div class="reasons"><div class="box"><p class="k">Junk: not a real enquiry</p><ul>${REASONS.junk.map((r) => `<li>${esc(r)}</li>`).join("")}</ul></div>
      <div class="box"><p class="k">Lost: real family, not going ahead</p><ul>${REASONS.lost.map((r) => `<li>${esc(r)}</li>`).join("")}</ul></div></div>`;
    return "";
  }
  const table = (h, rows) => `<div class="tbl"><table><thead><tr>${h.map((x) => `<th>${esc(x)}</th>`).join("")}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c, i) => `<td data-h="${esc(h[i])}">${i ? esc(c) : `<b>${esc(c)}</b>`}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
  const template = (t) => `<div class="tmpl"><pre>${esc(t)}</pre><button class="chipbtn copy" data-copy="${esc(t)}">Copy</button></div>`;

  function media(l) {
    let h = "";
    if (l.video) h += video(l.video);
    const img = l.img || l.image;
    if (img) h += `<figure class="shot"><img src="${img.src}" alt="${esc(img.alt || img.caption || "")}" loading="lazy" data-zoom><figcaption>${esc(img.caption || "")} <span class="muted">· tap to enlarge</span></figcaption></figure>`;
    return h;
  }
  const notes = (l) =>
    (l.remember ? `<div class="note good"><b>Remember</b>${fill(l.remember)}</div>` : "") +
    (l.tip ? `<div class="note good"><b>Tip</b>${fill(l.tip)}</div>` : "") +
    (l.warn ? `<div class="note warn"><b>Careful</b>${fill(l.warn)}</div>` : "");
  const steps = (list, big) => list.length ? `<ol class="steps ${big ? "big" : ""}">${list.map((s) => `<li>${fill(s)}</li>`).join("")}</ol>` : "";

  /* ---------- handbook ---------- */
  function viewHandbook(sid, tid) {
    const secs = A.SECTIONS;
    const flat = []; secs.forEach((s) => s.topics.forEach((t) => flat.push([s, t])));
    let idx = flat.findIndex(([s, t]) => s.id === sid && t.id === tid);
    if (idx < 0) idx = sid ? Math.max(0, flat.findIndex(([s]) => s.id === sid)) : 0;
    const [S, T] = flat[idx];
    const read = store.get("read", {});
    const key = S.id + "/" + T.id;
    const nav = secs.map((s) => `<div class="navsec"><p>${esc(s.title)}</p>${s.topics.map((t) => {
      const k = s.id + "/" + t.id;
      return `<a href="#/handbook/${k}" class="${k === key ? "cur" : ""} ${read[k] ? "read" : ""}">${esc(t.title)}</a>`;
    }).join("")}</div>`).join("");
    const pick = `<label class="mpick"><span>Topic ${idx + 1} of ${flat.length}</span><select id="pick">${secs.map((s) => `<optgroup label="${esc(s.title)}">${s.topics.map((t) =>
      `<option value="${s.id}/${t.id}" ${s.id + "/" + t.id === key ? "selected" : ""}>${read[s.id + "/" + t.id] ? "✓ " : ""}${esc(t.title)}</option>`).join("")}</optgroup>`).join("")}</select></label>`;
    const prev = flat[idx - 1], next = flat[idx + 1];
    page("handbook", `
      <div class="hb">
        <aside class="side"><div class="searchbox">${ic("search")}<input id="q" placeholder="Search topics" autocomplete="off"></div><div id="nav">${nav}</div></aside>
        <article class="topic">
          ${pick}
          <p class="crumb">${esc(S.title)} · ${idx + 1} of ${flat.length}</p>
          <h1>${esc(T.title)}</h1>
          <p class="lead">${fill(T.intro)}</p>
          ${media(T)}
          ${T.extra ? extra(T.extra) : ""}
          ${steps(T.steps)}
          ${notes(T)}
          <label class="tick"><input type="checkbox" id="readbox" ${read[key] ? "checked" : ""}> I've learnt this</label>
          <div class="pager">
            ${prev ? `<a class="btn ghost" href="#/handbook/${prev[0].id}/${prev[1].id}">${ic("back")} <span>${esc(prev[1].title)}</span></a>` : "<span></span>"}
            ${next ? `<a class="btn" href="#/handbook/${next[0].id}/${next[1].id}"><span>${esc(next[1].title)}</span> ${ic("arrow")}</a>` : `<a class="btn" href="#/quizzes">Admin quizzes ${ic("arrow")}</a>`}
          </div>
        </article>
      </div>`);
    document.getElementById("readbox").onchange = (e) => { const r = store.get("read", {}); if (e.target.checked) r[key] = 1; else delete r[key]; store.set("read", r); viewHandbook(S.id, T.id); };
    document.getElementById("pick").onchange = (e) => go("#/handbook/" + e.target.value);
    const cur = document.querySelector("#nav a.cur"); if (cur && cur.scrollIntoView) cur.scrollIntoView({ block: "nearest" });
    const q = document.getElementById("q");
    q.oninput = () => {
      const v = q.value.toLowerCase().trim();
      document.querySelectorAll("#nav a").forEach((a) => {
        const [s, t] = a.getAttribute("href").replace("#/handbook/", "").split("/");
        const topic = secs.find((x) => x.id === s).topics.find((x) => x.id === t);
        const text = (topic.title + " " + topic.intro + " " + topic.steps.join(" ")).toLowerCase();
        a.style.display = !v || text.includes(v) ? "" : "none";
      });
    };
  }

  /* ---------- trainer (screen share) ---------- */
  function viewTrainList() {
    const prog = store.get("train", {});
    page("train", `
      ${CO ? head("Counsellor training", "Learn the CRM, one step at a time", "Go through the modules in order. In each step, play the clip and read the steps. End each module with its quiz.")
        : head("Train a counsellor", "Share your screen and go step by step", "Open a module on Teams, play the clip, read the steps, then ask the question at the bottom. End each module with its quiz.")}
      <a class="jlink" href="#/journey">${ic("play")}<span><b>New here? Watch the lead journey first.</b> 5 minutes, the whole flow on the real CRM.</span>${ic("arrow")}</a>
      <div class="mods">${MODULES.map((m, i) => `
        <a class="mod" href="#/train/${m.id}/0"><span class="num">${i + 1}</span><span class="body"><b>${esc(m.title)}</b><span>${esc(m.summary)}</span>
        <small>${m.lessons.length} steps · about ${m.minutes} min${prog[m.id] != null ? ` · <span class="${prog[m.id] >= CFG.PASS_MARK ? "ok" : "no"}">quiz ${prog[m.id]}%</span>` : ""}</small></span></a>`).join("")}
      </div>`);
  }

  function viewTrain(mid, k) {
    const mi = MODULES.findIndex((m) => m.id === mid);
    if (mi < 0) return go("#/train");
    const m = MODULES[mi];
    k = Math.max(0, Math.min(m.lessons.length - 1, parseInt(k, 10) || 0));
    const l = m.lessons[k];
    const dots = m.lessons.map((x, i) => `<a href="#/train/${mid}/${i}" class="dot ${i === k ? "cur" : i < k ? "done" : ""}" title="${esc(x.title)}">${i + 1}</a>`).join("");
    const last = k === m.lessons.length - 1;
    const hasMedia = l.video || l.img || l.image || l.extra;
    page("train", `
      <div class="present" id="present">
        <div class="pbar">
          <a href="#/train" class="iconlink" aria-label="All modules">${ic("back")}</a>
          <span class="ptitle"><small>Module ${mi + 1} of ${MODULES.length}</small>${esc(m.title)}</span>
          <span class="dots">${dots}</span><span class="pcount">${k + 1} / ${m.lessons.length}</span>
          <button class="iconlink fsbtn" id="fs" aria-label="Full screen">${ic("full")}</button>
        </div>
        <div class="pprog"><span style="width:${((k + 1) / m.lessons.length) * 100}%"></span></div>
        <h1>${esc(l.title)}</h1>
        <p class="lead">${fill(l.intro)}</p>
        <div class="pgrid ${hasMedia ? "" : "nomedia"}">
          ${hasMedia ? `<div>${media(l)}${l.extra ? extra(l.extra) : ""}</div>` : ""}
          <div>${steps(l.steps, true)}${notes(l)}</div>
        </div>
        ${l.check ? `<section class="ask"><p class="k">${CO ? "Check yourself" : "Ask the counsellor"}</p><div id="qbox"></div></section>` : ""}
        <div class="pager">
          ${k > 0 ? `<a class="btn ghost" href="#/train/${mid}/${k - 1}">${ic("back")} Back</a>` : mi > 0 ? `<a class="btn ghost" href="#/train/${MODULES[mi - 1].id}/0">${ic("back")} Previous module</a>` : "<span></span>"}
          ${last ? `<a class="btn" href="#/quiz/mod-${mid}">Module quiz ${ic("arrow")}</a>` : `<a class="btn" href="#/train/${mid}/${k + 1}">Next ${ic("arrow")}</a>`}
        </div>
      </div>`, "wide");
    if (l.check) question(document.getElementById("qbox"), l.check, { reveal: true });
    document.getElementById("fs").onclick = () => {
      const el = document.documentElement;
      if (!document.fullscreenElement) (el.requestFullscreen || el.webkitRequestFullscreen).call(el); else document.exitFullscreen();
    };
  }

  /* ---------- questions ---------- */
  function question(box, q, opt) {
    opt = opt || {};
    const id = Math.random().toString(36).slice(2, 8);
    let body = "", getAns, correct;
    const t = q.type;
    if (t === "single" || t === "multi") {
      const order = shuffle(q.options.map((_, i) => i));
      body = `<div class="opts">${order.map((i) => `<label class="opt"><input type="${t === "single" ? "radio" : "checkbox"}" name="o${id}" value="${i}"><span>${fill(q.options[i])}</span></label>`).join("")}</div>${t === "multi" ? `<p class="muted small">Select all that apply.</p>` : ""}`;
      getAns = () => [...box.querySelectorAll("input:checked")].map((x) => +x.value);
      correct = (a) => t === "single" ? a[0] === q.answer : a.length === q.answer.length && q.answer.every((x) => a.includes(x));
    } else if (t === "order") {
      let items = shuffle(q.items); while (q.items.length > 1 && items.join() === q.items.join()) items = shuffle(q.items);
      body = `<ol class="order">${items.map((s) => `<li><span>${esc(s)}</span><button type="button" class="mv" data-d="-1" aria-label="Move up">▲</button><button type="button" class="mv" data-d="1" aria-label="Move down">▼</button></li>`).join("")}</ol><p class="muted small">Use ▲ ▼ to put them in order.</p>`;
      getAns = () => [...box.querySelectorAll(".order li span")].map((x) => x.textContent);
      correct = (a) => a.join("|") === q.items.join("|");
    } else if (t === "number") {
      body = `<div class="num">${q.prefix ? `<span>${esc(q.prefix)}</span>` : ""}<input type="text" inputmode="numeric" placeholder="Type the number"></div>`;
      getAns = () => +(box.querySelector(".num input").value.replace(/[^\d.]/g, "") || NaN);
      correct = (a) => a === q.answer;
    } else if (t === "hotspot") {
      body = `<div class="hot"><img src="${q.img}" alt=""><span class="mark" hidden></span><span class="zone" hidden></span></div><p class="muted small">Tap the right place on the picture.</p>`;
      let pt = null;
      getAns = () => pt;
      correct = (p) => p && p[0] >= q.box[0] && p[0] <= q.box[2] && p[1] >= q.box[1] && p[1] <= q.box[3];
      setTimeout(() => {
        const hot = box.querySelector(".hot"), mk = hot.querySelector(".mark");
        hot.onclick = (e) => {
          if (box.dataset.done) return;
          const r = hot.getBoundingClientRect();
          pt = [((e.clientX - r.left) / r.width) * 100, ((e.clientY - r.top) / r.height) * 100];
          mk.hidden = false; mk.style.left = pt[0] + "%"; mk.style.top = pt[1] + "%";
        };
      });
    }
    box.innerHTML = `<p class="q">${fill(q.q)}</p>${body}
      <div class="qact"><button class="btn" data-check>Check answer</button>${opt.reveal ? `<button class="btn ghost" data-show>Show answer</button>` : ""}</div><div class="fb" hidden></div>`;
    box.querySelectorAll(".mv").forEach((b) => b.onclick = () => {
      const li = b.parentElement, d = +b.dataset.d;
      if (d < 0 && li.previousElementSibling) li.parentElement.insertBefore(li, li.previousElementSibling);
      if (d > 0 && li.nextElementSibling) li.parentElement.insertBefore(li.nextElementSibling, li);
    });
    const fb = box.querySelector(".fb");
    const answerText = () => t === "single" ? fill(q.options[q.answer]) : t === "multi" ? q.answer.map((i) => fill(q.options[i])).join(", ") :
      t === "order" ? q.items.map(esc).join(" → ") : t === "number" ? esc((q.prefix || "") + q.answer.toLocaleString("en-IN")) : "the highlighted area";
    const finish = (ok, shown) => {
      box.dataset.done = 1;
      box.querySelectorAll("input,.mv").forEach((x) => x.disabled = true);
      box.querySelector("[data-check]").disabled = true;
      const sb = box.querySelector("[data-show]"); if (sb) sb.disabled = true;
      if (t === "hotspot") { const z = box.querySelector(".zone"); z.hidden = false; Object.assign(z.style, { left: q.box[0] + "%", top: q.box[1] + "%", width: q.box[2] - q.box[0] + "%", height: q.box[3] - q.box[1] + "%" }); }
      if (t === "single" || t === "multi") box.querySelectorAll(".opt").forEach((o) => {
        const v = +o.querySelector("input").value, right = t === "single" ? v === q.answer : q.answer.includes(v);
        if (right) o.classList.add("right"); else if (o.querySelector("input").checked) o.classList.add("wrong");
      });
      fb.hidden = false;
      fb.className = "fb " + (shown ? "info" : ok ? "ok" : "bad");
      fb.innerHTML = `<b>${shown ? "Answer" : ok ? "Correct" : "Not quite"}</b> ${ok ? "" : `Right answer: ${answerText()}. `}${fill(q.explain || "")}`;
      if (opt.onDone) opt.onDone(ok && !shown);
    };
    box.querySelector("[data-check]").onclick = () => {
      const a = getAns();
      if (a == null || (Array.isArray(a) && !a.length && t !== "order") || (t === "number" && isNaN(a))) { fb.hidden = false; fb.className = "fb info"; fb.textContent = "Choose an answer first."; return; }
      finish(correct(a), false);
    };
    const sb = box.querySelector("[data-show]"); if (sb) sb.onclick = () => finish(false, true);
  }

  /* ---------- quizzes ---------- */
  function quizDefs() {
    const list = CO ? [] : A.ADMIN_QUIZZES.map((z) => ({ id: z.id, group: "Admin", title: z.title, summary: z.summary, n: z.questions.length, questions: () => shuffle(z.questions) }));
    MODULES.forEach((m, i) => list.push({ id: "mod-" + m.id, group: "Counsellor", title: `${i + 1}. ${m.title}`, summary: m.summary, n: Math.min(CFG.QUIZ_SIZE, m.bank.length), questions: () => shuffle(m.bank).slice(0, CFG.QUIZ_SIZE) }));
    list.push({ id: "final", group: "Counsellor", title: "Final mix", summary: `${CFG.FINAL_SIZE} questions from every module.`, n: CFG.FINAL_SIZE, questions: () => shuffle(MODULES.flatMap((m) => m.bank)).slice(0, CFG.FINAL_SIZE) });
    return list;
  }
  function viewQuizzes() {
    const best = store.get("best", {});
    const card = (z) => `<a class="mod" href="#/quiz/${z.id}"><span class="num q">${ic("check")}</span><span class="body"><b>${esc(z.title)}</b><span>${esc(z.summary)}</span>
      <small>${z.n} questions · ${best[z.id] != null ? `<span class="${best[z.id] >= CFG.PASS_MARK ? "ok" : "no"}">best on this device ${best[z.id]}%</span>` : "not taken yet"}</small></span></a>`;
    const d = quizDefs();
    page("quizzes", `
      ${head("Quizzes", "Check what you know", `Pass mark ${CFG.PASS_MARK}%. Questions and options are shuffled every time. Each answer shows the right answer and why.`)}
      ${CO ? "" : `<h2 class="sec">Admin</h2><div class="mods">${d.filter((z) => z.group === "Admin").map(card).join("")}</div>`}
      <h2 class="sec">Counsellor</h2><div class="mods">${d.filter((z) => z.group === "Counsellor").map(card).join("")}</div>`);
  }
  function viewQuiz(id) {
    const z = quizDefs().find((x) => x.id === id);
    if (!z) return go("#/quizzes");
    const qs = z.questions();
    let i = 0, score = 0;
    const step = () => {
      if (i >= qs.length) return result();
      page("quizzes", `<div class="quiz"><div class="qhead"><a href="#/quizzes" class="iconlink" aria-label="Leave quiz">${ic("back")}</a><span><small>${esc(z.title)}</small>Question ${i + 1} of ${qs.length}</span><span class="score">Score ${score}</span></div>
        <div class="pprog"><span style="width:${(i / qs.length) * 100}%"></span></div><div class="card" id="qbox"></div>
        <div class="pager"><a class="btn ghost" href="#/quizzes">Leave quiz</a><button class="btn" id="nx" disabled>Next ${ic("arrow")}</button></div></div>`);
      question(document.getElementById("qbox"), qs[i], { onDone: (ok) => { if (ok) score++; const n = document.getElementById("nx"); n.disabled = false; n.focus({ preventScroll: true }); } });
      document.getElementById("nx").onclick = () => { i++; step(); };
    };
    const result = () => {
      const pct = Math.round((score / qs.length) * 100), pass = pct >= CFG.PASS_MARK;
      const best = store.get("best", {}); best[id] = Math.max(best[id] || 0, pct); store.set("best", best);
      if (id.startsWith("mod-")) { const p = store.get("train", {}); p[id.slice(4)] = pct; store.set("train", p); }
      const mi = MODULES.findIndex((m) => "mod-" + m.id === id);
      const nextMod = mi >= 0 && MODULES[mi + 1];
      page("quizzes", `<div class="quiz result ${pass ? "pass" : "fail"}"><div class="pct">${pct}%</div><h1>${pass ? "Passed" : "Not yet"}</h1>
        <p>${score} of ${qs.length} correct. Pass mark ${CFG.PASS_MARK}%.</p>
        <p class="muted">${pass ? "Well done." : "Go through the module again, then retake the quiz."}</p>
        <div class="pager center"><a class="btn ghost" href="#/quiz/${id}">Retake</a>
        ${nextMod ? `<a class="btn" href="#/train/${nextMod.id}/0">Next: ${esc(nextMod.title)} ${ic("arrow")}</a>` : `<a class="btn" href="#/quizzes">All quizzes</a>`}</div></div>`);
    };
    step();
  }

  /* ---------- global events ---------- */
  document.addEventListener("click", (e) => {
    const t = e.target.closest ? e.target.closest("[data-copy],[data-speed],[data-act],img[data-zoom]") : null;
    if (!t) return;
    if (t.dataset.copy != null) { navigator.clipboard && navigator.clipboard.writeText(t.dataset.copy); t.textContent = "Copied ✓"; }
    if (t.dataset.speed) { const v = t.closest("figure").querySelector("video"); v.playbackRate = +t.dataset.speed; t.parentElement.querySelectorAll("[data-speed]").forEach((b) => b.classList.toggle("on", b === t)); }
    if (t.dataset.act === "replay") { const v = t.closest("figure").querySelector("video"); v.currentTime = 0; v.play(); }
    if (t.matches("img[data-zoom]")) { const d = document.createElement("div"); d.className = "zoom"; d.innerHTML = `<img src="${t.src}" alt="">`; d.onclick = () => d.remove(); document.body.appendChild(d); }
  });
  document.addEventListener("keydown", (e) => {
    if (!location.hash.startsWith("#/train/") || /INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) return;
    const [, , mid, k] = location.hash.split("/");
    const m = MODULES.find((x) => x.id === mid); if (!m) return;
    if (e.key === "ArrowRight") { if (+k < m.lessons.length - 1) go(`#/train/${mid}/${+k + 1}`); else go(`#/quiz/mod-${mid}`); }
    if (e.key === "ArrowLeft" && +k > 0) go(`#/train/${mid}/${+k - 1}`);
  });

  /* ---------- Reports Hub tutorial (reports-hub.html) ---------- */
  const HUB_URL = "https://gemseducationindia.github.io/gems-report-hub/";
  const RH_CH = [
    { t: 13, n: "Getting started", how: ["Open the hub and sign in with your dashboard username and password. You stay signed in for 12 hours.", "You only see the reports your login is allowed to see: a school login sees its own campus, Corporate sees every campus.", "Click a tile: the report opens in a new tab, already signed in."] },
    { t: 48, n: "Sales", how: ["Business: leads, walk-ins, new admissions vs target, billing before and after discount.", "Pick a period (Today, Last 7 days, This month, All time) and a campus, or All campuses by grade.", "Scroll for the sales funnel with conversion at every step. Print gives a clean copy for reviews.", "School teams: dials, connects, talk time and visits per counsellor. Pick one counsellor to see only them.", "Call audit: Coaching shows who needs help first. Hear call opens the summary, what the parent raised and the score. Parents' voice shows what families ask about."] },
    { t: 131, n: "Marketing", how: ["Marketing audit: spend, leads, visits, applications, enrolments, cost per admission.", "Each campus has a table by channel: open Meta or Google to see every campaign.", "Filter by agency or campus at the top. Leads CSV downloads the leads.", "Week on week compares this week with the last.", "Marketing creatives: every ad with spend, clicks and leads. Ad gallery + sort by lowest cost per lead finds the winners. Google is one click away."] },
    { t: 194, n: "CareDesk", how: ["Tickets raised, open now, first response time, resolved on time and parents' rating.", "The campus table compares schools as tickets per 100 students.", "See what parents write about and every open ticket, oldest first.", "Click a campus or a period at the top to narrow it down."] },
    { t: 229, n: "Central team", how: ["Central desk tab: the team's calls, talk time and visits, plus the lead book (leads held, untouched).", "Central Team Manager: switch an agent off when on leave (no new CRM leads, no inbound calls), on when back.", "User Insights: what is going well, what needs attention, hours on the system each day.", "Auto dialler: calls back parents who didn't pick up, one at a time; pauses during any call."] },
    { t: 279, n: "Corporate & admin", how: ["GEMS Pulse (right of the hub): ask in plain English, e.g. “How are we doing?”. Common questions answer instantly, others in about a minute. Read-only.", "Users (admins): add a person, choose what they see and their campuses, set a password. Live in about 2 minutes.", "Usage (admins): who was active this week, who never signed in, most opened reports. Click a name for their history."] },
  ];
  const RS_CH = [
    { t: 14, n: "Getting started", how: ["Open the hub and sign in with your username and password. You stay signed in for 12 hours.", "Your home page shows your school only. Every report opens filtered to your campus.", "Click a tile: it opens in a new tab, already signed in.", "Campus fact files (Training and reference) has your fees and facilities for parent calls."] },
    { t: 57, n: "Admissions", how: ["Business: leads, walk-ins, new admissions vs your target, billing before and after discount.", "Pick a period (This month shows the month so far). Tick Show by grade to see which grades are filling up.", "Scroll for the sales funnel with conversion at each step. Print gives a clean copy for reviews.", "School calling: dials, connects, talk time and visits per counsellor, plus the lead book (leads held, never called). Pick one counsellor to see only them.", "Call audit: Coaching shows who needs help first and the one skill to work on. Open a call for its summary and what the parent raised. Parents' voice and Week on week sit alongside."] },
    { t: 158, n: "Marketing", how: ["Marketing audit: what was spent on ads for your school and what it brought in, with cost per admission.", "Open Meta to see every campaign with its cost per lead. Leads CSV downloads your school's leads.", "What leads are saying shows why leads were lost; Grades parents ask for shows demand by grade.", "Week on week shows 15 weeks of trend.", "Marketing creatives: every ad that ran for your school. Ad gallery shows the ads with cost and results."] },
    { t: 207, n: "CareDesk", how: ["Tickets raised, open now, first response time, resolved on time and parents' rating.", "Tickets per week shows whether the load is rising or falling.", "Every open ticket, oldest first. Past its deadline shows in red."] },
    { t: 236, n: "GEMS Pulse", how: ["Ask in plain English on the right of the hub, e.g. “How are we doing?” for a brief on your school.", "“Are we on track for target?” gives your weekly pace, what you need each week, and where you'll land.", "Common questions answer instantly. Pulse only reads data; it never changes the CRM."] },
    { t: 271, n: "Weekly routine", how: ["Monday: check Business and ask Pulse if you're on track.", "Midweek: review calling and go through one coaching call with your team.", "Friday: clear any open CareDesk tickets."] },
  ];
  const mmss = (t) => `${Math.floor(t / 60)}:${String(t % 60).padStart(2, "0")}`;
  function viewReports() {
    const CHS = RS ? RS_CH : RH_CH, VID = RS ? "reports-hub-school-leaders" : "reports-hub-tutorial";
    page("reports", `
      ${RS ? head("Reports Hub · 5 min film", "Reports Hub for school leaders", "Your school's admissions, marketing and parent help desk, with one sign-in. Watch the film, then use the steps below as a quick reference.")
        : head("Reports Hub · 6 min film", "Reports Hub tutorial", "Every GEMS report in one place, with one sign-in. Watch the film, then use the steps below as a quick reference.")}
      <figure class="media"><div class="vwrap"><video id="rhv" controls playsinline preload="metadata" poster="assets/video/${VID}.jpg?v=1" src="assets/video/${VID}.mp4?v=1">
        <track kind="captions" srclang="en" label="English" src="assets/video/${VID}.vtt?v=1"></video></div>
        <div class="vctl"><button class="chipbtn" data-speed="0.75">0.75×</button><button class="chipbtn" data-speed="1">1×</button><button class="chipbtn" data-speed="1.25">1.25×</button><button class="chipbtn" data-act="replay">Replay</button></div></figure>
      <div class="rhch">${CHS.map((c, i) => `<button class="rhchip" data-seek="${c.t}"><span>${mmss(c.t)}</span>${i ? String(i).padStart(2, "0") + " · " : ""}${esc(c.n)}</button>`).join("")}</div>
      <a class="jlink" href="${HUB_URL}" target="_blank" rel="noopener">${ic("arrow")}<span><b>Open the Reports Hub.</b> Sign in with your dashboard username and password.</span>${ic("arrow")}</a>
      <div class="rhgrid">${CHS.map((c, i) => `<section class="card"><p class="kicker">${i === 0 ? "Start here" : RS && i === CHS.length - 1 ? "Wrap-up" : "Part " + i} · <a href="#/reports" data-seek="${c.t}">watch from ${mmss(c.t)}</a></p><h2>${esc(c.n)}</h2>
        <ul>${c.how.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></section>`).join("")}</div>
      <p class="note">Screens in the film use made-up sample data.</p>`);
  }
  document.addEventListener("click", (e) => {
    const b = e.target.closest ? e.target.closest("[data-seek]") : null; if (!b) return;
    e.preventDefault(); const v = document.getElementById("rhv"); if (!v) return;
    const t = +b.dataset.seek, seek = () => { v.currentTime = t; v.play().catch(() => {}); }; if (v.readyState >= 1) seek(); else { v.addEventListener("loadedmetadata", seek, { once: true }); v.load(); } v.scrollIntoView({ behavior: "smooth", block: "center" });
  });

  function route() {
    const p = location.hash.replace(/^#\/?/, "").split("/");
    if (RH) return viewReports();
    if (CO && !["train", "quizzes", "quiz", "journey"].includes(p[0])) return viewTrainList();
    if (p[0] === "journey") return viewJourney();
    if (p[0] === "handbook") return viewHandbook(p[1], p[2]);
    if (p[0] === "train" && p[1]) return viewTrain(p[1], p[2]);
    if (p[0] === "train") return viewTrainList();
    if (p[0] === "quizzes") return viewQuizzes();
    if (p[0] === "quiz") return viewQuiz(p[1]);
    viewHome();
  }
  window.addEventListener("hashchange", route);
  route();
})();
