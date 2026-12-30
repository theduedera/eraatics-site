// Retained for a future funding proposal. This module is currently unmounted.
export function mountFundingProposal() {
  const $ = (selector) => document.querySelector(selector);
  const $$ = (selector) => [...document.querySelectorAll(selector)];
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

}
