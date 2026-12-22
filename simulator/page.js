// SPDX-License-Identifier: CC0-1.0
//
// The page: controls, the route map, the step list and the charts.
// tools/build_simulator.py joins it to the engine in charter-simulator.html.

import { NUMBERS } from "./numbers.js";
import { ASSUMPTIONS, DRAFTS, LANES, MONTH, YEAR, laneOf, pct } from "./engine.js";
import { PURPOSES, SCENARIOS, defaults, play } from "./scenarios.js";
import { history, movementSeats, panelOdds, reviewOdds } from "./experiments.js";
import { RESULTS } from "./results.js";

const $ = (id) => document.getElementById(id);
const el = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; };
const sv = (tag, attrs = {}, text) => { const e = document.createElementNS("http://www.w3.org/2000/svg", tag); for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v); if (text !== undefined) e.textContent = text; return e; };
const MARK = { good: "✓", bad: "✕", warn: "!", step: "", start: "", end: "" };
const COLOR = { 3: "var(--brown)", 4: "var(--blue)", Now: "var(--route)" }, NOW = Math.max(...Object.keys(DRAFTS).map(Number)), ALL = Object.keys(DRAFTS).map(Number);
const REPO = "https://github.com/KaraZajac/TERRAN/blob/main/";
const FILES = ["1-the-culture-of-enough", "2-working-together", "3-how-terrans-decide", "4-votes-draws-and-offices", "5-the-stewards", "6-emergencies", "7-accountability", "8-the-long-view", "9-becoming-the-commonwealth"];
const clauseLink = (clause) => (/^\d/.test(clause) ? `${REPO}articles/${FILES[parseInt(clause, 10) - 1]}.md` : `${REPO}CHARTER.md`);
const when = (day) => (day < 1 ? "Day 1" : day < YEAR ? `Day ${Math.round(day) + 1}` : `Year ${Math.floor(day / YEAR) + 1}, month ${Math.min(12, Math.floor((day % YEAR) / MONTH) + 1)}`);

let state = { scenario: "petition", draft: NOW, seed: 4, settings: {} };
let run = null, showAll = false;

function boot(saved) {
  if (saved && SCENARIOS.some((s) => s.id === saved.scenario)) state = { ...state, ...saved };
  for (const d of ALL) {
    const input = el("input", { type: "radio", name: "draft", id: `draft-${d}`, value: d, checked: d === state.draft, ariaLabel: DRAFTS[d].name });
    input.addEventListener("change", () => { state.draft = d; simulate(); });
    $("draft").append(el("label", {}, input, el("span", {}, DRAFTS[d].name.replace(" draft", ""), el("i", { textContent: " draft" }))));
  }
  for (const group of [...new Set(SCENARIOS.map((s) => s.group))]) {
    $("scenario").append(el("optgroup", { label: group }, ...SCENARIOS.filter((s) => s.group === group).map((s) => el("option", { value: s.id, textContent: s.title }))));
  }
  $("scenario").value = state.scenario;
  $("scenario").addEventListener("change", () => { state.scenario = $("scenario").value; showAll = false; controls(); simulate(); });
  $("again").addEventListener("click", () => { state.seed = 1 + Math.floor(Math.random() * 1e6); simulate(); });
  $("more").addEventListener("click", () => { showAll = !showAll; steps(); });
  $("histories").addEventListener("click", twenty);
  controls();
  simulate();
  tables();
  charts();
  window.claude?.hot?.snapshot?.(() => state);
}

