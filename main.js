import { comparisons } from "./research.js";
import { mountProjectNotes } from "./project-notes.js";
const $ = (s) => document.querySelector(s),
  $$ = (s) => [...document.querySelectorAll(s)];
const state = { mode: 0, rotation: 0, system: 0, started: 0, cue: 0 };
const motion = matchMedia("(prefers-reduced-motion: reduce)");
const names =
  "The arrival|The founder|Product concept|Market & competition|Introducing ERAATICS|Long-term vision|Funding proposal & roadmap".split(
    "|",
  );
const ids =
  "arrival founder systems landscape assembly vision investment".split(" ");
const num = (i) => String(i).padStart(2, "0");
const drag = `<div class="drag" tabindex="0" role="slider" aria-label="Rotate the Dued concept robot" aria-valuemin="-180" aria-valuemax="180" aria-valuenow="0"><small>↔ &nbsp; Dued concept · Drag to rotate</small></div>`;
function chapter(n, title, body = "", visual = "", classes = "", length = 0) {
  let id = ids[n - 1];
  $("nav").insertAdjacentHTML(
    "beforeend",
    `<a href="#${id}"><small>${num(n)}</small>${names[n - 1]}</a>`,
  );
  $("main").insertAdjacentHTML(
    "beforeend",
    `<section id="${id}" class="${classes}" style="--length:${length}"><div class="stage"><article>${n === 1 ? title : `<h2>${title}</h2>`}${body}</article>${visual}</div></section>`,
  );
}
chapter(
  1,
  `<div class="hero-context"><strong>ERAATICS</strong><span>Indian robotics venture</span></div><div class="hero-titles"><h1>What if you could meet<br><em>yourself?</em></h1><h2>Meet Another<br><em>You</em></h2></div><p class="hero-description">Dued is our proposed personal AI companion. We’re at the pre-prototype stage.</p>`,
  "",
  `<div class="beam"></div><small class="arrival-caption">Dued · Concept visualization</small>`,
  "render",
  145,
);
$("#arrival").insertAdjacentHTML(
  "beforeend",
  '<span id="smaller-you" aria-hidden="true"></span>',
);
chapter(
  2,
  "PRIYANSH",
  `<div class="identity">Founder <b>/</b> 20 <b>/</b> India</div>
  <p class="mission">I want to build machines that people <em>grow attached to.</em></p>
  <p class="bio">I’m self-taught. I lead product design and software at ERAATICS. My co-founder, Hemant, leads our electronics experiments.</p>
  <dl class="disciplines">
    <div><dt><b>01 /</b> Intelligence</dt><dd>Software and AI experiments</dd></div>
    <div><dt><b>02 /</b> Machines</dt><dd>Hardware integration</dd></div>
    <div><dt><b>03 /</b> Experience</dt><dd>Interaction design</dd></div>
  </dl>
  <div class="founder-vision">The vision</div>
  <blockquote>“I want every Indian to own a personal robot, and India to be known for the intelligence it develops and the machines the world chooses to live with.”</blockquote>
  <button class="notes-link" data-notes="founder" aria-haspopup="dialog">Founder journey &amp; team <span aria-hidden="true">↗</span></button>`,
  `<div class="portrait-track"><div class="portrait"><img src="${import.meta.env.BASE_URL}priyansh.jpg" alt="Priyansh, founder of ERAATICS"><img loading="lazy" src="${import.meta.env.BASE_URL}visor.jpg" alt=""><span class="portrait-label">Priyansh / Founder</span></div></div>`,
  "white",
  55,
);
const capabilities = [
  {
    label: "Learn",
    title: "A little more familiar, over time",
    copy: "Personal memory could help Dued recall a chosen preference. We’d explore what to remember and how people can change it. This is a future research direction.",
    features: "Proposed · Personal memory · User control",
  },
  {
    label: "Connect",
    title: "Digital moments, made physical",
    copy: "A message or reminder could arrive as a small movement. Phone pairing is a future experiment, explored only after the standalone prototype works and permissions are clear.",
    features: "Research direction · Phone pairing · Expressive cues",
  },
  {
    label: "Entertain",
    title: "Personality, expressed in motion",
    copy: "A glance, tilt or playful reaction could give a small machine its own character. Our proposed first experiment pairs an offline timer and physical button with one motor-driven head movement. Voice and games would come later.",
    features: "Proposed · Timer and movement · Voice & games later",
  },
];
chapter(
  3,
  "What could Dued <em>do?</em>",
  `<div class="tabs" id="systemsNav" role="group" aria-label="Robot capabilities">
    ${capabilities.map(({ label }, i) => `<button aria-controls="ability-${i}" aria-pressed="${i === 0}">${label}</button>`).join("")}
  </div>
  <div id="systemsNavText" aria-live="polite">
    ${capabilities
      .map(
        (
          { label, title, copy, features },
          i,
        ) => `<div id="ability-${i}" aria-hidden="${i !== 0}">
      <small>${num(i + 1)} / ${label} · Proposed</small>
      <h3>${title}</h3>
      <p>${copy}</p>
      <strong>${features
        .split(" · ")
        .map((feature) => `<span>${feature}</span>`)
        .join("")}</strong>
    </div>`,
      )
      .join("")}
  </div>
  <p class="prototype-scope"><b>First milestone</b> · Offline timer, physical button and one motor for a head movement. The physical prototype has not been built.</p>
  <button class="notes-link" data-notes="technical" aria-haspopup="dialog">Explore proposed design <span aria-hidden="true">↗</span></button>`,
  drag,
  "render",
);
const evidence = [
  {
    label: "Miko · Global sales",
    number: "700K+",
    metric: "Units sold, reported by Miko",
    detail:
      "Miko’s About page reports 700K+ units sold. This company-reported total has no India sales breakdown or reporting period.",
    links: [
      ["Miko · About", "https://miko.ai/pages/about-us"],
      
    ],
  },
  {
    label: "Avishkaar · 2022",
    number: "2,100",
    metric: "Robotics kits per month",
    detail:
      "Mint reported this monthly sales rate for educational kits sold online in 2022. It tells us little about demand for a finished companion.",
    links: [
      [
        "Mint · 2022",
        "https://www.livemint.com/industry/manufacturing/desi-toymakers-unbox-the-power-of-the-stem-11647451653241.html",
      ],
    ],
  },
  {
    label: "India · 2030 forecast",
    number: "$2.74B",
    metric: "Consumer robotics revenue forecast",
    detail:
      "Grand View Research projects 30.3% compound annual growth from 2025 to 2030. This includes household robots. The forecast gives no student breakdown.",
    links: [
      [
        "Grand View Research",
        "https://www.grandviewresearch.com/horizon/outlook/consumer-robotics-market/india",
      ],
    ],
  },
];
chapter(
  4,
  "People already<br>buy <em>robots</em>",
  `<div class="demand-side">
     <h3>Could Dued earn a place in <em>everyday life?</em></h3>
     <p class="demand-intro">Products already span learning, play and companionship. We want to test what an expressive desk companion adds for adult students in India compared with a timer or phone.</p>
   </div>
   <div class="evidence">${evidence
     .map(
       ({ label, number, metric, detail, links }, i) => `
     <div class="stat">
       <h3><span>${num(i + 1)} /</span> ${label}</h3>
       <strong>${number}</strong>
       <b>${metric}</b>
       <p>${detail}</p>
       <div class="citations">${links.map(([name, url]) => `<a href="${url}" target="_blank" rel="noopener">${name} ↗</a>`).join("")}</div>
     </div>`,
     )
     .join("")}</div>
   <div class="opportunity-bar">
     <div>
       <small>First hypothesis · College students in India</small>
       <p>Our hypothesis is that a physical cue could make a study timer more appealing. We’d compare the same timer with a nod, a beep and students’ usual tools, then record repeat choices and reasons.</p>
     </div>
     <button id="compare" aria-haspopup="dialog">Explore competitors and alternatives ↗</button>
   </div>`,
  "",
  "white",
);
$("#landscape").insertAdjacentHTML(
  "beforeend",
  `<span id="india" aria-hidden="true"></span><span id="opportunity" aria-hidden="true"></span>`,
);
const directions = [
  [
    "Mini humanoids",
    "Proposed prototype",
    "A face. A gesture. A response. Dued is our concept for a personal robot with expressive movement. We want to test whether people enjoy living with it.",
  ],
  [
    "Personal AI",
    "Research direction",
    "Memory is a starting point for personality. We want to explore how a companion might adapt to a preference while keeping people in control of what it remembers.",
  ],
  [
    "Swarm robotics",
    "Long-term vision",
    "Could Dued and other small robots coordinate, then connect into one larger machine? It’s a long-term engineering question, shown here as a concept animation.",
  ],
];
chapter(
  5,
  "ERAATICS",
  `<p class="brand-line">Engineering <em>companionship</em></p>
  <p class="brand-story">We’re an Indian robotics venture developing Dued as a personal AI companion concept. Our first proposed build combines an offline timer, a button and one head movement. Personal memory and coordinated robots are longer-term research directions.</p>
  <div id="directions" role="group" aria-label="Explore our research directions">
    ${directions.map(([name], i) => `<button aria-pressed="${i === 0}" aria-controls="direction-${i}">${name}</button>`).join('<span aria-hidden="true">/</span>')}
  </div>
  <div class="direction-copy" aria-live="polite">
    ${directions.map(([, stage, description], i) => `<div id="direction-${i}" aria-hidden="${i !== 0}"><small>${stage}</small><p>${description}</p></div>`).join("")}
  </div>`,
  '<small class="model-caption">Concept render</small>',
  "render white",
  145,
);
const directionButtons = $$("#directions button");
directionButtons.forEach((button, i) => {
  button.onclick = () => {
    directionButtons.forEach((item, j) => {
      item.setAttribute("aria-pressed", i === j);
      $("#direction-" + j).setAttribute("aria-hidden", i !== j);
    });
  };
});
chapter(
  6,
  "What if they could<br><em>work together?</em>",
  `<p>Our long-term vision is for Dued and a family of small robots to share signals, coordinate and physically join into a larger form. The sequence is a concept animation; the system is not built.</p><small>Modular robotics · Long-term concept</small>`,
  '<div class="relay"><small>Long-term concept</small><h3 id="vision-phase">Individual units</h3></div><small class="fallback-caption">Static concept view</small>',
  "render white",
  390,
);
chapter(
  7,
  "Dued’s First<br>Prototype Launch<br><em>31 March 2027</em>",
  `<small class="round">Target launch</small>
  <div class="closing-actions">
    <button id="open-terms" class="action" aria-haspopup="dialog" aria-describedby="code-help">View funding proposal &amp; roadmap <span aria-hidden="true">→</span></button>
    <div id="code-help">Explore the proposal or <a id="contact" href="mailto:priyanshbisht@gmail.com?subject=ERAATICS%20investor%20enquiry">contact Priyansh ↗</a></div>
  </div>`,
  "",
  "render",
);
// Keep the former closing link working without adding a second scroll stop.
$("#investment").insertAdjacentHTML(
  "beforeend",
  '<span id="conversation" aria-hidden="true"></span>',
);

