"use strict";
{
  const D = window.CLASSROOM;
  document.querySelectorAll("[data-js]").forEach((el) => (el.hidden = false));

  const LEVELS = ["1–2", "3–4", "5–6", "7–9", "10–12", "13+"];
  const NAME = { "1–2": "Grades 1–2", "3–4": "Grades 3–4", "5–6": "Grades 5–6", "7–9": "Grades 7–9", "10–12": "Grades 10–12", "13+": "College+" };
  const chip = (label) => `<i class="lv l${LEVELS.indexOf(label) + 1}">${NAME[label]}</i>`;
  const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const DS = ["synthetic", "scienceqa", "eli5", "natural"];
  const fmt = (v, d = 1) => v.toFixed(d);

  // One question, two answers
  const ex = { q: 0, level: 0 };
  function verdict(label, target) {
    const hit = label === target;
    return `<span class="mk">${hit ? "✓" : "✕"}</span>Reads at ${chip(label)}`;
  }
  function renderExample() {
    if (!D) return;
    const item = D.examples[ex.q];
    const row = item.levels[ex.level];
    const target = LEVELS[ex.level];
    const grades = ex.level === 5 ? "college / adult" : `grades ${target}`;
    document.getElementById("ex-q").innerHTML = `<small>${esc(item.field)}</small>${esc(item.q)}`;
    document.getElementById("p-who").textContent = `prompted for ${grades}`;
    document.getElementById("o-who").textContent = ex.level === 5 ? "adult model" : `grades ${target} model`;
    for (const [key, id] of [["prompted", "p"], ["ours", "o"]]) {
      const a = row[key];
      const v = document.getElementById(`${id}-verdict`);
      v.className = `verdict ${a.label === target ? "hit" : "miss"}`;
      v.innerHTML = verdict(a.label, target);
      document.getElementById(`${id}-text`).textContent = a.text;
    }
  }
  const qButtons = document.querySelectorAll("[data-q]");
  qButtons.forEach((btn) =>
    btn.addEventListener("click", () => {
      ex.q = Number(btn.dataset.q);
      qButtons.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      renderExample();
    }),
  );
  const lvButtons = document.querySelectorAll("[data-level]");
  lvButtons.forEach((btn) =>
    btn.addEventListener("click", () => {
      ex.level = Number(btn.dataset.level);
      lvButtons.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      renderExample();
    }),
  );

  // Benchmark helpers (Supplementary Table 3)
  const value = (model, metric, ds, i) =>
    ds === "average"
      ? DS.reduce((s, d) => s + model.datasets[d][metric][i], 0) / DS.length
      : model.datasets[ds][metric][i];
  const ours = D && D.benchmark.find((m) => m.name === "Classroom AI");
  const prompted = D ? D.benchmark.filter((m) => m.name !== "Classroom AI") : [];
  const mini = prompted.find((m) => m.name === "GPT-4o mini");

  // Grades 1–2 bars
  if (D) {
    const rows = D.benchmark
      .map((m) => ({ name: m.name, v: value(m, "target", "average", 0) }))
      .sort((a, b) => (a.name === "Classroom AI" ? -1 : b.name === "Classroom AI" ? 1 : b.v - a.v));
    document.getElementById("l1-bars").innerHTML = rows
      .map((r) => {
        const cls = r.name === "Classroom AI" ? "ours" : r.name === "GPT-4o mini" ? "prompt" : "other";
        const dim = cls === "other" ? " dim" : "";
        const label = esc(r.name);
        return `<div class="bar-row${dim}" role="listitem"><span>${label}</span><span class="bar-track"><span class="bar ${cls}" style="width:${fmt(r.v, 2)}%"></span></span><b>${fmt(r.v)}%</b></div>`;
      })
      .join("");
  }

  // Alignment explorer
  const st = { metric: "target", ds: "average" };
  const DS_NAME = { average: "average of four datasets", synthetic: "questions written by GPT-4o", scienceqa: "ScienceQA (open-ended)", eli5: "ELI5_Category", natural: "Natural Questions" };
  function renderResults() {
    if (!D) return;
    const isAri = st.metric === "ari";
    // ARI levels 1–6 sit at the centres of six grade columns
    const pos = (v) => (isAri ? ((v - 0.5) / 6) * 100 : v);
    const rows = [];
    const table = [];
    D.levels.forEach(([name, range], i) => {
      const o = value(ours, st.metric, st.ds, i);
      const p = value(mini, st.metric, st.ds, i);
      const all = prompted.map((m) => ({ name: m.name, v: value(m, st.metric, st.ds, i) }));
      const lo = Math.min(...all.map((a) => a.v));
      const hi = Math.max(...all.map((a) => a.v));
      const tgt = isAri ? `<span class="dp-cell" style="left:${(i / 6) * 100}%;width:16.6667%"></span>` : "";
      const unit = isAri ? "" : "%";
      rows.push(
        `<div class="dp-row" role="listitem" aria-label="${name}, grades ${range}: Classroom AI ${fmt(o)}${unit}, prompted GPT-4o mini ${fmt(p)}${unit}, prompted LLMs ${fmt(lo)}–${fmt(hi)}${unit}">` +
          `<span class="dp-name">${name}<small>${range === "13+" ? "13+" : "grades " + range}</small></span>` +
          `<span class="dp-track${isAri ? " ari" : ""}" aria-hidden="true">${tgt}` +
          `<span class="dp-range" style="left:${pos(lo)}%;width:${Math.max(pos(hi) - pos(lo), 0.8)}%"></span>` +
          `<span class="dot prompt" style="left:${pos(p)}%" title="GPT-4o mini, prompted: ${fmt(p, 2)}${unit}"></span>` +
          `<span class="dot ours" style="left:${pos(o)}%" title="Classroom AI: ${fmt(o, 2)}${unit}"></span></span></div>`,
      );
      if (isAri) {
        table.push(`<tr><th scope="row">${name} (${range})</th><td class="hi">${fmt(o, 2)}</td><td>${fmt(p, 2)}</td><td>${fmt(lo, 2)}–${fmt(hi, 2)}</td><td style="text-align:left">requested ${i + 1}</td></tr>`);
      } else {
        const best = all.reduce((a, b) => (b.v > a.v ? b : a));
        table.push(`<tr><th scope="row">${name} (${range})</th><td class="hi">${fmt(o, 2)}</td><td>${fmt(p, 2)}</td><td>${fmt(best.v, 2)}</td><td style="text-align:left">${esc(best.name)}</td></tr>`);
      }
    });
    document.getElementById("dp").innerHTML = rows.join("");
    document.getElementById("dp-table").innerHTML = table.join("");
    const head = document.querySelector("#dp-table").previousElementSibling.rows[0].cells;
    head[3].textContent = isAri ? "9 prompted, range" : "Best prompted";
    head[4].textContent = isAri ? "" : "Model";
    document.getElementById("ticks").innerHTML = isAri
      ? LEVELS.map((t, k) => `<i class="mid" style="left:${pos(k + 1)}%">${k === 5 ? "13+" : t}</i>`).join("")
      : [0, 25, 50, 75, 100].map((t) => `<i style="left:${t}%">${t}${t === 100 ? "%" : ""}</i>`).join("");
    document.getElementById("tgt-key").hidden = !isAri;
    document.getElementById("res-sub").textContent = isAri
      ? `ARI (held out from labeling): the grade level ARI gives the answers, against the requested grade (shaded), ${DS_NAME[st.ds]}`
      : `Target %: share of answers labeled at the requested grade, ${DS_NAME[st.ds]}`;
  }
  const mTabs = document.querySelectorAll("[data-metric]");
  mTabs.forEach((tab) =>
    tab.addEventListener("click", () => {
      st.metric = tab.dataset.metric;
      mTabs.forEach((t) => t.setAttribute("aria-selected", String(t === tab)));
      renderResults();
    }),
  );
  const dsButtons = document.querySelectorAll("[data-ds]");
  dsButtons.forEach((btn) =>
    btn.addEventListener("click", () => {
      st.ds = btn.dataset.ds;
      dsButtons.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      renderResults();
    }),
  );

  // Logit lens (Figure 4)
  const KEYS = { low: ["atmosphere", "air"], adult: ["wavelengths", "wavelength", "dispersed", "scattered"] };
  const NOTES = {
    low:
      '<p class="tok"><code>atmosphere</code><span class="arr">→</span><code class="hl">air</code></p>' +
      "<p>From layer 21 to 29, the position after <b>Earth’s</b> predicts <b>atmosphere</b>. At the last layer it switches to <b>air</b>, the word the model writes. The grades 1–2 model swaps the technical word for an everyday one and states the idea directly.</p>",
    adult:
      '<p class="tok"><code class="hl">wavelengths</code><code class="hl">dispersed</code><code class="hl">scattered</code></p>' +
      "<p>The adult model predicts <b>wavelengths</b> from layer 19, and <b>dispersed</b> or <b>scattered</b> from layer 21 on. It keeps the technical terms to the end and explains the mechanism: scattering, shorter wavelengths.</p>",
  };
  const lensSt = { model: "low", all: false };
  const ramp = [[244, 242, 236], [191, 227, 214], [95, 181, 155], [31, 138, 111], [14, 90, 71]];
  function shade(p) {
    const x = Math.min(Math.max(p, 0), 1) * (ramp.length - 1);
    const k = Math.min(Math.floor(x), ramp.length - 2);
    const t = x - k;
    const c = ramp[k].map((v, n) => Math.round(v + (ramp[k + 1][n] - v) * t));
    return `background:rgb(${c.join(",")});color:${p > 0.45 ? "#fff" : "var(--ink)"}`;
  }
  function renderLens() {
    if (!D || !D.lens) return;
    const L = D.lens;
    const m = L[lensSt.model];
    const keys = KEYS[lensSt.model];
    const cells = [];
    L.layers.forEach((layer, i) => {
      if (!lensSt.all && layer < 15) return;
      cells.push(`<span class="ll" role="rowheader">Layer ${layer}</span>`);
      m.top[i].forEach((tok, k) => {
        const p = m.p[i][k];
        const key = layer >= 15 && keys.includes(tok.toLowerCase()) ? " key" : "";
        const label = tok === "" ? "·" : esc(tok);
        cells.push(`<span class="lc${key}" role="cell" style="${shade(p)}" title="Layer ${layer} · ${esc(tok)} · p≈${p.toFixed(2)}">${label}</span>`);
      });
    });
    cells.push('<span class="ll out" role="rowheader">Output</span>');
    m.out.forEach((tok) => cells.push(`<span class="lo" role="columnheader">${esc(tok)}</span>`));
    document.getElementById("lg").innerHTML = cells.join("");
    document.getElementById("lens-note").innerHTML = NOTES[lensSt.model];
    document.querySelectorAll(".cont").forEach((c) => c.classList.toggle("dim", c.dataset.for !== lensSt.model));
    document.getElementById("lens-more").textContent = lensSt.all ? "Hide layers 1–13" : "Show layers 1–13";
  }
  const lensButtons = document.querySelectorAll("[data-lens]");
  lensButtons.forEach((btn) =>
    btn.addEventListener("click", () => {
      lensSt.model = btn.dataset.lens;
      lensButtons.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      renderLens();
    }),
  );
  const moreBtn = document.getElementById("lens-more");
  if (moreBtn)
    moreBtn.addEventListener("click", () => {
      lensSt.all = !lensSt.all;
      renderLens();
    });

  // Words per sentence
  if (D && D.wps) {
    const pos = (v) => (v / 25) * 100;
    document.getElementById("wps").innerHTML = LEVELS.map((lv, i) => {
      const o = D.wps.ours[i];
      const p = D.wps.prompted[i];
      const lo = Math.min(o, p);
      const hi = Math.max(o, p);
      return (
        `<div class="dp-row" role="listitem" aria-label="${NAME[lv]}: Classroom AI ${o} words, prompted ${p} words">` +
        `<span>${chip(lv)}</span><span class="dp-track wps" aria-hidden="true">` +
        `<span class="db-line" style="left:${pos(lo)}%;width:${pos(hi) - pos(lo)}%"></span>` +
        `<span class="dot prompt" style="left:${pos(p)}%" title="Prompted: ${p}"></span>` +
        `<span class="dot ours" style="left:${pos(o)}%" title="Classroom AI: ${o}"></span></span></div>`
      );
    }).join("");
  }

  // Story: one teacher, many questions → a student asks an LLM → two answers
  const story = document.getElementById("story");
  if (story && D) {
    const row = D.examples[3].levels[0];
    const firstSentences = (t, n) => (t.match(/[^.!?]+[.!?]+/g) || [t]).slice(0, n).join("").trim() + " …";
    const el = (id) => document.getElementById(id);
    const stage = el("stage");
    const kidbox = el("kidbox");
    const svgs = [...story.querySelectorAll(".cls")];
    const btns = [...story.querySelectorAll("button[data-step]")];
    const CAP = [
      "<b>Too few teachers.</b> One teacher, many questions. UNESCO estimates 44 million more teachers are needed by 2030, and 244 million children have no school to go to.",
      "<b>A student asks an LLM.</b> With 67.9% of the world online, a child in <span class='nw'>grades 1–2</span> can ask an LLM tutor instead: “What is a poem?”",
      "<b>Prompted LLM.</b> GPT-4o mini is told to answer for <span class='nw'>grades 1–2</span>. The answer reads at <span class='nw'>grades 5–6</span>.",
      "<b>Classroom AI.</b> Our <span class='nw'>grades 1–2</span> model answers at <span class='nw'>grades 1–2</span>: short sentences, everyday words.",
    ];
    const ANS = {
      2: { who: `GPT-4o mini <small>told to answer for grades 1–2</small>`, text: row.prompted.text, label: row.prompted.label, mood: "confused", step: 55 },
      3: { who: `Classroom AI <small>grades 1–2 model</small>`, text: firstSentences(row.ours.text, 7), label: row.ours.label, mood: "happy", step: 65 },
    };
    // reserve the height of the longer answer so the page does not jump while typing
    el("a-ghost").textContent = [ANS[2].text, ANS[3].text].sort((x, y) => y.length - x.length)[0];
    const tag = (a) =>
      a.label === "1–2"
        ? `<span class="mk">✓</span>Reads at ${chip(a.label)}, as asked`
        : `<span class="mk">✕</span>Reads at ${chip(a.label)}, asked for ${chip("1–2")}`;
    let timers = [];
    const later = (fn, ms) => timers.push(setTimeout(fn, ms));
    const stop = () => {
      timers.forEach(clearTimeout);
      timers = [];
    };
    function setStep(s, dur) {
      stage.dataset.step = s;
      el("story-cap").innerHTML = CAP[s];
      btns.forEach((b, i) => {
        b.classList.toggle("on", i === s);
        b.classList.toggle("done", i < s);
        b.setAttribute("aria-current", i === s ? "step" : "false");
        b.style.setProperty("--d", "0ms");
        b.style.setProperty("--p", i < s || (i === s && !dur) ? "100%" : "0%");
      });
      if (dur) {
        void btns[s].offsetWidth;
        btns[s].style.setProperty("--d", `${dur}ms`);
        btns[s].style.setProperty("--p", "100%");
      }
    }
    const mood = (m) => (kidbox.className = `kidbox mood-${m}`);
    function hands(n) {
      svgs.forEach((svg) => {
        const kids = svg.querySelectorAll(".kid");
        const order = svg.dataset.order.split(",").map(Number);
        kids.forEach((k) => k.classList.remove("up"));
        order.slice(0, n).forEach((i) => kids[i] && kids[i].classList.add("up"));
      });
    }
    const busy = (on) => svgs.forEach((svg) => svg.classList.toggle("busy", on));
    // the student who later asks the LLM (front row, third from the left)
    const pick = (on) => svgs.forEach((svg) => svg.querySelectorAll(".kid")[2].classList.toggle("pick", on));
    function answer(s, full) {
      const a = ANS[s];
      el("a-who").innerHTML = a.who;
      el("a-txt").textContent = full ? a.text : "";
      el("a-msg").classList.remove("hide");
      const t = el("a-tag");
      t.innerHTML = tag(a);
      t.className = `verdict2 ${a.label === "1–2" ? "hit" : "miss"}${full ? " show" : ""}`;
      mood(full ? a.mood : "neutral");
    }
    // Static view of one scene (reduced motion, or a click while motion is off)
    function show(s) {
      stop();
      setStep(s);
      hands(s === 0 ? 9 : 0);
      busy(s === 0);
      pick(s === 0);
      el("q-msg").classList.remove("hide");
      if (s >= 2) answer(s, true);
      else {
        el("a-msg").classList.add("hide");
        el("a-tag").className = "verdict2";
        mood("neutral");
      }
    }
    const DUR = { 0: 7000, 1: 3200 };
    const dur = (s) => DUR[s] || 400 + ANS[s].text.split(" ").length * ANS[s].step + 3400;
    function scene(s) {
      setStep(s, dur(s));
      if (s === 0) {
        hands(0);
        busy(false);
        pick(false);
        for (let n = 1; n <= 9; n++) later(() => hands(n), 1000 + n * 360);
        later(() => busy(true), 3200);
        later(() => pick(true), 5300);
      } else if (s === 1) {
        mood("neutral");
        el("q-msg").classList.add("hide");
        el("a-msg").classList.add("hide");
        el("a-tag").className = "verdict2";
        later(() => el("q-msg").classList.remove("hide"), 900);
      } else {
        el("q-msg").classList.remove("hide");
        answer(s, false);
        const words = ANS[s].text.split(" ");
        words.forEach((_, k) => later(() => (el("a-txt").textContent = words.slice(0, k + 1).join(" ")), 400 + k * ANS[s].step));
        const end = 400 + words.length * ANS[s].step;
        later(() => mood(ANS[s].mood), end + 200);
        later(() => el("a-tag").classList.add("show"), end + 350);
      }
    }
    function run(from) {
      stop();
      let t = 0;
      for (let s = from; s <= 3; s++) {
        later(() => scene(s), t);
        t += dur(s);
      }
    }
    const still = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    btns.forEach((b) => b.addEventListener("click", () => (still ? show(+b.dataset.step) : run(+b.dataset.step))));
    el("replay").addEventListener("click", () => (still ? show(0) : run(0)));
    if (still || !("IntersectionObserver" in window)) {
      show(3);
    } else {
      show(0);
      hands(0);
      busy(false);
      pick(false);
      const io = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) {
            io.disconnect();
            run(0);
          }
        },
        { threshold: 0.35 },
      );
      io.observe(stage);
    }
  }

  renderExample();
  renderResults();
  renderLens();

  // BibTeX copy
  const copyBtn = document.getElementById("copy");
  copyBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(document.getElementById("bib").textContent);
      copyBtn.textContent = "Copied";
    } catch {
      const range = document.createRange();
      range.selectNodeContents(document.getElementById("bib"));
      const sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
      copyBtn.textContent = "Selected";
    }
    setTimeout(() => (copyBtn.textContent = "Copy"), 2000);
  });
}
