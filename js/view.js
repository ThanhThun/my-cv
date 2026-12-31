/* ============ VIEW: chỉ render DOM và bắt sự kiện ============ */
// Icon dạng SVG nội tuyến (không phụ thuộc thư viện ngoài)
const ICONS = {
  phone: '<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/>',
  flow: '<rect x="3" y="4" width="6" height="5" rx="1.2"/><rect x="15" y="4" width="6" height="5" rx="1.2"/><rect x="9" y="15" width="6" height="5" rx="1.2"/><path d="M9 6.5h6M6 9v3.5h12V9M12 12.5V15"/>',
  tune: '<path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/>',
  trophy: '<path d="M8 4h8v5a4 4 0 0 1-8 0V4z"/><path d="M8 6H5a2 2 0 0 0 2 4M16 6h3a2 2 0 0 1-2 4M12 13v4M8.5 20h7M10 17h4"/>',
  db: '<ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6"/>',
  sheet: '<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M4 9.5h16M4 14.5h16M10 4v16"/>',
  shield: '<path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6l7-3z"/><path d="M9 12l2.2 2.2L15.5 10"/>',
  people: '<circle cx="9" cy="8" r="3"/><path d="M3.5 19a5.5 5.5 0 0 1 11 0"/><circle cx="17" cy="9" r="2.3"/><path d="M16 14.3a4.5 4.5 0 0 1 5 4.2"/>',
  user: '<circle cx="12" cy="8" r="3.5"/><path d="M5 20a7 7 0 0 1 14 0"/>',
  code: '<rect x="3" y="5" width="18" height="12" rx="2"/><path d="M10 9.5L8 11l2 1.5M14 9.5l2 1.5-2 1.5M8 20h8"/>',
  help: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.6 2.6 0 1 1 3.6 2.4c-.7.4-1.1.9-1.1 1.8M12 17h.01"/>',
  bell: '<path d="M6 16v-5a6 6 0 0 1 12 0v5l1.5 2h-15L6 16z"/><path d="M10 20.5a2 2 0 0 0 4 0"/>',
  search: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>',
  book: '<path d="M4 5.5C6.5 4.5 9.5 4.5 12 6c2.5-1.5 5.5-1.5 8-.5V19c-2.5-1-5.5-1-8 .5-2.5-1.5-5.5-1.5-8-.5V5.5z"/><path d="M12 6v13.5"/>',
  check: '<circle cx="12" cy="12" r="9"/><path d="M8 12.2l2.7 2.7L16 9.5"/>',
  wallet: '<rect x="3" y="6" width="18" height="13" rx="2.5"/><path d="M3 10h18M16.5 14.5h.01"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.5 3.8 5.5 3.8 9S14.5 18.5 12 21c-2.5-2.5-3.8-5.5-3.8-9S9.5 5.5 12 3z"/>',
  calendar: '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M8 3v4M16 3v4"/>',
  headset: '<path d="M4 13v-1a8 8 0 0 1 16 0v1"/><rect x="3" y="13" width="4" height="6" rx="1.5"/><rect x="17" y="13" width="4" height="6" rx="1.5"/><path d="M19 19c0 1.5-2 2.5-5 2.5"/>',
  chart: '<path d="M4 19h16M7 16v-5M12 16V7M17 16v-8"/>'
};
const View = {
  $: s => document.querySelector(s),
  seg(items, cur, attr, cls) {
    return '<div class="seg' + (cls ? " " + cls : "") + '">' + items.map(([k, l, s]) => `<button data-${attr}="${k}"${k === cur ? ' class="on"' : ""}><span class="f">${l}</span><span class="s">${s || l}</span></button>`).join("") + "</div>";
  },
  render(m) {
    const u = m.ui, c = m.contact, ok = !!m.photo;
    document.documentElement.lang = m.lang;
    document.title = m.name + " – " + m.title;
    this.$("#hdr").innerHTML =
      '<a class="logo" href="#" data-go="home"><img src="assets/logo.png" alt="W">ILLIAM</a>' +
      '<nav class="links">' + (CONFIG.lockRole ? "" : '<div class="mrole">' + this.seg(m.roles, m.role, "role") + "</div>") + m.nav.map(n => `<a href="#" data-go="${n[0]}">${n[1]}</a>`).join("") + "</nav>" +
      '<div class="tg">' + (CONFIG.lockRole ? "" : this.seg(m.roles, m.role, "role", "dsk")) + this.seg(m.langs, m.lang, "lang") + "</div>" +
      '<button class="burger" data-menu="1" aria-label="Menu" aria-expanded="false"><span></span><span></span><span></span></button>';
    const row = (k, v) => `<div class="rw"><b>${k}</b><span>${v}</span></div>`;
    const sk = `<section class="sec" id="skills"><h2>${u.skills}</h2><div class="sk">` +
      m.skills.map(g => `<div><b>${g[0]}</b>` + g[1].map(s => `<span class="chip">${s}</span>`).join("") + "</div>").join("") + "</div>" +
      (m.softSkills && m.softSkills.length
        ? `<div class="sub-box"><h3>${u.softSkills}</h3><ul class="soft-sk">` +
          m.softSkills.map(s => `<li><b>${s.title}:</b> ${s.desc}</li>`).join("") + "</ul></div>"
        : "") + "</section>";
    this.$("#app").innerHTML =
      '<section class="hero" id="home">' + (ok ? `<img class="bg" alt="" src="${m.photo}">` : "") +
      '<div class="panel"><div><span class="hi">' + u.hi + '</span><div class="rl">' + m.title + "</div>" +
      row(u.name, m.name) + row(u.pos, m.title) + row(u.loc, u.city) +
      row(u.phone, `<a href="tel:${c.phone.replace(/ /g, "")}">${c.phone}</a>`) +
      row(u.mail, `<a href="mailto:${c.email}">${c.email}</a>`) + row(u.edu, m.edu.school) + "</div>" +
      '<div class="ph">' + (ok ? `<img alt="${m.name}" src="${m.photo}">` : '<div class="ph0">TT</div>') + "</div></div></section>" +
      `<section class="sec" id="summary"><h2>${u.summary}</h2><p class="sum">${m.sum}</p></section>` +
      (m.skillsAfterExp ? "" : sk) +
      `<section class="sec" id="exp"><h2>${u.exp}</h2>` +
        m.jobs.map(j => `<div class="job"><div class="jh"><b>${j.co}</b><span>${j.date}</span></div><div class="jr">${j.role}</div>` +
          (j.visual ? this.visual(j.visual) : "<ul>" + (j.items || []).map(t => `<li>${t}</li>`).join("") + "</ul>") + "</div>").join("") + "</section>" +
      (m.projects && m.projects.length
        ? `<section class="sec" id="projects"><h2>${u.projects}</h2>` +
          m.projects.map(j => `<div class="job"><div class="jh"><b>${j.co}</b><span>${j.date}</span></div><div class="jr">${j.role}</div>` +
            (j.links && j.links.length
              ? `<div class="pj-bar">` + j.links.map(lk => `<a class="pj-btn${lk.sec ? " sec-btn" : ""}" href="${lk.url}" target="_blank" rel="noopener noreferrer">${this.svg(lk.ic)}<span>${lk.label} ↗</span></a>`).join("") + (j.url ? `<a class="pj-url" href="${j.url}" target="_blank" rel="noopener noreferrer">${j.url}</a>` : "") + `</div>`
              : (j.url ? `<div class="pj-bar"><a class="pj-btn" href="${j.url}" target="_blank" rel="noopener noreferrer">${this.svg("globe")}<span>${u.openProject} ↗</span></a><a class="pj-url" href="${j.url}" target="_blank" rel="noopener noreferrer">${j.url}</a></div>` : "")) +
            (j.visual ? this.visual(j.visual) : "<ul>" + (j.items || []).map(t => `<li>${t}</li>`).join("") + "</ul>") + "</div>").join("") + "</section>"
        : "") +
      (m.skillsAfterExp ? sk : "") +
      `<section class="sec" id="edu"><h2>${u.edu}</h2><div class="ed"><div><b>${m.edu.school}</b><br>${m.edu.major}</div><span>${m.edu.date}</span></div>` +
        `<div class="ed"><div><b>${u.cert}</b><br>${m.edu.cert}` +
        (m.edu.certUrl ? ` – <a class="ext-link" href="${m.edu.certUrl}" target="_blank" rel="noopener noreferrer">${u.seeMore} ↗</a>` : "") +
        `</div><span>${m.edu.certDate}</span></div>` +
        (m.languages && m.languages.length
          ? `<div class="sub-box"><h3>${u.languages}</h3><div class="lang-list">` +
            m.languages.map(l => `<div class="lang-item"><b>${l.name}</b><span>${l.level}</span></div>`).join("") + "</div></div>"
          : "") + "</section>" +
      `<section class="sec" id="contact"><h2>${u.contact}</h2><a class="cb" href="mailto:${c.email}">${c.email}</a><a class="cb" href="tel:${c.phone.replace(/ /g, "")}">${c.phone}</a></section>` +
      `<footer>© 2026 ${m.name}</footer>`;
  },
  svg(k) { return `<svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[k]}</svg>`; },
  // Một bước trong sơ đồ + dãy bước nối bằng mũi tên
  step(s, cls) { return `<div class="st${cls ? " " + cls : ""}"><span class="si">${this.svg(s.ic)}</span><span class="tx"><b>${s.t}</b><small>${s.s}</small></span></div>`; },
  chain(steps, cls) { return steps.map(s => this.step(s, cls)).join('<i class="ar"></i>'); },
  // Khối "luồng công việc trực quan" cho từng công ty
  visual(v) {
    const head = (k, t) => `<div class="vh"><span class="ic">${this.svg(k)}</span>${t}</div>`, f = v.flow, ar = '<i class="ar"></i>';
    // Ứng dụng: thẻ trái liệt kê các app (icon + tên + mô tả), thẻ phải là mô tả + tính năng
    const feat = v.app.apps.find(a => a.items.length);
    const apps = v.app.apps.length ? '<div class="apps"><div class="apc apl">' + v.app.apps.map(a =>
      `<div class="aph">${a.img ? `<img src="${a.img}" alt="${a.name}">` : `<span class="ai">${this.svg(a.ic)}</span>`}<div><b>${a.name}</b><small>${a.sub}</small></div></div>`).join("") + "</div>" +
      (feat ? `<div class="apc apr"><p class="app">${feat.lead || feat.sub}</p><ul>${feat.items.map(i => `<li>${i}</li>`).join("")}</ul></div>` : "") + "</div>" : "";
    const flow = f.list
      ? '<ol class="flow">' + f.list.map(s => `<li><b>${s.t}</b><small>${s.s}</small></li>`).join("") + "</ol>"
      : '<div class="wf">' + this.chain(f.main) + ar + this.step(f.dec, "dec") + ar +
        '<div class="brs"><div class="br"><span class="pill">' + f.sys.pill + "</span>" + ar + this.chain(f.sys.steps) + "</div>" +
        '<div class="br"><span class="pill ok">' + f.usr.pill + "</span>" + ar + this.chain(f.usr.steps, "ok") + "</div></div>" +
        '<div class="mrg"></div>' + ar + this.step(f.end, "fin") + "</div>";
    return head("phone", v.t.app) + `<p class="app">${v.app.intro}</p>` + apps +
      head("flow", v.t.flow) + flow +
      head("tune", v.t.skills) + '<div class="sg">' + v.groups.map(g =>
        `<div class="sk2"><div class="tile"><span class="ib">${g.icons.map(k => this.svg(k)).join("")}</span><small>${g.tag}</small></div>` +
        `<div><h4>${g.title}</h4><ul>${g.items.map(i => `<li>${i}</li>`).join("")}</ul></div></div>`).join("") + "</div>" +
      head("trophy", v.t.ach) + '<div class="ach">' + v.ach.map(a => `<div><b>${a.big}</b><span>${a.text}</span></div>`).join("") + "</div>" +
      (v.chart ? head("chart", v.t.chart || v.chart.title) + this.chart(v.chart) : "");
  },
  chart(c) {
    const stack = c.stack && c.stack.length
      ? '<div class="cht-stack">' + c.stack.map(s => `<span class="cht-seg ${s.cls}" style="width:${s.pct}%" title="${s.label}: ${s.val}"></span>`).join("") + "</div>" +
        '<div class="cht-leg">' + c.stack.map(s => `<span><i class="dot ${s.cls}"></i>${s.label}: <b>${s.val}</b></span>`).join("") + "</div>"
      : "";
    const bars = c.bars && c.bars.length
      ? '<div class="cht-bars">' + c.bars.map(b =>
          `<div class="cht-row"><div class="cht-lbl"><span>${b.label}</span><b>${b.val}</b></div>` +
          `<div class="cht-track"><div class="cht-fill ${b.cls}" style="width:${b.pct}%"></div></div></div>`).join("") + "</div>"
      : "";
    return `<div class="cht">${c.sub ? `<p class="cht-sub">${c.sub}</p>` : ""}${stack}${bars}</div>`;
  },
  setMenu(open) {
    const nav = this.$(".nav"), b = this.$(".burger");
    if (nav) nav.classList.toggle("open", open);
    if (b) b.setAttribute("aria-expanded", open ? "true" : "false");
  },
  highlight(id) {
    document.querySelectorAll(".links a").forEach(a => a.classList.toggle("on", a.dataset.go === id));
    const bar = this.$(".links"), on = this.$(".links a.on");
    if (bar && on && bar.scrollWidth > bar.clientWidth + 1) {
      const r = on.getBoundingClientRect(), b = bar.getBoundingClientRect();
      bar.scrollTo({ left: bar.scrollLeft + r.left - b.left - b.width / 2 + r.width / 2, behavior: "smooth" });
    }
  },
  scrollTo(id) { const el = document.getElementById(id); if (el) el.scrollIntoView({ behavior: "smooth" }); },
  bind(h) {
    document.addEventListener("click", e => {
      const b = e.target.closest("[data-role],[data-lang],[data-go],[data-menu]");
      if (!b) return;
      e.preventDefault();
      const d = b.dataset;
      if (d.role) h.role(d.role); else if (d.lang) h.lang(d.lang); else if (d.menu) h.menu(); else h.go(d.go);
    });
  }
};