let draw;
const sceneCanvas = $("#scene");
sceneCanvas.classList.add("fallback");
const loadScene = () => import("./robot.js")
  .then(({ studio }) => {
    draw = studio(sceneCanvas);
    sceneCanvas.classList.remove("fallback");
    needsLayout = true;
    dirty = true;
    scheduleFrame();
  })
  .catch(() => {
    sceneCanvas.classList.add("fallback");
  });
requestAnimationFrame(() => setTimeout(loadScene, 80));
const sections = $$("section");
const canvas = $("#scene"),
  header = $("header");
const clamp = (x) => Math.max(0, Math.min(1, x));
let current = 0,
  needsLayout = true,
  sceneId = null,
  fraction = 0,
  dirty = true;
const phone = matchMedia(
  "(max-width: 800px) and (orientation: portrait), (min-width: 801px) and (max-aspect-ratio: 4/5)",
);
function invalidate() {
  needsLayout = true;
  dirty = true;
  scheduleFrame();
}
for (const ev of ["scroll", "resize", "pageshow"])
  addEventListener(ev, invalidate, { passive: true });
motion.addEventListener("change", invalidate);
const measures = new ResizeObserver(invalidate);
sections.forEach((s) => {
  measures.observe(s);
  measures.observe(s.firstElementChild);
  measures.observe(s.querySelector("article"));
});
const splash = $("#chapterSplash"),
  splashTitle = splash.querySelector("strong");