function controls() {
  const s = SCENARIOS.find((x) => x.id === state.scenario), set = (state.settings[s.id] ??= defaults(s));
  $("blurb").textContent = s.blurb;
  $("params").replaceChildren(...s.params.flatMap((p) => {
    const id = `p-${p.id}`, label = el("label", { className: "f", htmlFor: id, textContent: `${p.label} ` });
    if (p.kind === "pick") {
      const field = el("select", { id }, ...p.options.map(([value, text]) => el("option", { value, textContent: text })));
      field.value = set[p.id];
      field.addEventListener("change", () => { set[p.id] = field.value; simulate(); });
      return [label, field];
    }
    const text = (v) => (p.kind === "share" ? pct(v) : v === 0 && /every$/.test(p.label) ? "never" : `${v} ${p.unit}`.trim());
    const out = el("output", { textContent: text(set[p.id]) }), field = el("input", { id, type: "range", min: p.min, max: p.max, step: p.step, value: set[p.id] });
    label.append(out);
    field.addEventListener("input", () => { set[p.id] = Number(field.value); out.textContent = text(set[p.id]); simulate(); });
    return [label, field];
  }));
}

function simulate() {
  run = play(NUMBERS, state.scenario, state.settings[state.scenario], { draft: state.draft, seed: state.seed });
  $("headline").textContent = run.headline;
  $("checks").replaceChildren(...run.checks.map((c) => el("li", {}, el("span", { className: `m ${c.ok ? "good" : c.soft ? "warn" : "bad"}`, textContent: c.ok ? "✓" : c.soft ? "!" : "✕" }), el("span", {}, `${c.ok ? "Holds" : c.soft ? "Not this time" : "Fails"}: ${c.text} `, el("a", { href: clauseLink(c.clause), textContent: c.clause })))));
  steps();
  route();
}

function steps() {
  const log = run.world.log, few = 12, many = log.length > few;
  $("log").replaceChildren(...(many && !showAll ? log.slice(0, few) : log.slice(0, 400)).map((e, i) => {
    const li = el("li", { tabIndex: 0 }, el("time", { textContent: when(e.day) }), el("span", { className: `m ${e.tone in MARK && MARK[e.tone] ? e.tone : "step"}`, textContent: MARK[e.tone] || "" }), el("span", {}, `${e.who} ${e.what} `, e.clause === "idea" ? "" : el("a", { href: clauseLink(e.clause), textContent: e.clause })));
    const light = (on) => () => $("route").querySelector(`[data-i="${i}"]`)?.setAttribute("r", on ? 12 : 8);
    li.addEventListener("pointerenter", light(true)); li.addEventListener("pointerleave", light(false)); li.addEventListener("focus", light(true)); li.addEventListener("blur", light(false));
    return li;
  }));
  $("more").hidden = !many;
  $("more").textContent = showAll ? "Show fewer steps" : `Show ${log.length > 400 ? "400" : "all"} of ${log.length} steps`;
}

// ---- the route map ------------------------------------------------------------------

