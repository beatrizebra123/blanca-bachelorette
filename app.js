(function () {
  const STORE = "blanca-bachelorette-data";
  const DAYS = [
    { date: "2027-05-27", name: "Jueves" },
    { date: "2027-05-28", name: "Viernes" },
    { date: "2027-05-29", name: "Sábado" },
    { date: "2027-05-30", name: "Domingo" },
  ];

  // ---------- data ----------
  let data;
  try { data = JSON.parse(localStorage.getItem(STORE)) || null; } catch (e) { data = null; }
  if (!data) data = JSON.parse(JSON.stringify(window.DATA));
  if (!data.ideas) data.ideas = JSON.parse(JSON.stringify(window.DATA.ideas || []));
  const save = () => { try { localStorage.setItem(STORE, JSON.stringify(data)); } catch (e) {} };

  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const eur = (n) => "£" + (Number(n) || 0).toLocaleString("es-ES", { maximumFractionDigits: 0 });
  const uid = () => Math.random().toString(36).slice(2, 9);
  const safeUrl = (u) => (/^(https?:\/\/|assets\/|images\/)/i.test(u || "") ? u : "");

  // ---------- form schemas ----------
  const SCHEMAS = {
    housing: { title: "Alojamiento", fields: [
      ["name", "Nombre"], ["location", "Zona / ubicación"], ["owner", "Lo lleva"], ["priceTotal", "Precio total (£) · 0 = por confirmar", "number"],
      ["beds", "Camas / personas", "number"], ["link", "Enlace (Airbnb, Booking…)"],
      ["image", "Foto (URL o assets/archivo.jpg)"], ["notes", "Notas", "textarea"] ] },
    activities: { title: "Actividad", fields: [
      ["day", "Día", "day"], ["time", "Hora", "time"], ["title", "Actividad"], ["place", "Lugar"],
      ["price", "Precio por persona (£)", "number"], ["link", "Enlace"], ["notes", "Notas", "textarea"] ] },
    flights: { title: "Vuelo", fields: [
      ["name", "Quién"], ["direction", "Tipo", "select:Llegada,Salida"], ["day", "Fecha", "date"],
      ["time", "Hora", "time"], ["flight", "Nº de vuelo"], ["route", "Ruta (ej. MAD → PMI)"] ] },
    transport: { title: "Transporte", fields: [
      ["title", "Título"], ["detail", "Detalles", "textarea"], ["price", "Precio por persona (£)", "number"] ] },
    games: { title: "Juego", fields: [
      ["title", "Nombre del juego"], ["when", "Cuándo"], ["description", "Descripción / reglas", "textarea"] ] },
    merch: { title: "Merch", fields: [
      ["title", "Nombre"], ["description", "Descripción, tallas, colores…", "textarea"],
      ["price", "Precio (£)", "number"], ["image", "Foto (URL o assets/archivo.jpg)"] ] },
    ideas: { title: "Idea por zona", fields: [
      ["area", "Zona / alojamiento", "housing"], ["title", "Actividad"], ["price", "Precio (texto, ej. £25 / pers)"],
      ["notes", "Notas", "textarea"], ["link", "Enlace"] ] },
    settings: { title: "Ajustes", fields: [
      ["bride", "Nombre de la novia"], ["destination", "Destino"], ["groupSize", "Número de personas", "number"],
      ["note", "Nota de la novia (portada)", "textarea"] ] },
  };

  // ---------- dialog ----------
  const dlg = document.getElementById("dialog");
  const dlgForm = document.getElementById("dialog-form");
  let onSave = null;

  function openForm(kind, item, cb) {
    const schema = SCHEMAS[kind];
    document.getElementById("dialog-title").textContent = (item && item.id ? "Editar " : "Nuevo · ") + schema.title.toLowerCase();
    document.getElementById("dialog-fields").innerHTML = schema.fields.map(([key, label, type]) => {
      const v = item ? item[key] ?? "" : "";
      let input;
      if (type === "textarea") input = `<textarea name="${key}">${esc(v)}</textarea>`;
      else if (type === "day") input = `<select name="${key}">${DAYS.map((d) => `<option value="${d.date}" ${v === d.date ? "selected" : ""}>${d.name} ${d.date.slice(8)} mayo</option>`).join("")}</select>`;
      else if (type === "housing") input = `<select name="${key}">${data.housing.map((h) => `<option value="${h.id}" ${v === h.id ? "selected" : ""}>${esc(h.name)}</option>`).join("")}</select>`;
      else if (type && type.startsWith("select:")) input = `<select name="${key}">${type.slice(7).split(",").map((o) => `<option ${v === o ? "selected" : ""}>${o}</option>`).join("")}</select>`;
      else input = `<input name="${key}" type="${type || "text"}" value="${esc(v)}" ${type === "number" ? 'step="any" min="0"' : ""}>`;
      return `<label>${label}${input}</label>`;
    }).join("");
    onSave = cb;
    dlg.showModal();
  }

  dlg.addEventListener("close", () => {
    if (dlg.returnValue !== "ok" || !onSave) return;
    const out = {};
    new FormData(dlgForm).forEach((v, k) => { out[k] = v; });
    onSave(out);
    onSave = null;
  });

  function addItem(kind, preset) {
    openForm(kind, preset || (kind === "activities" ? { day: currentDayHint } : null), (vals) => {
      normalize(kind, vals);
      data[kind].push({ id: uid(), chosen: false, ...vals });
      commit();
    });
  }
  function editItem(kind, id) {
    const item = data[kind].find((x) => x.id === id);
    openForm(kind, item, (vals) => { normalize(kind, vals); Object.assign(item, vals); commit(); });
  }
  function normalize(kind, vals) {
    SCHEMAS[kind].fields.forEach(([k, , t]) => { if (t === "number") vals[k] = Number(vals[k]) || 0; });
  }
  function commit() { save(); render(); }
  let currentDayHint = DAYS[0].date;

  // ---------- render helpers ----------
  const actions = (kind, it, extra = "") => `
    <div class="card-actions edit-inline">
      ${extra}
      <button class="btn ghost sm" data-edit="${kind}" data-id="${it.id}">Editar</button>
      <button class="btn ghost sm" data-del="${kind}" data-id="${it.id}">Borrar</button>
    </div>`;
  const img = (src, fallback) => safeUrl(src)
    ? `<img class="card-img" src="${esc(safeUrl(src))}" alt="">`
    : `<div class="card-img placeholder">${esc(fallback)}</div>`;
  const linkHtml = (u, txt = "Ver enlace →") => safeUrl(u) ? `<a class="link" href="${esc(safeUrl(u))}" target="_blank" rel="noopener">${txt}</a>` : "";

  function renderBindings() {
    document.querySelectorAll("[data-bind]").forEach((el) => { el.textContent = data.settings[el.dataset.bind] ?? ""; });
  }

  function renderHousing() {
    const n = Number(data.settings.groupSize) || 1;
    const chosen = data.housing.find((h) => h.chosen);
    document.getElementById("housing-chosen").innerHTML = chosen
      ? `<p class="eyebrow">★ Elegido: <span class="red">${esc(chosen.name)}</span></p>`
      : `<p class="eyebrow">Aún sin decidir · ${data.housing.length} opciones</p>`;
    document.getElementById("housing-list").innerHTML = data.housing.map((h, i) => `
      <article class="card ${h.chosen ? "chosen" : ""}">
        ${h.chosen ? '<span class="badge">★ Elegido</span>' : ""}
        ${img(h.image, "Opción " + (i + 1))}
        <div class="card-body">
          <span class="meta">${esc(h.location)}${h.beds ? " · " + esc(h.beds) + " personas" : ""}</span>
          <h3>${esc(h.name)}</h3>
          ${h.owner ? `<span class="owner">Lo lleva: <strong>${esc(h.owner)}</strong></span>` : ""}
          ${Number(h.priceTotal)
            ? `<div class="price">${eur(h.priceTotal)} <small>total · ${eur(h.priceTotal / n)} / persona</small></div>`
            : `<div class="price">Precio <small>por confirmar</small></div>`}
          <p>${esc(h.notes)}</p>
          ${linkHtml(h.link)}
          ${(() => { const c = data.ideas.filter((i) => i.area === h.id).length; return c ? `<a class="link" href="#ideas-zona">${c} actividades por la zona →</a>` : ""; })()}
          ${actions("housing", h, `<button class="btn sm" data-choose="housing" data-id="${h.id}">${h.chosen ? "Quitar elección" : "Elegir esta"}</button>`)}
        </div>
      </article>`).join("") || `<p class="hint">Todavía no hay opciones.</p>`;
  }

  function renderActivities() {
    const chosen = data.activities.filter((a) => a.chosen);
    const total = chosen.reduce((s, a) => s + (Number(a.price) || 0), 0);
    document.getElementById("activities-summary").innerHTML = `
      <div><strong>${data.activities.length}</strong><span>opciones</span></div>
      <div><strong>${chosen.length}</strong><span>planes elegidos</span></div>
      <div><strong>${eur(total)}</strong><span>coste por persona (elegidos)</span></div>`;

    document.getElementById("calendar").innerHTML = DAYS.map((d) => {
      const items = data.activities.filter((a) => a.day === d.date).sort((a, b) => (a.time || "").localeCompare(b.time || ""));
      const dayTotal = items.filter((a) => a.chosen).reduce((s, a) => s + (Number(a.price) || 0), 0);
      return `
      <div class="day">
        <div class="day-head"><span class="day-num">${d.date.slice(8)}</span><span class="day-name">${d.name}<br>mayo</span></div>
        <div class="day-body">
          ${items.map((a) => `
            <div class="act ${a.chosen ? "chosen" : ""}">
              <div class="act-time">${a.chosen ? "★ " : ""}${esc(a.time) || "—"}</div>
              <div class="act-title">${esc(a.title)}</div>
              ${a.place ? `<div class="act-place">${esc(a.place)}</div>` : ""}
              ${a.notes ? `<div class="act-notes">${esc(a.notes)}</div>` : ""}
              <div class="act-price">${Number(a.price) ? eur(a.price) + " / pers" : "Gratis"}</div>
              ${linkHtml(a.link)}
              ${actions("activities", a, `<button class="btn sm" data-choose="activities" data-id="${a.id}">${a.chosen ? "Quitar ★" : "Elegir ★"}</button>`)}
            </div>`).join("") || `<div class="day-empty">Sin planes todavía</div>`}
          <div class="edit-bar"><button class="btn ghost sm" data-add-day="${d.date}">+ Añadir a este día</button></div>
        </div>
        <div class="day-total">Elegido: ${eur(dayTotal)} / pers</div>
      </div>`;
    }).join("");
  }

  function renderTravel() {
    const rows = [...data.flights].sort((a, b) => ((a.day || "") + (a.time || "")).localeCompare((b.day || "") + (b.time || "")));
    document.getElementById("flights").innerHTML = rows.length ? `
      <div class="table-wrap"><table>
        <thead><tr><th>Quién</th><th>Tipo</th><th>Fecha</th><th>Hora</th><th>Vuelo</th><th>Ruta</th><th class="edit-only-th"></th></tr></thead>
        <tbody>${rows.map((f) => `
          <tr>
            <td><strong>${esc(f.name)}</strong></td>
            <td><span class="tag ${f.direction === "Salida" ? "out" : ""}">${esc(f.direction)}</span></td>
            <td>${esc(f.day)}</td><td>${esc(f.time)}</td><td>${esc(f.flight)}</td><td>${esc(f.route)}</td>
            <td>${actions("flights", f)}</td>
          </tr>`).join("")}</tbody>
      </table></div>` : `<p class="hint">Aún no hay vuelos apuntados.</p>`;

    document.getElementById("transport").innerHTML = data.transport.map((t) => `
      <article class="card"><div class="card-body">
        <h3>${esc(t.title)}</h3>
        <p>${esc(t.detail)}</p>
        ${Number(t.price) ? `<div class="price">${eur(t.price)} <small>/ persona</small></div>` : ""}
        ${actions("transport", t)}
      </div></article>`).join("");
  }

  function renderGames() {
    document.getElementById("games-list").innerHTML = data.games.map((g, i) => `
      <article class="card"><div class="card-body">
        <span class="meta">Juego ${String(i + 1).padStart(2, "0")}${g.when ? " · " + esc(g.when) : ""}</span>
        <h3>${esc(g.title)}</h3>
        <p>${esc(g.description)}</p>
        ${actions("games", g)}
      </div></article>`).join("");
    document.getElementById("merch-list").innerHTML = data.merch.map((m) => `
      <article class="card">
        ${img(m.image, m.title)}
        <div class="card-body">
          <h3>${esc(m.title)}</h3>
          <p>${esc(m.description)}</p>
          ${Number(m.price) ? `<div class="price">${eur(m.price)}</div>` : ""}
          ${actions("merch", m)}
        </div>
      </article>`).join("");
  }

  function renderIdeas() {
    document.getElementById("ideas").innerHTML = data.housing.map((h) => {
      const items = data.ideas.filter((i) => i.area === h.id);
      return `
      <div class="idea-col">
        <div class="idea-head">
          <span class="meta">${esc(h.location)}</span>
          <h3>${esc(h.name)}</h3>
          ${h.owner ? `<span class="owner">Lo lleva: <strong>${esc(h.owner)}</strong></span>` : ""}
        </div>
        <div class="idea-list">
          ${items.map((i) => `
            <div class="idea">
              <div class="idea-top"><span class="idea-title">${esc(i.title)}</span><span class="idea-price">${esc(i.price) || "Por confirmar"}</span></div>
              ${i.notes ? `<div class="act-notes">${esc(i.notes)}</div>` : ""}
              ${linkHtml(i.link, "Más info →")}
              ${actions("ideas", i, `<button class="btn sm" data-tocal="${i.id}">→ Calendario</button>`)}
            </div>`).join("") || `<div class="day-empty">Sin ideas todavía</div>`}
          <div class="edit-bar"><button class="btn ghost sm" data-add-idea="${h.id}">+ Añadir idea</button></div>
        </div>
      </div>`;
    }).join("");
  }

  function render() {
    renderBindings(); renderHousing(); renderActivities(); renderIdeas(); renderTravel(); renderGames();
  }

  // ---------- events ----------
  document.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    const { add, addDay, addIdea, tocal, edit, del, choose, id } = b.dataset;
    if (add) addItem(add);
    else if (addIdea) addItem("ideas", { area: addIdea });
    else if (tocal) {
      const i = data.ideas.find((x) => x.id === tocal);
      const h = data.housing.find((x) => x.id === i.area);
      const num = parseFloat(String(i.price || "").replace(/[^\d.,]/g, "").replace(",", ".")) || 0;
      addItem("activities", { day: currentDayHint, title: i.title, place: h ? h.location : "", price: num, link: i.link, notes: i.notes });
    }
    else if (addDay) { currentDayHint = addDay; addItem("activities"); }
    else if (edit) editItem(edit, id);
    else if (del) {
      const it = data[del].find((x) => x.id === id);
      if (confirm(`¿Borrar "${it.title || it.name}"?`)) { data[del] = data[del].filter((x) => x.id !== id); commit(); }
    } else if (choose) {
      const it = data[choose].find((x) => x.id === id);
      if (choose === "housing") data.housing.forEach((h) => { if (h !== it) h.chosen = false; });
      it.chosen = !it.chosen; commit();
    }
  });

  document.getElementById("toggle-edit").addEventListener("click", (e) => {
    const on = document.body.classList.toggle("editing");
    e.target.textContent = on ? "✓ Terminar de editar" : "✎ Editar";
  });
  document.getElementById("edit-settings").addEventListener("click", () =>
    openForm("settings", data.settings, (vals) => { normalize("settings", vals); Object.assign(data.settings, vals); commit(); }));
  document.getElementById("reset").addEventListener("click", () => {
    if (!confirm("¿Descartar los cambios de este navegador y volver al data.js publicado?")) return;
    localStorage.removeItem(STORE);
    data = JSON.parse(JSON.stringify(window.DATA));
    render();
  });
  document.getElementById("export").addEventListener("click", () => {
    const content = "// Datos de la web. Generado desde el botón «Descargar data.js».\nwindow.DATA = " + JSON.stringify(data, null, 2) + ";\n";
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([content], { type: "text/javascript" }));
    a.download = "data.js";
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  });

  // ---------- tabs ----------
  function showTab() {
    const id = (location.hash || "#home").slice(1);
    const el = document.getElementById(id);
    const tab = el ? el.closest(".tab") : null;
    const target = tab ? tab.id : "home";
    document.querySelectorAll(".tab").forEach((t) => t.classList.toggle("active", t.id === target));
    document.querySelectorAll(".nav-links a").forEach((a) => a.classList.toggle("active", a.dataset.tab === target));
    if (el && el !== tab) el.scrollIntoView(); else window.scrollTo({ top: 0 });
  }
  window.addEventListener("hashchange", showTab);

  // ---------- countdown ----------
  function tick() {
    const target = new Date((data.settings.startDate || "2027-05-27") + "T00:00:00");
    let s = Math.max(0, Math.floor((target - new Date()) / 1000));
    const d = Math.floor(s / 86400); s -= d * 86400;
    const h = Math.floor(s / 3600); s -= h * 3600;
    const m = Math.floor(s / 60); s -= m * 60;
    const set = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = String(v).padStart(id === "cd-days" ? 1 : 2, "0"); };
    set("cd-days", d); set("cd-hours", h); set("cd-mins", m); set("cd-secs", s);
  }

  render(); showTab(); tick(); setInterval(tick, 1000);
})();