const compactSplash = matchMedia("(max-width: 800px), (pointer: coarse) and (max-height: 600px)");
let splashTimer;
compactSplash.addEventListener("change", () => splash.classList.remove("show"));
function triggerSplash(n) {
  if (motion.matches || compactSplash.matches || n <= 1) {
    splash.classList.remove("show");
    return;
  }
  splashTitle.textContent = names[n - 1];
  splash.classList.toggle("light", sections[n - 1].classList.contains("white"));
  splash.classList.remove("show");
  void splash.offsetWidth;
  splash.classList.add("show");
  clearTimeout(splashTimer);
  splashTimer = setTimeout(() => splash.classList.remove("show"), 1350);
}
function layout(mobile, reduce) {
  needsLayout = false;
  const height = innerHeight,
    rects = sections.map((s) => s.getBoundingClientRect());
  const index = Math.max(
      0,
      rects.findIndex((r) => r.bottom > height * 0.5),
    ),
    n = index + 1;
  const headIndex = rects.findIndex(
    (r) => r.bottom > header.offsetHeight * 0.5,
  );
  const section = sections[index],
    r = rects[index];
  const p = reduce
    ? n === 1
      ? 0
      : 1
    : clamp(-r.top / Math.max(1, r.height - height));
  const changed = n !== current;
  if (changed) {
    if (current !== 0 && n === current + 1)
      triggerSplash(["investment", "vision"].includes(section.id) ? 0 : n);
  }
  current = n;
  header.classList.toggle(
    "light",
    sections[Math.max(0, headIndex)].classList.contains("white"),
  );
  $("#progress").style.transform =
    "scaleX(" +
    clamp(
      scrollY / Math.max(1, document.documentElement.scrollHeight - height),
    ) +
    ")";
  const pArrival = reduce
    ? 0
    : clamp(-rects[0].top / Math.max(1, rects[0].height - height));
  const titleProgress = reduce ? 0 : clamp((pArrival - 0.34) / 0.32);
  const firstTitle = $("#arrival h1"), nextTitle = $("#arrival h2");
  const showNext = titleProgress >= 0.5;
  const emphasis = 1 - 0.18 * Math.sin(Math.PI * titleProgress);
  firstTitle.style.transform = "translateY(" + (-8 * titleProgress) + "px)";
  nextTitle.style.transform = "translateY(" + (8 * (1 - titleProgress)) + "px)";
  firstTitle.style.opacity = showNext ? "0" : String(emphasis);
  nextTitle.style.opacity = reduce ? "1" : showNext ? String(emphasis) : "0";
  nextTitle.setAttribute("aria-hidden", String(!reduce && !showNext));
  const portraitTrack = sections[1].querySelector(".portrait-track");
  const trackBox = portraitTrack.getBoundingClientRect();
  const pFounder = mobile
    ? clamp(-trackBox.top / Math.max(1, trackBox.height - height))
    : clamp(-rects[1].top / Math.max(1, rects[1].height - height));
  const portraitProgress = clamp((pFounder - 0.12) / 0.65);
  sections[1].style.setProperty("--portrait-mix", reduce ? Number(pFounder >= 0.5) : portraitProgress * portraitProgress * (3 - 2 * portraitProgress));
  const visionIndex = ids.indexOf("vision"),
    closingIndex = ids.indexOf("investment"),
    assemblyIndex = ids.indexOf("assembly");
  const pVision = reduce
    ? 1
    : clamp(
        -rects[visionIndex].top /
          Math.max(1, rects[visionIndex].height - height),
      );
  sections[visionIndex].querySelector("article").style.opacity = reduce
    ? 1
    : 1 - clamp((pVision - 0.045) / 0.085);
  $(".relay").style.opacity = reduce ? 0 : clamp((pVision - 0.09) / 0.07);
  const phaseLabel = pVision < 0.34 ? "Individual units" : pVision < 0.82 ? "Align & connect" : "Connected concept";
  if ($("#vision-phase").textContent !== phaseLabel) $("#vision-phase").textContent = phaseLabel;
  const visible = (
    mobile &&
    index > assemblyIndex &&
    index <= closingIndex &&
    rects[index - 1].bottom > 1
      ? [index - 1]
      : [index, index - 1, index + 1]
  ).find(
    (i) =>
      sections[i]?.classList.contains("render") &&
      rects[i].top < height &&
      rects[i].bottom > 0,
  );
  sceneId = ids[visible];
  canvas.dataset.scene = sceneId || "";
  // The closing pair shares one transparent canvas across two different backgrounds.
  sections[visionIndex].classList.toggle("covered", sceneId === "investment");
  sections[closingIndex].classList.toggle("covered", sceneId !== "investment");
  if (sceneId) {
    const block = sections[visible],
      stage = block.firstElementChild;
    fraction = visible === index ? p : visible > index ? 0 : 1;
    if (sceneId === "investment")
      fraction = reduce ? 1 : clamp(1 - (2 * rects[closingIndex].top) / height);
    const stageBox = stage.getBoundingClientRect();
    const offset = mobile
      ? stageBox.bottom - height
      : sceneId === "investment"
        ? stageBox.top
        : sceneId === "vision"
          ? Math.min(0, stageBox.top)
          : 0;
    // Keep the shared robot canvas aligned through the sticky chapter transition.
    canvas.style.opacity =
      mobile && visible >= assemblyIndex && visible < closingIndex
        ? clamp(rects[visible].bottom / (height * 0.22))
        : 1;
    state.copyEnd =
      block.querySelector("article").getBoundingClientRect().bottom - offset;
    canvas.style.transform = offset
      ? "translate3d(0," + Math.round(offset) + "px,0)"
      : "none";
    canvas.classList.toggle("day", block.classList.contains("white"));
  }
}
let lastPaint = 0, frameHandle = 0;
function scheduleFrame() {
  if (!document.hidden && !frameHandle) frameHandle = requestAnimationFrame(frame);
}
function frame(time) {
  frameHandle = 0;
  if (document.querySelector("dialog[open]")) return;
  const mobile = phone.matches, reduce = motion.matches;
  if (needsLayout) layout(mobile, reduce);
  const interval = mobile ? 1000 / 24 : 1000 / 30;
  if (sceneId && draw && (!reduce || dirty) && (reduce || time - lastPaint >= interval - 1)) {
    draw(sceneId, fraction, state, reduce ? 0 : time / 1000, mobile, reduce);
    lastPaint = time;
    dirty = false;
  }
  if (sceneId && draw && !reduce) scheduleFrame();
}
document.addEventListener("close", invalidate, true);
document.addEventListener("visibilitychange", () => {
  if (document.hidden && frameHandle) {
    cancelAnimationFrame(frameHandle);
    frameHandle = 0;
  } else if (!document.hidden) invalidate();
});
for (const ev of ["click", "keydown", "pointermove"])
  document.addEventListener(ev, () => { dirty = true; scheduleFrame(); }, { passive: true });