function route() {
  const svg = $("route"), W = svg.clientWidth || 700, { log, spans } = run.world, narrow = W < 560;
  const used = [...new Set(log.map((e) => laneOf(e.who)))].sort((a, b) => a - b), rows = used.map((i) => LANES[i]);
  if (spans.length) rows.push("In effect");
  const row = narrow ? 48 : 40, left = narrow ? 10 : 176, right = 18, top = narrow ? 24 : 14, H = top + rows.length * row + 34;
  const end = Math.max(60, ...log.map((e) => e.day), ...spans.map((s) => Math.min(s.to, 40 * YEAR))), x = (d) => left + (d / end) * (W - left - right), y = (r) => top + r * row + row / 2;
  svg.setAttribute("viewBox", `0 0 ${W} ${H}`); svg.style.height = `${H}px`; svg.replaceChildren();
  rows.forEach((name, r) => {
    svg.append(sv("line", { x1: left, x2: W - right, y1: y(r), y2: y(r), stroke: "var(--rule)" }));
    svg.append(narrow ? sv("text", { x: left, y: y(r) - 14, class: "ink" }, name) : sv("text", { x: left - 14, y: y(r) + 5, "text-anchor": "end", class: "ink" }, name));
  });
  const unit = end > 2.2 * YEAR ? YEAR * Math.max(1, Math.ceil(end / YEAR / (narrow ? 5 : 10))) : end > 0.6 * YEAR ? YEAR / 4 : 30;
  for (let t = 0; t <= end + 1; t += unit) {
    if (x(t) > W - right + 1) break;
    svg.append(sv("line", { x1: x(t), x2: x(t), y1: top, y2: H - 30, stroke: "var(--rule)" }));
    svg.append(sv("text", { x: x(t), y: H - 10, "text-anchor": t === 0 ? "start" : "middle" }, unit >= YEAR ? `${Math.round(t / YEAR)} y` : unit > 31 ? `${Math.round(t / MONTH)} mo` : `day ${Math.round(t)}`));
  }
  const inForce = rows.length - 1;
  for (const s of spans.slice(0, 500)) {
    const a = x(s.from), w = Math.max(2, x(Math.min(s.to, end)) - a - 2), fill = { good: "var(--blue)", warn: "var(--brown)", bad: "var(--ink)" }[s.tone];
    const bar = sv("rect", { x: a, y: y(inForce) - 10, width: w, height: 20, rx: w > 8 ? 4 : 1, fill });
    hover(bar, () => [s.what, `${when(s.from)} to ${when(s.to)}`]);
    svg.append(bar);
    if (s.what.length * 7.6 + 14 < w) svg.append(sv("text", { x: a + 8, y: y(inForce) + 5, style: `fill:${s.tone === "bad" ? "var(--land)" : "var(--on)"};font-weight:600;pointer-events:none` }, s.what));
  }
  const stops = log.slice(0, 3000).map((e, i) => ({ e, i, x: x(e.day), y: y(used.indexOf(laneOf(e.who))) }));
  if (stops.length <= 60 && stops.length > 1) {
    const d = stops.map((p, i) => (i ? `H${p.x}V${p.y}` : `M${p.x} ${p.y}`)).join(""), path = sv("path", { id: "path", d, fill: "none", stroke: "var(--route)", "stroke-width": 4, "stroke-linejoin": "round", "stroke-linecap": "round" });
    svg.append(path);
    const length = path.getTotalLength();
    path.style.strokeDasharray = length; path.style.strokeDashoffset = length;
    requestAnimationFrame(() => requestAnimationFrame(() => { path.style.strokeDashoffset = 0; }));
  }
  const small = stops.length > 60;
  for (const p of stops) {
    const mark = MARK[p.e.tone], fill = { good: "var(--blue)", bad: "var(--ink)", warn: "var(--brown)" }[p.e.tone];
    svg.append(sv("circle", { "data-i": p.i, cx: p.x, cy: p.y, r: small ? 3 : 8, fill: fill || "var(--land)", stroke: fill ? "var(--land)" : "var(--route)", "stroke-width": small ? 1 : fill ? 2 : 4 }));
    if (mark && !small) svg.append(sv("text", { x: p.x, y: p.y + 4.5, "text-anchor": "middle", style: `fill:${p.e.tone === "bad" ? "var(--land)" : "var(--on)"};font-size:12px;font-weight:800;pointer-events:none` }, mark));
  }
  svg.onpointermove = (ev) => {
    if (ev.target.tagName === "rect") return;
    const box = svg.getBoundingClientRect(), px = ((ev.clientX - box.left) * W) / box.width, py = ((ev.clientY - box.top) * H) / box.height;
    let best = null, far = 26;
    for (const p of stops) { const d = Math.hypot(p.x - px, p.y - py); if (d < far) { far = d; best = p; } }
    $("log").querySelectorAll(".on").forEach((n) => n.classList.remove("on"));
    if (!best) return tip(null);
    $("log").children[best.i]?.classList.add("on");
    tip(ev, when(best.e.day), `${best.e.who} ${best.e.what}${best.e.clause === "idea" ? "" : ` (${best.e.clause})`}`);
  };
  svg.onpointerleave = () => tip(null);
}

