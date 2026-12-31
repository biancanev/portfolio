/* Turns the data in content.js into the page. No need to edit this to add content. */
{
const $ = id => document.getElementById(id);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const S = SITE;

/* ---------- Dates: "YYYY-MM" to a month count, and to text ---------- */
const now = new Date();
const thisMonth = now.getFullYear() * 12 + now.getMonth();
const month = d => d === "present" ? thisMonth : (([y, m]) => y * 12 + m - 1)(d.split("-").map(Number));
const text = d => d === "present" ? "Present"
  : new Date(+d.slice(0, 4), +d.slice(5) - 1).toLocaleDateString("en-US", { month: "short", year: "numeric" });

/* ---------- Photos ---------- */
const slot = (caption, note) => `<div class="slot"><span>${esc(caption)}<small>${esc(note)}</small></span></div>`;
const isVideo = src => /\.(mp4|webm|mov|m4v)$/i.test(src);
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
// loop: true plays silently on repeat like a GIF, unless the visitor prefers reduced motion; otherwise normal player controls
const video = p => `<figure><div class="frame"><video src="${esc(p.src)}"${p.poster ? ` poster="${esc(p.poster)}"` : ""} aria-label="${esc(p.alt || p.caption)}" playsinline preload="metadata" ${p.loop ? "muted loop" : ""} ${p.loop && !calm ? "autoplay" : "controls"}></video></div><figcaption>${esc(p.caption)}</figcaption></figure>`;
const photo = p => p.src && isVideo(p.src) ? video(p) : p.src
  ? `<figure><button class="frame" type="button" data-caption="${esc(p.caption)}" aria-label="Enlarge photo: ${esc(p.alt || p.caption)}"><img src="${esc(p.src)}" alt="${esc(p.alt || p.caption)}" loading="lazy"></button><figcaption>${esc(p.caption)}</figcaption></figure>`
  : S.showEmptyPhotoSlots ? `<figure>${slot(p.caption, "Photo coming soon")}</figure>` : "";
const gallery = list => {
  const html = (list || []).map(photo).join("");
  return html && `<div class="gallery">${html}</div>`;
};
const points = list => `<ul class="points">${list.map(p => `<li>${esc(p)}</li>`).join("")}</ul>`;
const links = list => list?.length
  ? `<p class="links">${list.map(l => `<a href="${esc(l.url)}">${esc(l.label)}</a>`).join("")}</p>` : "";

/* ---------- Hero ---------- */
const profile = [
  S.github && { label: "GitHub", url: S.github },
  S.linkedin && { label: "LinkedIn", url: S.linkedin },
].filter(Boolean);
const resume = `<a href="${esc(S.resume)}" target="_blank" rel="noopener">Resume (PDF)</a>`;
$("home").textContent = $("name").textContent = S.name;
$("intro").textContent = S.intro;
$("actions").innerHTML = resume + profile.map(l => `<a href="${esc(l.url)}">${esc(l.label)}</a>`).join("")
  + `<a href="mailto:${esc(S.email)}">Email</a>`;

/* ---------- Hero board: one part per project and job (first 8), auto-routed to the main chip ---------- */
const drawBoard = () => {
  const parts = [...S.projects.map(p => ({ ...p, job: false })), ...S.experience.map(e => ({ ...e, job: true }))].slice(0, 8);
  const W = 640, H = 600, cx = W / 2, cy = H / 2, half = 82, pw = 184, ph = 82;
  const nLeft = Math.ceil(parts.length / 2);
  const range = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join("");
  let u = 1, j = 0;

  const draw = (p, i) => {
    const left = i < nLeft, n = left ? nLeft : parts.length - nLeft, k = left ? i : i - nLeft;
    const y = H * (k + .5) / n, dir = left ? -1 : 1;
    const x = left ? 6 : W - 6 - pw, edge = left ? x + pw + 8 : x - 8, dy = y - cy;
    const nets = [0, 1, 2, 3].map(t => {
      const o = (t - 1.5) * 12;
      if (Math.abs(dy) < half) { // beside the chip: run straight across
        const ty = Math.max(cy - half + 10 + t * 12, Math.min(cy + half - 46 + t * 12, y + o));
        return `M${cx + dir * (half + 8)} ${ty}H${edge}`;
      }
      const v = Math.sign(dy); // above or below: leave top/bottom pins, one 45-degree corner
      const px = cx + dir * (66 - t * 12), ty = y - v * (18 - t * 12), c = 20;
      return `M${px} ${cy + v * (half + 8)}V${ty - v * c}L${px + dir * c} ${ty}H${edge}`;
    });
    const name = p.short || p.title || p.company;
    const body = p.job
      ? `<rect class="shell" x="${x}" y="${y - ph / 2}" width="${pw}" height="${ph}" rx="4" fill="#f4f7ff" stroke="var(--edge)" stroke-width="2"/><rect x="${x + 8}" y="${y - ph / 2 + 8}" width="${pw - 16}" height="${ph - 16}" rx="2" fill="#d5def0"/>`
      : `<rect class="shell" x="${x}" y="${y - ph / 2}" width="${pw}" height="${ph}" rx="5" fill="var(--body)"/><path d="M${x + 5} ${y - ph / 2 + 3}H${x + pw - 5}" stroke="#8390a8" stroke-width="3"/><circle cx="${x + 15}" cy="${y - ph / 2 + 17}" r="5" fill="#75829a"/>`;
    return `<a class="part" href="#${esc(p.id)}" aria-label="${esc(name)}">
      <g class="net">${nets.map(d => `<path d="${d}"/>`).join("")}<path class="pulse" style="animation-delay:${i * .9}s" d="${nets[1]}"/></g>
      <rect x="${x + 6}" y="${y - ph / 2 + 8}" width="${pw}" height="${ph}" rx="5" fill="var(--shade)" opacity=".55"/>
      ${range(6, t => `<path d="M${x - 8} ${y - 30 + t * 12}H${x + pw + 8}" stroke="var(--pad)" stroke-width="6"/>`)}
      ${body}
      <text x="${x + pw / 2}" y="${y + 9}" text-anchor="middle" font-size="27" font-weight="600" fill="${p.job ? "#0a1f42" : "#f4f7ff"}"${name.length > 13 ? ` textLength="${pw - 24}" lengthAdjust="spacingAndGlyphs"` : ""}>${esc(name)}</text>
      <text x="${x + 2}" y="${y - ph / 2 - 9}" font-size="22" fill="var(--on)">${p.job ? "J" + ++j : "U" + ++u}</text></a>`;
  };

  // small passives fill the gaps between parts
  const passive = (x, y, cap) => `<g><rect x="${x - 26}" y="${y - 12}" width="52" height="24" rx="3" fill="#dfe5ee" stroke="var(--edge)" stroke-width="2"/><rect x="${x - 15}" y="${y - 12}" width="30" height="24" fill="${cap ? "#b98d5a" : "var(--body)"}"/></g>`;
  const gaps = (n, x) => range(Math.max(0, n - 1), i => {
    const y = H * (i + 1) / n;
    return H / n > 170 ? passive(x - 40, y, i % 2) + passive(x + 40, y, true) : "";
  });
  const initials = S.name.split(" ").map(w => w[0]).join("");
  $("board").innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="group" aria-label="Circuit board. Each part links to a project or job.">
    ${gaps(nLeft, 98)}${gaps(parts.length - nLeft, W - 98)}
    ${parts.map(draw).join("")}
    <rect x="${cx - half + 7}" y="${cy - half + 10}" width="${half * 2}" height="${half * 2}" rx="7" fill="var(--shade)" opacity=".55"/>
    ${range(12, i => { const o = -66 + i * 12; return `<path d="M${cx + o} ${cy - half - 12}V${cy + half + 12}M${cx - half - 12} ${cy + o}H${cx + half + 12}" stroke="var(--pad)" stroke-width="6"/>`; })}
    <rect x="${cx - half}" y="${cy - half}" width="${half * 2}" height="${half * 2}" rx="7" fill="var(--body)"/>
    <path d="M${cx - half + 6} ${cy - half + 3}H${cx + half - 6}" stroke="#8390a8" stroke-width="4"/>
    <circle cx="${cx - half + 20}" cy="${cy - half + 22}" r="7" fill="#75829a"/>
    <text x="${cx}" y="${cy + 27}" text-anchor="middle" font-size="78" font-weight="600" fill="#c9d3e6">${esc(initials)}</text></svg>`;
};
drawBoard();

/* ---------- Background copper: loose traces wandering in from the four corners. Hidden by CSS on small screens. ---------- */
const COPPER = { perCorner: 9, seed: 6 }; // more or fewer traces; change the seed for a different random layout
const drawCopper = () => {
  const box = $("copper"), W = box.clientWidth, H = box.clientHeight;
  if (!W) { box.innerHTML = ""; return; }
  const o = box.getBoundingClientRect(), z = $("board").firstElementChild.getScreenCTM().a, p = 12 * z; // p: grid step
  const cols = Math.ceil(W / p), rows = Math.ceil(H / p), used = new Set(), key = (x, y) => x + "," + y;
  let seed = COPPER.seed; // seeded, so the layout stays put between visits
  const rand = (lo, hi) => {
    let t = seed += 0x6D2B79F5;
    t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61);
    return lo + ((t ^ t >>> 14) >>> 0) / 4294967296 * (hi - lo);
  };

  // keep clear of the text and everything on the board
  for (const el of [$("name").parentElement, $("more"), ...document.querySelectorAll("#board rect, #board text, #board path:not(.pulse)")]) {
    const r = el.getBoundingClientRect(), m = 1.5 * p;
    for (let x = Math.ceil((r.left - o.left - m) / p); x * p <= r.right - o.left + m; x++)
      for (let y = Math.ceil((r.top - o.top - m) / p); y * p <= r.bottom - o.top + m; y++) used.add(key(x, y));
  }

  const wires = [], vias = [];
  const route = (x, y, sx, sy, fromTop) => {
    const dirs = [[sx, 0], [sx, sy], [0, sy]]; // across, diagonal, down: always away from the corner
    const free = ([dx, dy]) => !used.has(key(x + dx, y + dy)) && !(dx && dy && used.has(key(x + dx, y)) && used.has(key(x, y + dy)));
    const path = [[x, y]], length = rand(9, Math.max(16, cols * .3));
    let d = fromTop ? 2 : 0, run = rand(2, 7);
    if (used.has(key(x, y))) return;
    while (path.length < length) {
      if (--run < 0) { d = d === 1 ? (rand(0, 1) < .62 ? 0 : 2) : 1; run = d === 1 ? rand(1, 5) : rand(3, 11); }
      if (!free(dirs[d])) { // blocked: bend 45 degrees, or stop
        const turn = (d === 1 ? (rand(0, 1) < .5 ? [0, 2] : [2, 0]) : [1]).find(i => free(dirs[i]));
        if (turn === undefined) break;
        d = turn; run = rand(2, 6);
      }
      x += dirs[d][0]; y += dirs[d][1];
      if (x < 1 || y < 1 || x > cols - 1 || y > rows - 1) break;
      path.push([x, y]);
    }
    const around = ([a, b]) => [-1, 0, 1].flatMap(i => [-1, 0, 1].map(j => key(a + i, b + j)));
    while (path.length && around(path.at(-1)).some(k => used.has(k))) path.pop(); // the via needs room
    if (path.length < 6) return;
    path.forEach(c => used.add(key(...c)));
    around(path.at(-1)).forEach(k => used.add(k));
    const [a, b] = path[0], pts = [[a * p - (fromTop ? 0 : sx * p * 2), b * p - (fromTop ? sy * p * 2 : 0)], ...path.map(c => [c[0] * p, c[1] * p])];
    wires.push("M" + pts.filter((c, i) => !i || i === pts.length - 1 ||
      Math.abs((c[0] - pts[i - 1][0]) * (pts[i + 1][1] - c[1]) - (c[1] - pts[i - 1][1]) * (pts[i + 1][0] - c[0])) > .01).join("L"));
    vias.push(pts.at(-1));
  };
  for (const [cx, cy, sx, sy] of [[0, 0, 1, 1], [cols, 0, -1, 1], [0, rows, 1, -1], [cols, rows, -1, -1]]) {
    // starting points thin out with distance from the corner; the farthest routes first so nearer ones tuck in behind
    const starts = Array.from({ length: COPPER.perCorner }, (_, i) => {
      const fromTop = i % 5 < 3, reach = fromTop ? cols * .2 : rows * .34;
      return [fromTop, 1 + Math.round(reach * rand(0, 1) ** 1.4)];
    }).sort((a, b) => b[1] - a[1]);
    for (const [fromTop, at] of starts) fromTop ? route(cx + sx * at, cy, sx, sy, true) : route(cx, cy + sy * at, sx, sy, false);
  }

  box.innerHTML = `<svg viewBox="0 0 ${W} ${H}"><g class="net" style="--w:${4 * z}">${wires.map(d => `<path d="${d}"/>`).join("")}</g>
    <g stroke-width="${3 * z}">${vias.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="${4.5 * z}"/>`).join("")}</g></svg>`;

  // signals: every other trace carries one, at the board's own speed, in alternating directions
  const net = box.querySelector(".net");
  [...net.children].forEach((path, i) => {
    if (i % 2) return;
    const len = path.getTotalLength(), dash = 26 * z, time = Math.max(3.5, len / (255 * z) / .85), s = path.cloneNode();
    const ends = [dash, -len - 1], back = i / 2 % 2;
    s.setAttribute("class", "pulse far");
    s.style.cssText = `stroke-dasharray:${dash} ${len + dash + 9};--from:${ends[back]};--to:${ends[1 - back]};--t:${time}s;animation-delay:${-(i * 1.7 % time)}s`;
    net.append(s);
  });
};
drawCopper();
// scroll hint: gone once the page moves, back again at the very top
const hint = () => $("more").classList.toggle("gone", scrollY > 8);
addEventListener("scroll", hint, { passive: true });
hint();

const copperSize = new ResizeObserver(drawCopper);
copperSize.observe($("top"));
copperSize.observe($("name").parentElement);
copperSize.observe($("board"));

/* ---------- Projects ---------- */
$("project-list").innerHTML = S.projects.map(p => {
  const g = gallery(p.photos);
  return `<article class="project${g ? "" : " plain"}" id="${esc(p.id)}">${g}<div>
    <h3>${esc(p.title)}</h3>${p.org ? `<p class="org">${esc(p.org)}</p>` : ""}
    ${p.specs?.length ? `<dl class="specs">${p.specs.map(([v, l]) => `<div><dt>${esc(l)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>` : ""}
    ${points(p.points)}${p.tags?.length ? `<p class="tags">${p.tags.map(esc).join(", ")}</p>` : ""}${links(p.links)}</div></article>`;
}).join("");

/* ---------- Experience: timing diagram, then details ---------- */
const drawWave = () => {
  const semester = d => Math.floor(month(d) / 6) * 6; // first month of the semester (clock cycle) a date falls in
  const all = [...S.experience.flatMap(e => [month(e.start), month(e.end)]), ...S.education.flatMap(e => [semester(e.date), semester(e.date) + 5])];
  const from = Math.min(...all) - 1, to = Math.max(...all) + 2, pct = m => (m - from) / (to - from) * 100;
  const row = (name, html, cls = "") => `<div class="sig ${cls}"><span>${esc(name)}</span><div class="track">${html}</div></div>`;
  const level = m => m % 6 < 3 ? 6 : 38; // one clock cycle per semester: rises each January and July
  let clk = `M0 ${level(from)}`, years = "";
  for (let m = from; m < to; m++) {
    const x = pct(m) * 10;
    if (m % 3 === 0) clk += `H${x}V${level(m)}`;
    if (m % 12 === 0) years += `<i class="${pct(m) > 88 ? "end" : ""}" style="left:${pct(m)}%">${m / 12}</i>`;
  }
  const jobs = [...S.experience].reverse().map(e =>
    row(e.id, `<a class="high${e.end === "present" ? " now" : ""}" href="#${esc(e.id)}" style="left:${pct(month(e.start))}%;width:${pct(month(e.end) + 1) - pct(month(e.start))}%" aria-label="${esc(`${e.company}, ${text(e.start)} to ${text(e.end)}`)}"><span style="overflow:hidden;text-overflow:ellipsis">${esc(e.short || e.company)}</span></a>`));
  // a degree is high for exactly one clock cycle: the semester it was awarded in
  // the school name sits beside it, on whichever side has room
  const degrees = S.education.map(e => {
    const l = pct(semester(e.date)), name = e.schoolShort || e.school;
    const term = `(${month(e.date) % 12 < 6 ? "Sp" : "Fa"}${e.date.slice(2, 4)})`; // "2024-05" becomes (Sp24)
    return `<div class="high${l > 50 ? " flip" : ""}" style="left:${l}%;width:${600 / (to - from)}%">${esc(e.short)}<span class="term">&nbsp;${term}</span><b><span class="term-out">${term}</span><span class="wide">${esc(name)}</span><span class="phone">${esc(e.schoolPhone || name)}</span></b></div>`;
  }).join("");
  $("wave").innerHTML = row("semester", `<svg viewBox="0 0 1000 42" preserveAspectRatio="none" aria-hidden="true"><path d="${clk}H1000" fill="none" stroke="var(--quiet)" stroke-width="2" vector-effect="non-scaling-stroke"/></svg>`, "clk")
    + row("degree", degrees) + jobs.join("") + row("", years, "axis");
};
drawWave();

$("job-list").innerHTML = S.experience.map(e => {
  const g = gallery(e.photos), r = e.result;
  return `<article class="job${g ? "" : " plain"}" id="${esc(e.id)}"><div>
    <h3>${esc(e.role)}, ${esc(e.company)}</h3><p class="org">${esc(e.place)}, ${text(e.start)} – ${text(e.end)}</p>
    ${r ? `<p class="result"><s>${esc(r.before)}</s><svg viewBox="0 0 44 20" role="img" aria-label="down to"><path d="M0 10H40M31 2l9 8-9 8" fill="none" stroke="var(--on)" stroke-width="3"/></svg><strong>${esc(r.after)}</strong><span>${esc(r.label)}</span></p>` : ""}
    ${points(e.points)}${links(e.links)}</div>${g}</article>`;
}).join("");

/* ---------- Skills, as a SystemVerilog package ---------- */
const kw = s => `<span class="k">${s}</span>`;
$("code").innerHTML = `${kw("package")} skills_pkg;\n` + Object.entries(S.skills).map(([group, list]) =>
  `\n<span class="row"><span class="c">// ${esc(group)}</span></span><span class="row">${kw("parameter string")} ${esc(group.toUpperCase().replace(/\W+/g, "_"))} [] = '{ ${list.map(s => `<span class="s">"${esc(s)}"</span>`).join(", ")} };</span>`
).join("") + `\n${kw("endpackage")}<span class="cursor" aria-hidden="true"></span>`;

$("school-list").innerHTML = S.education.map(e => `<div class="school"><h3>${esc(e.school)}</h3>
  <p>${esc(e.degree)}<br>${e.expected ? "Expected " : ""}${text(e.date)}</p><p class="gpa">GPA ${esc(e.gpa)}</p>
  ${e.courses?.length ? `<p>Coursework: ${e.courses.map(esc).join(", ")}</p>` : ""}</div>`).join("");

/* ---------- Contact ---------- */
$("contact").innerHTML = `<div><h2>Contact</h2><a class="mail" href="mailto:${esc(S.email)}">${esc(S.email)}</a>
  <p class="links">${profile.map(l => `<a href="${esc(l.url)}">${esc(l.label)}</a>`).join("")}${resume}</p></div>${S.portrait ? photo(S.portrait) : ""}`;

/* ---------- Colour chooser. The saved choice is applied in index.html before first paint ---------- */
const root = document.documentElement;
const showTheme = () => {
  document.querySelector(`.themes input[value="${root.dataset.theme}"]`).checked = true;
  document.querySelector("meta[name=theme-color]").content = getComputedStyle(root).getPropertyValue("--mask").trim();
};
$("themes").addEventListener("change", e => {
  root.dataset.theme = e.target.value;
  try { localStorage.setItem("board-theme", e.target.value); } catch {} // storage can be blocked
  showTheme();
});
showTheme();

/* ---------- Photo viewer, and a clear message when a photo path is wrong ---------- */
const viewer = $("viewer");
document.addEventListener("click", e => {
  const f = e.target.closest("button.frame");
  if (f) {
    const img = f.querySelector("img"), big = viewer.querySelector("img");
    big.src = img.src; big.alt = img.alt;
    viewer.querySelector("p").textContent = f.dataset.caption;
    viewer.showModal();
  } else if (e.target === viewer || e.target.closest("#viewer button")) viewer.close();
});
for (const img of document.querySelectorAll(".frame img, .frame video")) {
  const bad = () => { img.closest("figure").innerHTML = slot(img.matches("video") ? "Video not found or not playable" : "Photo not found", img.getAttribute("src")); };
  if (img.complete && !img.naturalWidth || img.error) bad(); else img.addEventListener("error", bad);
}
}