scheduleFrame();
$("#contact").title = "priyanshbisht@gmail.com";
const modal = $("dialog"),
  nav = $("nav");
$("#scene").addEventListener("webglcontextlost", () => {
  draw = null;
  $("#scene").classList.add("fallback");
});
function openDialog(title) {
  $("dialog strong").textContent = title;
  modal.showModal();
}
$("#index").onclick = () => {
  $$("nav a").forEach((link, i) =>
    i + 1 === current ? link.setAttribute("aria-current", "location") : link.removeAttribute("aria-current"),
  );
  nav.hidden = false;
  openDialog("Chapters");
};
$("#close").onclick = () => modal.close();
nav.onclick = () => modal.close();
modal.addEventListener("click", (e) => {
  if (e.target === modal) modal.close();
});
let audio;
const soundButton = $("#sound");
soundButton.onclick = async function () {
  this.disabled = true;
  try {
    const AudioEngine = window.AudioContext || window.webkitAudioContext;
    if (!AudioEngine) throw new Error("Audio unavailable");
    if (!audio) audio = new AudioEngine();
    if (this.getAttribute("aria-pressed") === "true") {
      await audio.suspend();
      this.setAttribute("aria-pressed", "false");
      this.setAttribute("aria-label", "Sound off — click to turn on");
      return;
    }
    await audio.resume();
    if (!this.dataset.init) {
      for (const f of [73.42, 110, 147.1, 220.3]) {
        const osc = audio.createOscillator(), gain = audio.createGain();
        const lfo = audio.createOscillator(), level = audio.createGain();
        osc.frequency.value = f;
        gain.gain.value = 0.019;
        lfo.frequency.value = f / 1500;
        level.gain.value = 0.013;
        lfo.connect(level).connect(gain.gain);
        osc.connect(gain).connect(audio.destination);
        osc.start();
        lfo.start();
      }
      this.dataset.init = "1";
    }
    this.setAttribute("aria-pressed", "true");
    this.setAttribute("aria-label", "Sound on — click to turn off");
  } catch {
    this.setAttribute("aria-pressed", "false");
    this.setAttribute("aria-label", "Sound unavailable in this browser");
    this.title = "Sound unavailable in this browser";
  } finally {
    this.disabled = false;
  }
};
document.addEventListener("visibilitychange", () => {
  if (document.hidden && audio && soundButton.getAttribute("aria-pressed") === "true") {
    audio.suspend().catch(() => {});
    soundButton.setAttribute("aria-pressed", "false");
    soundButton.setAttribute("aria-label", "Sound off — click to turn on");
  }
});
$$(".drag").forEach((d) => {
  function rotate(a) {
    state.rotation = Math.max(-Math.PI, Math.min(Math.PI, a));
    d.setAttribute(
      "aria-valuenow",
      Math.round((state.rotation * 180) / Math.PI),
    );
  }
  let start;
  d.onpointerdown = (e) => {
    start = e.clientX - state.rotation * 100;
    d.setPointerCapture(e.pointerId);
  };
  d.onpointermove = (e) => {
    if (d.hasPointerCapture(e.pointerId)) rotate((e.clientX - start) / 100);
  };
  d.onkeydown = (e) => {
    if (["ArrowLeft", "ArrowRight"].includes(e.key)) {
      e.preventDefault();
      rotate(state.rotation + (e.key === "ArrowRight" ? 0.24 : -0.24));
    }
  };
});
const abilityButtons = $$("#systemsNav button");
abilityButtons.forEach((button, i) => {
  button.onclick = () => {
    state.system = i;
    abilityButtons.forEach((item, j) => {
      item.setAttribute("aria-pressed", i === j);
      $("#ability-" + j).setAttribute("aria-hidden", i !== j);
    });
  };
});
if (
  (ids.includes(location.hash.slice(1)) ||
    ["#conversation", "#smaller-you", "#india", "#opportunity"].includes(
      location.hash,
    )) &&
  !scrollY
)
  requestAnimationFrame(() =>
    $(location.hash).scrollIntoView({ behavior: "instant" }),
  );