function tip(ev, strong, text) {
  const t = $("tip");
  if (!ev) { t.style.opacity = 0; return; }
  t.replaceChildren(el("b", { textContent: strong }), text);
  const w = t.offsetWidth, h = t.offsetHeight;
  t.style.left = `${Math.min(innerWidth - w - 8, Math.max(8, ev.clientX + 14))}px`;
  t.style.top = `${ev.clientY + 18 + h > innerHeight ? ev.clientY - h - 12 : ev.clientY + 18}px`;
  t.style.opacity = 1;
}
function hover(node, text) { node.addEventListener("pointermove", (ev) => tip(ev, ...text())); node.addEventListener("pointerleave", () => tip(null)); }

// ---- tables ---------------------------------------------------------------------------

function tables() {
  const labels = (t) => [...t.tHead.rows[0].cells].map((c) => c.textContent);
  const fill = (id, rows) => { const t = $(id), l = labels(t); t.tBodies[0].replaceChildren(...rows.map((cells) => el("tr", {}, ...cells.map((c, i) => { const td = el("td", { className: i ? "v" : "" }, ...[c].flat()); td.dataset.l = l[i]; return td; })))); };
  const cell = (r) => (r.passes ? [el("b", { textContent: "Passes" }), ` in ${(r.median / YEAR).toFixed(1)} years`] : el("span", { className: "never", textContent: "Never passes" }));
  fill("captured", RESULTS[`captured${NOW}`].map((r, i) => [r.move ? `${r.name} ${r.move}` : "No one", ...[3, 5, 6, 7].map((d) => cell(RESULTS[`captured${d}`][i]))]));
  const word = (k) => ["none", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen"][k], fatal = (d) => word(RESULTS[`captured${d}`].filter((r) => !r.passes).length);
  $("capturedtext").textContent = `Each row gives one body to people who hate a petition that 65% of terrans support, and lets them make their best legal move. Of these ${word(RESULTS[`captured${NOW}`].length - 1)} moves, ${fatal(3)} killed the petition for good under the third draft, ${fatal(5)} under the fifth, ${fatal(6)} under the sixth, and ${fatal(7)} under the seventh. Now a petition goes on as it was signed unless its sponsors accept the assembly's draft (3.10), judges drawn by lot can overturn the Court (7.12), and a panel decides if an assembly won't approve the rules a law needs (5.3).`;
  const rate = (v) => { const bar = el("span", { className: "meter" }); bar.style.width = `${100 * v}%`; return [el("b", { textContent: pct(v) }), bar]; };
  fill("purposes", Object.entries(PURPOSES).filter(([id]) => ALL.some((d) => RESULTS[`history${d}`].failed[id])).map(([id, p]) => [[`${p.text} `, el("a", { href: clauseLink(p.clause), textContent: p.clause })], ...ALL.map((d) => rate(RESULTS[`history${d}`].failed[id]))]));
  $("assume").replaceChildren(...ASSUMPTIONS.map(([c, t]) => el("li", {}, `${t} `, el("a", { href: /^Sched/.test(c) ? `${REPO}schedules/3-regions.md` : clauseLink(c.split(",")[0]), textContent: c }))));
}

async function twenty() {
  const button = $("histories"), draft = state.draft, seed = Math.floor(Math.random() * 1e6), broken = new Map();
  button.disabled = true;
  let acts = 0;
  for (let i = 0; i < 20; i++) {
    const w = history(NUMBERS, { draft, seed: seed + i });
    acts += w.acts.length;
    for (const id of new Set(w.breaches.map((b) => b.rule))) broken.set(id, (broken.get(id) || 0) + 1);
    $("histout").textContent = `Playing history ${i + 1} of 20 under the ${DRAFTS[draft].name.toLowerCase()}…`;
    await new Promise((r) => setTimeout(r));
  }
  const worst = [...broken].sort((a, b) => b[1] - a[1]);
  $("histout").textContent = `Twenty new histories of the ${DRAFTS[draft].name.toLowerCase()}, with ${acts.toLocaleString("en-US")} proposals. ${worst.length ? `${worst.length} purposes were defeated, most often this one, in ${worst[0][1]} of 20: “${PURPOSES[worst[0][0]].text}”` : "No purpose was defeated."}`;
  button.disabled = false;
}

// ---- charts ------------------------------------------------------------------------------

/** Lines over one x-axis, with a crosshair that reads every series, and a table of the same numbers. */
function chart(n, { series, xs, xLabel, refs = [], stepRows = 1 }) {
  const svg = $(`c${n}`), W = svg.clientWidth || 520, H = 280, L = 46, R = 14, T = 16, B = 44;
  const lo = xs[0], hi = xs.at(-1), x = (v) => L + ((v - lo) / (hi - lo)) * (W - L - R), y = (v) => T + (1 - v) * (H - T - B);
  svg.setAttribute("viewBox", `0 0 ${W} ${H}`); svg.replaceChildren();
  for (const v of [0, 0.25, 0.5, 0.75, 1]) svg.append(sv("line", { x1: L, x2: W - R, y1: y(v), y2: y(v), stroke: "var(--rule)" }), sv("text", { x: L - 8, y: y(v) + 5, "text-anchor": "end" }, pct(v)));
  const gap = hi - lo > 0.35 ? 0.1 : 0.05;
  for (let v = Math.ceil(lo / gap - 1e-9) * gap; v <= hi + 1e-9; v += gap) svg.append(sv("text", { x: x(v), y: H - 24, "text-anchor": v > hi - 1e-9 ? "end" : v < lo + 1e-9 ? "start" : "middle" }, pct(v)));
  svg.append(sv("text", { x: (L + W - R) / 2, y: H - 5, "text-anchor": "middle" }, xLabel));
  refs.forEach((r, i) => svg.append(sv("line", { x1: x(r.at), x2: x(r.at), y1: T, y2: y(0), stroke: "var(--soft)", "stroke-width": 1.5, "stroke-dasharray": "6 4" }), sv("text", { x: x(r.at) + (r.flip ? -6 : 6), y: r.low ? y(0) - 8 : T + 12, "text-anchor": r.flip ? "end" : "start", class: "ink" }, r.name)));
  for (const s of series) svg.append(sv("path", { d: s.values.map((v, i) => `${i ? "L" : "M"}${x(xs[i]).toFixed(1)} ${y(v).toFixed(1)}`).join(""), fill: "none", stroke: s.color, "stroke-width": 3, "stroke-linejoin": "round", "stroke-linecap": "round" }));
  const cross = sv("line", { y1: T, y2: y(0), stroke: "var(--ink)", opacity: 0 }), dots = series.map((s) => sv("circle", { r: 5, fill: s.color, stroke: "var(--land)", "stroke-width": 2, opacity: 0 }));
  svg.append(cross, ...dots);
  svg.onpointermove = (ev) => {
    const box = svg.getBoundingClientRect(), v = lo + ((((ev.clientX - box.left) * W) / box.width - L) / (W - L - R)) * (hi - lo);
    let i = 0;
    xs.forEach((q, k) => { if (Math.abs(q - v) < Math.abs(xs[i] - v)) i = k; });
    cross.setAttribute("x1", x(xs[i])); cross.setAttribute("x2", x(xs[i])); cross.setAttribute("opacity", 0.5);
    series.forEach((s, k) => { dots[k].setAttribute("cx", x(xs[i])); dots[k].setAttribute("cy", y(s.values[i])); dots[k].setAttribute("opacity", 1); });
    tip(ev, series.map((s) => `${pct(s.values[i], s.values[i] < 0.1 ? 1 : 0)}${series.length > 1 ? ` ${s.name}` : ""}`).join("\n"), `${xLabel}: ${pct(xs[i], xs.some((q) => Math.abs(q * 100 - Math.round(q * 100)) > 0.01) ? 1 : 0)}`);
    $("tip").firstChild.style.whiteSpace = "pre-line";
  };
  svg.onpointerleave = () => { tip(null); cross.setAttribute("opacity", 0); dots.forEach((d) => d.setAttribute("opacity", 0)); };
  $(`k${n}`).replaceChildren(...(series.length > 1 ? series.map((s) => { const key = el("i"); key.style.background = s.color; return el("span", {}, key, s.name); }) : []));
  $(`t${n}`).replaceChildren(el("table", {}, el("thead", {}, el("tr", {}, el("th", { textContent: xLabel }), ...series.map((s) => el("th", { textContent: s.name })))), el("tbody", {}, ...xs.map((v, i) => [v, i]).filter(([, i]) => i % stepRows === 0).map(([v, i]) => el("tr", {}, el("td", { textContent: pct(v, 0) }), ...series.map((s) => el("td", { textContent: pct(s.values[i], 1) })))))));
}

function charts() {
  const need = NUMBERS["panel-majority"];
  $("c1need").value = 100 * need;
  const one = () => {
    const share = Number($("c1need").value) / 100, rows = panelOdds({ share });
    $("c1out").textContent = share === 0.5 ? "a bare majority" : `${pct(share)}${Math.abs(share - need) < 1e-9 ? ", as in 3.4" : ""}`;
    chart(1, { xs: rows.map((r) => r.support), xLabel: "Terrans who support the act", stepRows: 4, refs: [{ at: 0.5, name: "half of terrans", flip: true }], series: [{ name: "at least one of two panels", color: "var(--route)", values: rows.map((r) => r.twice) }, { name: "the first panel", color: "var(--blue)", values: rows.map((r) => r.once) }] });
  };
  const two = () => {
    const movement = Number($("c2size").value) / 100, rows = movementSeats({ movement });
    $("c2out").textContent = pct(movement, 1);
    chart(2, { xs: rows.map((r) => r.others), xLabel: "Others who serve when drawn", stepRows: 5, refs: [{ at: 0.03, name: "volunteers" }, { at: 0.35, name: "a duty (4.3)" }], series: [{ name: "The movement's share of a panel", color: "var(--route)", values: rows.map((r) => r.seats) }] });
  };
  const three = () => chart(3, { xs: RESULTS.clingNow.map((r) => r.support), xLabel: "Terrans who go along with it", stepRows: 2, refs: [{ at: 2 / 3, name: "two-thirds", flip: true, low: true }], series: [3, 4, "Now"].map((d) => ({ name: d === "Now" ? "Fifth draft on" : DRAFTS[d].name, color: COLOR[d], values: RESULTS[`cling${d}`].map((r) => r.all) })) });
  const four = () => chart(4, { xs: RESULTS.courtNow.map((r) => r.grip), xLabel: "Judges' assemblies the faction captures", refs: [], series: [{ name: "five seats every four years", color: "var(--brown)", values: RESULTS.court3.map((r) => r.captured) }, { name: "one or two seats a year (7.2)", color: "var(--route)", values: RESULTS.courtNow.map((r) => r.captured) }] });
  const five = () => {
    const votes = Number($("c5need").value), judges = NUMBERS["review-judges"], xs = Array.from({ length: 31 }, (_, i) => i / 50), rows = xs.map((movement) => reviewOdds(NUMBERS, { movement, share: votes / judges }));
    $("c5out").textContent = `${votes} of ${judges}${votes === Math.ceil((2 * judges) / 3) ? ", as in 7.12" : ""}`;
    chart(5, { xs, xLabel: "Community judges who belong to the movement", stepRows: 5, series: [{ name: "a bad act gets past an honest Court", color: "var(--route)", values: rows.map((r) => r.honest) }, { name: "a captured Court keeps its ruling", color: "var(--blue)", values: rows.map((r) => 1 - r.captured) }] });
  };
  $("c1need").addEventListener("input", one); $("c2size").addEventListener("input", two); $("c5need").addEventListener("input", five);
  const draw = () => { one(); two(); three(); four(); five(); route(); };
  draw();
  let width = innerWidth;
  const resized = new ResizeObserver(() => { if (innerWidth !== width) { width = innerWidth; draw(); } });
  resized.observe(document.body);
}

if (window.claude?.hot?.ready) window.claude.hot.ready(boot); else boot(window.claude?.hot?.data);
