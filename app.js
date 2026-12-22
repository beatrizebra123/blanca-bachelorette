(function () {
  const STORE = "blanca-bachelorette-data-v3";
  const VOTER_KEY = "blanca-bachelorette-voter";
  // Shared votes (Supabase). The key is public on purpose.
  const SB_URL = "https://nbopgwygkxydxdqmmidu.supabase.co";
  const SB_KEY = "sb_publishable_0A1dCDT4OGsXbYgNK5YfKg_GDFNH9kj";

  const DAYS = [
    { date: "2027-05-27", name: "Thursday" },
    { date: "2027-05-28", name: "Friday" },
    { date: "2027-05-29", name: "Saturday" },
    { date: "2027-05-30", name: "Sunday" },
  ];
  const CATS = [
    { id: "planes", title: "Plans", zoned: true },
    { id: "juegos", title: "Games", zoned: false },
    { id: "restaurantes", title: "Restaurants", zoned: true },
    { id: "bares", title: "Bars", zoned: true },
  ];

  // ---------- data ----------
  let data;
  try { data = JSON.parse(localStorage.getItem(STORE)) || null; } catch (e) { data = null; }
  if (!data) data = JSON.parse(JSON.stringify(window.DATA));
  // If the saved data comes from an older version, fill the gaps with the published data.
  Object.keys(window.DATA).forEach((k) => { if (data[k] === undefined || data[k] === null) data[k] = JSON.parse(JSON.stringify(window.DATA[k])); });
  ["housing", "activities", "options", "flights", "transport", "merch"].forEach((k) => { if (!Array.isArray(data[k])) data[k] = []; });
  if (!data.settings) data.settings = {};
  const save = () => { try { localStorage.setItem(STORE, JSON.stringify(data)); } catch (e) {} };

  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const gbp = (n) => "£" + (Number(n) || 0).toLocaleString("en-GB", { maximumFractionDigits: 0 });
  const uid = () => Math.random().toString(36).slice(2, 9);
  const safeUrl = (u) => (/^(https?:\/\/|assets\/|images\/)/i.test(u || "") ? u : "");
  const zoneName = (id) => { const h = data.housing.find((x) => x.id === id); return h ? h.location : ""; };

  // ---------- form schemas ----------
  const SCHEMAS = {
    housing: { title: "Place to stay", fields: [
      ["name", "Name"], ["location", "Area / location"], ["owner", "Handled by"], ["priceTotal", "Total price (£), 0 = TBC", "number"],
      ["beds", "Sleeps", "number"], ["link", "Link"], ["image", "Photo (URL or assets/file.jpg)"], ["notes", "Notes", "textarea"] ] },
    activities: { title: "Schedule plan", fields: [
      ["day", "Day", "day"], ["time", "Time", "time"], ["title", "Activity"], ["place", "Place"],
      ["price", "Price per person (£)", "number"], ["link", "Link"], ["notes", "Notes", "textarea"] ] },
    options: { title: "Voting option", fields: [
      ["cat", "Section", "select:planes,juegos,restaurantes,bares"], ["area", "Area", "zone"], ["title", "Name"],
      ["price", "Price (text, e.g. £25 / person)"], ["notes", "Notes", "textarea"], ["link", "Link"] ] },
    flights: { title: "Flight", fields: [
      ["name", "Who"], ["direction", "Type", "select:Arrival,Departure"], ["day", "Date", "date"],
      ["time", "Time", "time"], ["flight", "Flight no."], ["route", "Route (e.g. MAD → EDI)"] ] },
    transport: { title: "Transport", fields: [
      ["title", "Title"], ["detail", "Details", "textarea"], ["price", "Price per person (£)", "number"] ] },
    merch: { title: "T-shirts", fields: [
      ["title", "Name"], ["description", "Description", "textarea"], ["price", "Price (£)", "number"] ] },
    settings: { title: "Settings", fields: [
      ["bride", "Bride's name"], ["destination", "Destination"], ["groupSize", "Number of people", "number"] ] },
    voter: { title: "Who are you?", fields: [["name", "Your name (a first name or nickname; everyone who opens the site can see it)"]] },
  };

  // ---------- dialog ----------
  const dlg = document.getElementById("dialog");
  const dlgForm = document.getElementById("dialog-form");
  let onSave = null;

  function openForm(kind, item, cb, title) {
    const schema = SCHEMAS[kind];
    document.getElementById("dialog-title").textContent = title || ((item && item.id ? "Edit: " : "New: ") + schema.title.toLowerCase());
    document.getElementById("dialog-fields").innerHTML = schema.fields.map(([key, label, type]) => {
      const v = item ? item[key] ?? "" : "";
      let input;
      if (type === "textarea") input = `<textarea name="${key}">${esc(v)}</textarea>`;
      else if (type === "day") input = `<select name="${key}">${DAYS.map((d) => `<option value="${d.date}" ${v === d.date ? "selected" : ""}>${d.name} ${d.date.slice(8)} May</option>`).join("")}</select>`;
      else if (type === "zone") input = `<select name="${key}"><option value="">Any area</option>${data.housing.map((h) => `<option value="${h.id}" ${v === h.id ? "selected" : ""}>${esc(h.name)}</option>`).join("")}</select>`;
      else if (type && type.startsWith("select:")) input = `<select name="${key}">${type.slice(7).split(",").map((o) => `<option value="${o}" ${v === o ? "selected" : ""}>${(CATS.find((c) => c.id === o) || { title: o }).title}</option>`).join("")}</select>`;
      else input = `<input name="${key}" type="${type || "text"}" value="${esc(v)}" ${type === "number" ? 'step="any" min="0"' : ""} ${kind === "voter" ? 'required maxlength="40" autofocus' : ""}>`;
      return `<label>${label}${input}</label>`;
    }).join("");
    onSave = cb;
    dlg.showModal();
  }
  dlg.addEventListener("close", () => {
    const cb = onSave; onSave = null;
    if (dlg.returnValue !== "ok" || !cb) return;
    const out = {};
    new FormData(dlgForm).forEach((v, k) => { out[k] = v; });
    cb(out);
  });

  function normalize(kind, vals) { SCHEMAS[kind].fields.forEach(([k, , t]) => { if (t === "number") vals[k] = Number(vals[k]) || 0; }); }
  function commit() { save(); render(); }
  let currentDayHint = DAYS[0].date;
  function addItem(kind, preset) {
    openForm(kind, preset || null, (vals) => { normalize(kind, vals); data[kind].push({ id: uid(), chosen: false, ...vals }); commit(); });
  }
  function editItem(kind, id) {
    const item = data[kind].find((x) => x.id === id);
    openForm(kind, item, (vals) => { normalize(kind, vals); Object.assign(item, vals); commit(); });
  }

  // ---------- helpers ----------
  const actions = (kind, it, extra = "") => `
    <div class="card-actions edit-inline">
      ${extra}
      <button class="btn ghost sm" data-edit="${kind}" data-id="${it.id}">Edit</button>
      <button class="btn ghost sm" data-del="${kind}" data-id="${it.id}">Delete</button>
    </div>`;
  const linkHtml = (u, txt = "View link →") => safeUrl(u) ? `<a class="link" href="${esc(safeUrl(u))}" target="_blank" rel="noopener">${txt}</a>` : "";

  // ---------- votes ----------
  let votes = [];              // [{option_id, voter}]
  let votesOk = false;
  let zone = "all";
  const voter = () => localStorage.getItem(VOTER_KEY) || "";
  const sbHeaders = { apikey: SB_KEY, Authorization: "Bearer " + SB_KEY, "Content-Type": "application/json" };

  async function loadVotes() {
    try {
      const r = await fetch(`${SB_URL}/rest/v1/bach_votes?select=option_id,voter`, { headers: sbHeaders, credentials: "omit" });
      if (!r.ok) throw new Error(r.status);
      votes = await r.json(); votesOk = true;
    } catch (e) { votesOk = false; }
    renderVotes();
  }
  function askVoter(then) {
    openForm("voter", { name: voter() }, (v) => {
      const n = (v.name || "").trim().slice(0, 40);
      if (!n) return;
      localStorage.setItem(VOTER_KEY, n); renderVoter(); renderVotes();
      if (then) then();
    }, "Who are you?");
  }
  async function toggleVote(optionId) {
    const me = voter();
    if (!me) return askVoter(() => toggleVote(optionId));
    const has = votes.some((v) => v.option_id === optionId && v.voter === me);
    // optimistic
    votes = has ? votes.filter((v) => !(v.option_id === optionId && v.voter === me)) : [...votes, { option_id: optionId, voter: me }];
    renderVotes();
    try {
      const r = has
        ? await fetch(`${SB_URL}/rest/v1/bach_votes?option_id=eq.${encodeURIComponent(optionId)}&voter=eq.${encodeURIComponent(me)}`, { method: "DELETE", headers: sbHeaders, credentials: "omit" })
        : await fetch(`${SB_URL}/rest/v1/bach_votes`, { method: "POST", credentials: "omit", headers: { ...sbHeaders, Prefer: "return=minimal" }, body: JSON.stringify({ option_id: optionId, voter: me }) });
      if (!r.ok && r.status !== 409) throw new Error(r.status);
    } catch (e) { alert("Your vote could not be saved. Please try again."); }
    loadVotes();
  }

  function renderVoter() {
    const me = voter();
    document.getElementById("voter-name").textContent = me ? `Voting as ${me}` : "Tell us who you are to vote";
    document.getElementById("change-voter").textContent = me ? "Change name" : "Add my name";
  }
  function renderZoneFilter() {
    const zones = [{ id: "all", label: "All areas" }, ...data.housing.map((h) => ({ id: h.id, label: h.location.split(",")[0] }))];
    document.getElementById("zone-filter").innerHTML = zones.map((z) => `<button data-zone="${z.id}" class="${zone === z.id ? "on" : ""}">${esc(z.label)}</button>`).join("");
  }

  function renderVotes() {
    const me = voter();
    CATS.forEach((cat) => {
      let items = data.options.filter((o) => o.cat === cat.id);
      if (cat.zoned && zone !== "all") items = items.filter((o) => !o.area || o.area === zone);
      const count = (o) => votes.filter((v) => v.option_id === o.id).length;
      items = items.map((o) => ({ o, n: count(o) })).sort((a, b) => b.n - a.n);
      const max = Math.max(1, ...items.map((x) => x.n));
      const totalVoters = new Set(votes.filter((v) => data.options.some((o) => o.id === v.option_id && o.cat === cat.id)).map((v) => v.voter)).size;
      document.getElementById("vote-" + cat.id).innerHTML = `
        <div class="vote-head">
          <h3 class="serif-title sm">${cat.title}</h3>
          <span>${totalVoters} ${totalVoters === 1 ? "person has voted" : "people have voted"}</span>
        </div>
        <div class="edit-bar"><button class="btn sm" data-add-opt="${cat.id}">+ Add option</button></div>
        <div class="vote-grid">
          ${items.map(({ o, n }, idx) => {
            const names = votes.filter((v) => v.option_id === o.id).map((v) => v.voter);
            const mine = me && names.includes(me);
            return `
            <div class="opt ${mine ? "mine" : ""} ${idx === 0 && n > 0 ? "leader" : ""}">
              <div class="opt-top"><span class="opt-title">${esc(o.title)}</span>${o.price ? `<span class="opt-price">${esc(o.price)}</span>` : ""}</div>
              ${o.area ? `<span class="opt-zone">${esc(zoneName(o.area))}</span>` : ""}
              ${o.notes ? `<div class="opt-notes">${esc(o.notes)}</div>` : ""}
              ${linkHtml(o.link, "More info →")}
              <div class="bar"><i style="width:${(n / max) * 100}%"></i></div>
              <div class="opt-foot">
                <span class="voters">${n ? `${n} ${n === 1 ? "vote" : "votes"}: ${esc(names.join(", "))}` : "No votes yet"}</span>
                <button class="heart ${mine ? "on" : ""}" data-vote="${o.id}">${mine ? "♥ Voted" : "♡ Vote"}</button>
              </div>
              ${actions("options", o, cat.id !== "juegos" ? `<button class="btn sm" data-tocal="${o.id}">→ Schedule</button>` : "")}
            </div>`;
          }).join("") || `<p class="day-empty">No options in this area.</p>`}
        </div>
        ${cat.id === "juegos" ? data.merch.map((m) => `
          <div class="merch-card">
            <strong>${esc(m.title)}</strong>
            <span>${esc(m.description)}${Number(m.price) ? ` (${gbp(m.price)})` : ""}</span>
            ${actions("merch", m)}
          </div>`).join("") : ""}`;
    });
    renderSummaries();
    document.getElementById("vote-status").textContent = votesOk ? "" : "Votes can't be loaded right now. Retrying…";
  }

  // ---------- sections ----------
  function renderBindings() {
    document.querySelectorAll("[data-bind]").forEach((el) => { el.textContent = data.settings[el.dataset.bind] ?? ""; });
  }

  function renderHousing() {
    const n = Number(data.settings.groupSize) || 1;
    const chosen = data.housing.find((h) => h.chosen);
    document.getElementById("housing-chosen").innerHTML = chosen
      ? `<p class="status-line">Chosen: ${esc(chosen.name)}</p>`
      : `<p class="status-line">Not decided yet: ${data.housing.length} options on standby</p>`;
    document.getElementById("housing-list").innerHTML = data.housing.map((h, i) => {
      const ideas = data.options.filter((o) => o.area === h.id).length;
      return `
      <article class="card ${h.chosen ? "chosen" : ""}">
        ${h.chosen ? '<span class="badge">Chosen</span>' : ""}
        ${safeUrl(h.image) ? `<img class="card-img" referrerpolicy="no-referrer" src="${esc(safeUrl(h.image))}" alt="${esc(h.name)}">` : `<div class="card-img placeholder">Option ${i + 1}</div>`}
        <div class="card-body">
          <span class="meta">${esc(h.location)}${h.beds ? ", sleeps " + esc(h.beds) : ""}</span>
          <h3>${esc(h.name)}</h3>
          ${h.owner ? `<span class="owner">Handled by: <strong>${esc(h.owner)}</strong></span>` : ""}
          ${Number(h.priceTotal)
            ? `<div class="price">${gbp(h.priceTotal)} <small>total, ${gbp(h.priceTotal / n)} per person</small></div>`
            : `<div class="price">Price <small>TBC</small></div>`}
          <p>${esc(h.notes)}</p>
          <div class="card-links">
            ${linkHtml(h.link)}
            ${ideas ? `<a class="link" href="#activities" data-zone-link="${h.id}">${ideas} plans, restaurants and bars nearby →</a>` : ""}
          </div>
          ${actions("housing", h, `<button class="btn sm" data-choose="housing" data-id="${h.id}">${h.chosen ? "Undo choice" : "Choose this one"}</button>`)}
        </div>
      </article>`;
    }).join("") || `<p>No options yet.</p>`;
  }

  function renderCalendar() {
    document.getElementById("calendar").innerHTML = DAYS.map((d) => {
      const items = data.activities.filter((a) => a.day === d.date).sort((a, b) => (a.time || "").localeCompare(b.time || ""));
      const dayTotal = items.filter((a) => a.chosen).reduce((s, a) => s + (Number(a.price) || 0), 0);
      return `
      <div class="day">
        <div class="day-head"><span class="day-num">${d.date.slice(8)}</span><span class="day-name">${d.name}<br>May</span></div>
        <div class="day-body">
          ${items.map((a) => `
            <div class="act ${a.chosen ? "chosen" : ""}">
              ${a.chosen || a.time ? `<div class="act-time">${a.chosen ? "★ " : ""}${esc(a.time)}</div>` : ""}
              <div class="act-title">${esc(a.title)}</div>
              ${a.place ? `<div class="act-place">${esc(a.place)}</div>` : ""}
              ${a.notes ? `<div class="act-notes">${esc(a.notes)}</div>` : ""}
              ${Number(a.price) ? `<div class="act-price">${gbp(a.price)} per person</div>` : ""}
              ${linkHtml(a.link)}
              ${actions("activities", a, `<button class="btn sm" data-choose="activities" data-id="${a.id}">${a.chosen ? "Undo ★" : "Confirm ★"}</button>`)}
            </div>`).join("") || `<div class="day-empty">TBC</div>`}
          <div class="edit-bar"><button class="btn ghost sm" data-add-day="${d.date}">+ Add to this day</button></div>
        </div>
        ${dayTotal ? `<div class="day-total">Confirmed: ${gbp(dayTotal)} per person</div>` : ""}
      </div>`;
    }).join("");
  }

  function renderTravel() {
    const rows = [...data.flights].sort((a, b) => ((a.day || "") + (a.time || "")).localeCompare((b.day || "") + (b.time || "")));
    document.getElementById("flights").innerHTML = rows.length ? `
      <div class="table-wrap"><table>
        <thead><tr><th>Who</th><th>Type</th><th>Date</th><th>Time</th><th>Flight</th><th>Route</th><th></th></tr></thead>
        <tbody>${rows.map((f) => `
          <tr>
            <td><strong>${esc(f.name)}</strong></td>
            <td><span class="tag ${f.direction === "Departure" ? "out" : ""}">${esc(f.direction)}</span></td>
            <td>${esc(f.day)}</td><td>${esc(f.time)}</td><td>${esc(f.flight)}</td><td>${esc(f.route)}</td>
            <td>${actions("flights", f)}</td>
          </tr>`).join("")}</tbody>
      </table></div>` : `<p>No flights added yet.</p>`;
    document.getElementById("transport").innerHTML = data.transport.map((t) => `
      <article class="card"><div class="card-body">
        <h3>${esc(t.title)}</h3>
        <p>${esc(t.detail)}</p>
        ${Number(t.price) ? `<div class="price">${gbp(t.price)} <small>per person</small></div>` : ""}
        ${actions("transport", t)}
      </div></article>`).join("");
  }

  function render() {
    renderBindings(); renderHousing(); renderCalendar(); renderZoneFilter(); renderVoter(); renderVotes(); renderTravel(); renderSummaries();
  }

  // ---------- events ----------
  document.addEventListener("click", (e) => {
    const zl = e.target.closest("[data-zone-link]");
    if (zl) { zone = zl.dataset.zoneLink; renderZoneFilter(); renderVotes(); return; }
    const b = e.target.closest("button");
    if (!b) return;
    const d = b.dataset;
    if (d.vote) toggleVote(d.vote);
    else if (d.zone) { zone = d.zone; renderZoneFilter(); renderVotes(); }
    else if (d.add) addItem(d.add, d.add === "activities" ? { day: currentDayHint } : null);
    else if (d.addDay) { currentDayHint = d.addDay; addItem("activities", { day: d.addDay }); }
    else if (d.addOpt) addItem("options", { cat: d.addOpt, area: zone === "all" ? "" : zone });
    else if (d.tocal) {
      const o = data.options.find((x) => x.id === d.tocal);
      const num = parseFloat(String(o.price || "").replace(/[^\d.,]/g, "").replace(",", ".")) || 0;
      addItem("activities", { day: currentDayHint, title: o.title, place: zoneName(o.area), price: num, link: o.link, notes: o.notes });
    }
    else if (d.edit) editItem(d.edit, d.id);
    else if (d.del) {
      const it = data[d.del].find((x) => x.id === d.id);
      if (confirm(`Delete "${it.title || it.name}"?`)) { data[d.del] = data[d.del].filter((x) => x.id !== d.id); commit(); }
    } else if (d.choose) {
      const it = data[d.choose].find((x) => x.id === d.id);
      if (d.choose === "housing") data.housing.forEach((h) => { if (h !== it) h.chosen = false; });
      it.chosen = !it.chosen; commit();
    }
  });

  document.getElementById("change-voter").addEventListener("click", () => askVoter());
  // Editing tools only appear when the address ends in ?edit
  document.body.classList.toggle("can-edit", new URLSearchParams(location.search).has("edit"));
  document.getElementById("toggle-edit").addEventListener("click", (e) => {
    const on = document.body.classList.toggle("editing");
    e.target.textContent = on ? "✓ Done editing" : "✎ Edit";
  });
  document.getElementById("edit-settings").addEventListener("click", () =>
    openForm("settings", data.settings, (vals) => { normalize("settings", vals); Object.assign(data.settings, vals); commit(); }));
  document.getElementById("reset").addEventListener("click", () => {
    if (!confirm("Discard the changes in this browser and go back to the published data.js?")) return;
    localStorage.removeItem(STORE);
    data = JSON.parse(JSON.stringify(window.DATA));
    render();
  });
  document.getElementById("export").addEventListener("click", () => {
    const content = "// Site data. Generated with the “Download data.js” button.\nwindow.DATA = " + JSON.stringify(data, null, 2) + ";\n";
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([content], { type: "text/javascript" }));
    a.download = "data.js";
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  });

  // ---------- pages ----------
  function showTab() {
    const id = (location.hash || "#home").slice(1);
    const target = document.querySelector(`section.tab#${CSS.escape(id)}`) ? id : "home";
    document.querySelectorAll(".tab").forEach((t) => t.classList.toggle("active", t.id === target));
    document.querySelectorAll(".nav a").forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + target));
    window.scrollTo({ top: 0, behavior: "instant" });
  }
  window.addEventListener("hashchange", showTab);
  window.addEventListener("load", () => setTimeout(() => window.scrollTo({ top: 0, behavior: "instant" }), 0));

  // ---------- landing summaries ----------
  function renderSummaries() {
    const el = document.getElementById("summaries");
    if (!el) return;
    const chosenHouse = data.housing.find((h) => h.chosen);
    const voterCount = new Set(votes.map((v) => v.voter)).size;
    const counts = {};
    votes.forEach((v) => { counts[v.option_id] = (counts[v.option_id] || 0) + 1; });
    const topId = Object.keys(counts).sort((a, b) => counts[b] - counts[a])[0];
    const top = topId && data.options.find((o) => o.id === topId);
    const arrivals = data.flights.filter((f) => f.direction === "Arrival").length;
    const castle = "assets/aldourie.jpg";
    const pics = { housing: castle, activities: "assets/masquerade.jpg", travel: "assets/green-dress.jpg" };
    const tiles = [
      ["housing", "Housing", chosenHouse ? `Chosen: ${chosenHouse.name}.` : `${data.housing.length} options on standby: ${data.housing.map((h) => h.name.split(":")[0]).join(", ")}.`],
      ["activities", "Activities & games", `${data.options.length} options to vote on: plans, games, restaurants and bars. ${voterCount ? `${voterCount} ${voterCount === 1 ? "person has" : "people have"} voted${top ? `; ${top.title} is in the lead` : ""}.` : "No votes yet."}`],
      ["travel", "Travel", `${data.flights.length} ${data.flights.length === 1 ? "flight" : "flights"} added (${arrivals} ${arrivals === 1 ? "arrival" : "arrivals"}). Transport: ${data.transport.map((t) => t.title).join(", ")}.`],
    ];
    el.innerHTML = tiles.map(([id, title, text], i) => `
      <a class="summary-card" href="#${id}">
        <figure class="polaroid ${i % 2 ? "tilt-r" : "tilt-l"}"><img src="${pics[id]}" alt=""></figure>
        <h3>${esc(title)}</h3>
        <p>${esc(text)}</p>
        <span class="btn light sm">See more</span>
      </a>`).join("");
  }

  // ---------- countdown ----------
  function tick() {
    const target = new Date((data.settings.startDate || "2027-05-27") + "T00:00:00");
    let s = Math.max(0, Math.floor((target - new Date()) / 1000));
    const dd = Math.floor(s / 86400); s -= dd * 86400;
    const h = Math.floor(s / 3600); s -= h * 3600;
    const m = Math.floor(s / 60); s -= m * 60;
    const set = (id, v, pad) => { const el = document.getElementById(id); if (el) el.textContent = String(v).padStart(pad, "0"); };
    set("cd-days", dd, 1); set("cd-hours", h, 2); set("cd-mins", m, 2); set("cd-secs", s, 2);
  }

  render(); showTab(); tick(); setInterval(tick, 1000);
  loadVotes(); setInterval(loadVotes, 15000);
})();