const comparison = document.createElement("dialog");
comparison.id = "comparison-notes";
comparison.setAttribute("aria-labelledby", "comparison-title");
comparison.innerHTML = `<div class="row"><strong id="comparison-title">Competitive landscape</strong><button>Close ×</button></div>
<p>Product descriptions from manufacturers and stores, reviewed December 2026. Listings and preorders do not establish sales or outcomes.</p>
${comparisons.map(([heading, items]) => `<h3>${heading}</h3>${items.map(([name, description, url]) => `<div class="peer"><a href="${url}" target="_blank" rel="noopener">${name} ↗</a><span>${description}</span></div>`).join("")}`).join("")}`;
document.body.append(comparison);
$("#compare").onclick = () => {
  comparison.showModal();
  comparison.scrollTop = 0;
};
comparison.querySelector("button").onclick = () => comparison.close();
const room = document.createElement("dialog");
room.id = "investor-room";
room.setAttribute("aria-label", "Funding proposal");
room.innerHTML = `<div class="row"><strong>Funding proposal</strong><button id="dismiss" aria-label="Close proposal">Close ×</button></div>
<div id="terms"></div>`;
document.body.append(room);
const terms = $("#terms");
$("#open-terms").onclick = async () => {
  room.showModal();
  terms.scrollTop = 0;
  if (terms.querySelector(".proposal")) return;
  terms.textContent = "Loading proposal…";
  try {
    const { default: data } = await import("./proposal.json");
  terms.innerHTML = `<div class="proposal">
      <div class="proposal-head">
        <section class="proposal-stage">
          <small>Our current stage · Founder-reported</small>
          <h2>We have a mini lab. Next, a prototype</h2>
          <p>${data.currentStage}</p>
        </section>
        <section class="proposal-ask" aria-label="Proposed funding ask">
          <small>Our ask</small>
          <h2>${data.monthly.replace(/\s*\/\s*month$/i, "")}<span> / month</span></h2>
          <p>${data.period} <b>·</b> ${data.total} total</p>
          <div class="equity-offer"><strong>${data.equity}</strong><span>Proposed equity for the full six-month commitment</span></div>
        </section>
      </div>
      <p class="valuation-note">${data.valuation} This is an illustrative valuation on a post-money basis.</p>
      <section class="funding-path">
        <small>Development path</small>
        <h3>From lab to first experiment</h3>
        <div class="path-grid">
          <article><small>Today</small><h4>Pre-prototype</h4><p>Mini AI lab, basic electronics and a proposed design. No physical Dued has been built.</p></article>
          <article><small>With funding</small><h4>Build &amp; integrate</h4><p>Prepare the workspace, source parts and get targeted engineering support.</p></article>
          <article><small>Target outcome</small><h4>Test &amp; learn</h4><p>A working bench experiment if integration succeeds, with test logs, failures and updated cost estimates.</p></article>
        </div>
      </section>
      <section class="funding-allocation">
        <small>Proposed use of funds</small>
        <h3>Where the ₹3 lakh would go</h3>
        <p>Illustrative planning allocations. Quotes and support rates are pending.</p>
        <div class="allocation-list">${data.allocation.map(item => `<article><div><h4>${item.name}</h4><p>${item.output}</p><small>${item.quote}</small></div><strong>₹${item.amount.toLocaleString("en-IN")}</strong></article>`).join("")}</div>
        <div class="allocation-total"><b>Planning total</b><strong>₹${data.allocation.reduce((sum, item) => sum + item.amount, 0).toLocaleString("en-IN")}</strong></div>
      </section>
      <section class="private-roadmap">
        <div class="roadmap-title"><div><small>IF FUNDED</small><h3>Six-month roadmap</h3></div><p>Proposed milestones · timing depends on relocation, parts and funding.</p></div>
        <div id="proposal-months" role="group" aria-label="Select a roadmap month">${data.roadmap.map(({ month }, i) => `<button aria-pressed="${i === 0}" aria-controls="proposal-step">${month.slice(0, 3)}</button>`).join("")}</div>
        <div id="proposal-step" aria-live="polite"></div>
      </section>
      <section class="funding-risks">
        <small>Risks &amp; dependencies</small><h3>What could change the plan</h3>
        <div class="path-grid">
          <article><h4>Hardware &amp; power</h4><p>Check motor load, clearance and repeatability. Start with bench power. Battery operation needs separate validation.</p></article>
          <article><h4>Integration &amp; cost</h4><p>Parts delays, software faults and cost overruns could move the schedule. Quote early, test in stages and retain a reserve.</p></article>
          <article><h4>User value</h4><p>Students may prefer a simple timer. Compare cues and record repeat choices before deciding what to build next.</p></article>
        </div>
      </section>
      <section class="funding-reporting"><h3>Monthly reporting</h3><p>${data.reporting}</p></section>
      <details class="proposal-details"><summary>Terms to agree</summary><p>${data.terms}</p></details>
    </div>`;
    const monthButtons = $$("#proposal-months button");
    function showRoadmap(i) {
      monthButtons.forEach((button, j) =>
        button.setAttribute("aria-pressed", String(i === j)),
      );
      const item = data.roadmap[i];
      $("#proposal-step").innerHTML =
        `<div class="roadmap-step"><small>${item.month}</small><div><h4>${item.title}</h4><p>${item.plan}</p></div><div class="roadmap-check"><small>Expected output</small><p>${item.output}</p><small>Evaluation</small><p>${item.check}</p><small>Dependency</small><p>${item.dependency}</p></div></div>`;
    }
    monthButtons.forEach(
      (button, i) => (button.onclick = () => showRoadmap(i)),
    );
    showRoadmap(0);
    terms.scrollTop = 0;
  } catch {
    terms.textContent = "The proposal could not be loaded. Please try again.";
  }
};
$("#dismiss").onclick = () => room.close();
room.addEventListener("click", (e) => {
  if (e.target === room) room.close();
});

mountProjectNotes();
