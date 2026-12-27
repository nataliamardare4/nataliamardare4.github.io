const $ = (s) => document.querySelector(s);
const store = {
  get(k) { try { return localStorage.getItem(k); } catch (_) { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch (_) {} },
};
const CODES = ["en", "it", "fr", "de", "pt", "ro", "ru"];
let lang = CODES.includes(store.get("nm_lang")) ? store.get("nm_lang") : "en"; // English by default
let filter = "all";
const T = (v) => (v && typeof v === "object" ? v[lang] : v);
const U = (k) => T(DATA.ui[k]);
const out = (href, text) => `<a href="${href}" target="_blank" rel="noopener noreferrer">${text} ↗</a>`;
const fill = (id, list, fn) => (document.getElementById(id).innerHTML = list.map(fn).join(""));
const topic = (t) => (t === "python" ? "Python" : t === "web" ? "Web" : U(t));
const allCerts = DATA.certs.flatMap((g) => g.items);
const techCerts = DATA.certs.filter((g) => ["Data & programming", "AI & security"].includes(g.g.en)).flatMap((g) => g.items);

function renderProjects() {
  fill("projects", DATA.projects.filter((p) => filter === "all" || p.tags.includes(filter)), (p) =>
    `<article class="project">${p.gif ? `<figure><picture><source media="(prefers-reduced-motion: reduce)" srcset="media/${p.gif}.png"><img src="media/${p.gif}.gif" alt="${p.name} demo" width="800" height="450" loading="lazy"></picture><figcaption>${T(p.result)}</figcaption></figure>` : ""}<p class="stack">${p.stack}</p><h3>${p.name}</h3><p>${p.desc[lang]}</p>
     <p class="links">${p.live ? out(p.live, "Live") : ""}${out(p.repo, "Repo")}</p></article>`);
  fill("filters", ["all", "python", "data", "web", "security"], (f) =>
    `<button type="button" data-f="${f}" aria-pressed="${f === filter}">${f === "all" ? U(f) : topic(f)}</button>`);
}

function drawCharts() {
  const tags = ["python", "data", "security", "web"];
  const colors = ["var(--a1)", "var(--a2)", "#ff7ab6", "#f5a524"];
  const total = DATA.projects.length;
  const counts = tags.map((t) => DATA.projects.filter((p) => p.tags.includes(t)).length);
  const rings = counts.map((n, i) => {
    const r = 90 - i * 20, c = 2 * Math.PI * r;
    return `<circle r="${r}" class="track"/><circle r="${r}" class="arc" style="stroke:${colors[i]};--c:${c};--o:${c * (1 - n / total)}" stroke-dasharray="${c}"/>`;
  }).join("");
  $("#v1").innerHTML = `<svg viewBox="-102 -102 204 204" role="img" aria-label="${U("viz_topics")}"><g transform="rotate(-90)">${rings}</g><text y="8">.py</text></svg>`;
  fill("legend", tags, (t, i) => `<li style="--k:${colors[i]}">${topic(t)} <b>${counts[i]}/${total}</b></li>`);
  const years = [...new Set(allCerts.map((c) => c[2]).filter(Boolean))].sort();
  const per = years.map((y) => allCerts.filter((c) => c[2] === y).length);
  fill("v2", years, (y, i) => `<p class="row"><span>${y}</span><i style="--w:${(100 * per[i]) / Math.max(...per)}%"></i><b>${per[i]}</b></p>`);
}

function themeLabel() {
  const dark = document.documentElement.dataset.theme === "dark";
  const b = $("#theme");
  b.textContent = dark ? "☀" : "☾";
  b.title = U("theme");
  b.setAttribute("aria-label", U("theme"));
}

function render() {
  const openGroups = [...document.querySelectorAll("#certs details")].map((d) => d.open);
  document.documentElement.lang = lang;
  $("#lang").value = lang;
  document.querySelectorAll("[data-t]").forEach((e) => (e.textContent = U(e.dataset.t)));
  fill("skills", DATA.skills, (s) => `<article class="skill"><h3>${T(s.t)}</h3><p>${T(s.d)}</p><ul>${s.k.map((k) => `<li>${k}</li>`).join("")}</ul></article>`);
  fill("road", DATA.road, (r) => `<article class="soft road ${r.s}"><span>${U(r.s)}</span><h3>${T(r.t)}</h3><p>${T(r.d)}</p>${r.c ? `<div class="study"><b>${U("done")}</b><b>${r.c[0]}/${r.c[1]}</b><i class="dots" aria-hidden="true">${[...Array(10).keys()].map((k) => `<em class="${k < Math.round((10 * r.c[0]) / r.c[1]) ? "on" : ""}"></em>`).join("")}</i></div>` : ""}</article>`);
  fill("soft", DATA.soft, (s) => `<article class="soft"><h3>${T(s.t)}</h3><p>${T(s.d)}</p></article>`);
  fill("langs", DATA.langs, (l) => `<li><b>${T(l.n)}</b><span>${T(l.l)}</span><i class="dots" aria-hidden="true">${[1, 2, 3, 4, 5].map((n) => `<em class="${n <= l.v ? "on" : ""}"></em>`).join("")}</i></li>`);
  fill("exp", DATA.exp, (x) => `<li><time>${x.y}</time><div><b>${T(x.t)}</b><span>${x.o}</span></div></li>`);
  fill("certs", DATA.certs, (g, i) => `<details ${openGroups[i] ? "open" : ""}><summary>${T(g.g)} <small>${g.items.length}</small></summary>
    <ol>${g.items.map(([t, o, y, u]) => `<li><time>${y || ""}</time><div><b>${t}</b><span>${o}${u ? " · " + out(u, U("view")) : ""}</span></div></li>`).join("")}</ol></details>`);
  fill("metrics", [["12+", "m_years"], [496, "m_hours"], [DATA.langs.length, "m_lang"], [techCerts.length, "m_cert"]],
    ([n, k]) => `<div><strong>${n}</strong><span>${U(k)}</span></div>`);
  renderProjects();
  drawCharts();
  themeLabel();
}

$("#lang").addEventListener("change", (e) => { lang = e.target.value; store.set("nm_lang", lang); render(); });
$("#theme").addEventListener("click", () => {
  const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = next;
  store.set("nm_theme", next);
  themeLabel();
});
$("#share").addEventListener("click", async (e) => {
  const url = "https://nataliamardare4.github.io/";
  try {
    if (navigator.share) return await navigator.share({ title: document.title, url });
    await navigator.clipboard.writeText(url);
    e.target.textContent = U("copied");
  } catch (_) {}
});
document.addEventListener("click", (e) => {
  const f = e.target.closest("[data-f]");
  if (f) { filter = f.dataset.f; renderProjects(); }
  if (e.target.closest('a[href="#s-exp"]')) $("#s-exp details").open = true;
});
render();
