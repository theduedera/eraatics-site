const founder = `
  <div class="notes-intro">
    <small>Founder profile</small>
    <h2>Building ERAATICS</h2>
    <p>Priyansh and Hemant are developing the concept for Dued, a miniature personal robot.</p>
  </div>
  <section class="notes-section">
    <h3>Learning and direction</h3>
    <p>I’m a self-taught technology enthusiast. My work at ERAATICS brings together product design and software, with AI experiments informing how Dued might interact with people.</p>
    <p>I started ERAATICS to explore a personal robot that people could grow attached to, and to help build India’s capability in consumer robotics.</p>
  </section>
  <section class="notes-section">
    <h3>The founding team</h3>
    <div class="notes-grid">
      <article><small>Priyansh · Founder</small><h4>Product &amp; software</h4><p>Product direction, interaction design and software experiments.</p></article>
      <article><small>Hemant · Co-founder</small><h4>Electronics</h4><p>Leads electronics experiments and hardware integration work.</p></article>
    </div>
  </section>
  <section class="notes-section">
    <h3>Preparation so far</h3>
    <p>We have a mini AI lab and basic electronics equipment. Dued remains a concept. Our current plan sets out a first prototype, the tools needed and a sequence for testing it with adult users.</p>
    <p>Next, we plan to relocate the lab, confirm the parts budget and build the first bench prototype.</p>
    <figure class="bench-figure"><img src="${import.meta.env.BASE_URL}1.jpg" alt="Electronics, wiring and a meter on a workbench" loading="lazy"><figcaption>Still from supplied electronics footage · Context only</figcaption></figure>
  </section>`;

const technical = `
  <div class="notes-intro">
    <small>Proposed engineering plan</small>
    <h2>Dued prototype design</h2>
    <p>A candidate design for one desk prototype. Component choices, costs and performance still need validation.</p>
  </div>
  <nav class="notes-nav" aria-label="Design sections">
    <button data-jump="architecture">Architecture</button>
    <button data-jump="bom">Parts list</button>
    <button data-jump="approach">Software</button>
    <button data-jump="stages">Stages</button>
    <button data-jump="risks">Risks</button>
  </nav>
  <section class="notes-section" id="note-architecture">
    <small>01 / Proposed architecture</small>
    <h3>From input to movement</h3>
    <div class="notes-flow">
      <article><small>Input</small><h4>Buttons</h4><p>A physical button starts the offline timer.</p></article>
      <article><small>Control</small><h4>Controller board</h4><p>Runs the offline timer and sends a movement command.</p></article>
      <article><small>Output</small><h4>Head mechanism</h4><p>One small servo would move the head within a limited range.</p></article>
    </div>
    <p>The proposed desk enclosure holds the controller and mechanism. The power supply must be sized for the measured motor load. The 3D website model is a design concept.</p>
  </section>
  <section class="notes-section" id="note-bom">
    <small>02 / Initial bill of materials</small>
    <h3>Parts for one prototype</h3>
    <table class="notes-table">
      <thead><tr><th>Component</th><th>Qty</th><th>Purpose</th></tr></thead>
      <tbody>
        <tr><td>Microcontroller board</td><td>1</td><td>Control and local logic</td></tr>
        <tr><td>Micro servo</td><td>1</td><td>Head movement</td></tr>
        <tr><td>Push button</td><td>1</td><td>Demo controls</td></tr>
        <tr><td>Regulated power supply</td><td>1</td><td>Power for the bench build</td></tr>
        <tr><td>Enclosure and brackets</td><td>1 set</td><td>Mounting and movement</td></tr>
        <tr><td>Wiring and connectors</td><td>1 set</td><td>Bench connections</td></tr>
      </tbody>
    </table>
    <p>Quantities are planning assumptions. Supplier quotes and power measurements will determine the final budget and part selections.</p>
  </section>
  <section class="notes-section" id="note-approach">
    <small>03 / Proposed software</small>
    <h3>Start with local control</h3>
    <p>The controller would read the button, run an offline countdown and command the servo at the timer cue. We would log test outcomes during development.</p>
    <p>Personal memory and AI responses are later research directions. We would evaluate their compute needs after the basic hardware is reliable.</p>
  </section>
  <section class="notes-section" id="note-stages">
    <small>04 / Development stages</small>
    <h3>Build in stages</h3>
    <ol class="notes-steps">
      <li><b>Bench setup</b><span>Confirm the parts, power needs and movement range.</span></li>
      <li><b>Enclosure</b><span>Fit the mechanism and check clearance through its travel.</span></li>
      <li><b>Integration</b><span>Connect controls and movement, then repeat the demo cycles.</span></li>
      <li><b>Review</b><span>Resolve failures before a supervised demonstration.</span></li>
    </ol>
    <p>Our target for the first prototype demonstration is 31 March 2027, subject to funding and build readiness.</p>
  </section>
  <section class="notes-section" id="note-risks">
    <small>05 / Technical risks</small>
    <h3>What we need to learn</h3>
    <div class="notes-grid">
      <article><h4>Power stability</h4><p>Measure motor demand and check for controller resets under load.</p></article>
      <article><h4>Mechanical clearance</h4><p>Review pinch points and limit travel before demonstrations.</p></article>
      <article><h4>Repeatability</h4><p>Run repeated cycles and record missed movements and noise.</p></article>
      <article><h4>Compute scope</h4><p>Estimate later AI requirements after the first control loop works.</p></article>
    </div>
  </section>`;

export function mountProjectNotes() {
  const dialog = document.createElement("dialog");
  dialog.id = "project-notes";
  dialog.setAttribute("aria-labelledby", "notes-label");
  dialog.innerHTML = `<div class="notes-header"><strong id="notes-label"></strong><button type="button" aria-label="Close details">Close ×</button></div><div class="notes-body"></div>`;
  document.body.append(dialog);
  const body = dialog.querySelector(".notes-body");
  const label = dialog.querySelector("#notes-label");
  document.querySelectorAll("[data-notes]").forEach((button) => {
    button.addEventListener("click", () => {
      const isFounder = button.dataset.notes === "founder";
      label.textContent = isFounder ? "Founder journey & team" : "Proposed design";
      body.innerHTML = isFounder ? founder : technical;
      body.scrollTop = 0;
      dialog.showModal();
    });
  });
  dialog.querySelector(".notes-header button").onclick = () => dialog.close();
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
    const jump = event.target.closest("[data-jump]");
    if (jump) {
      const section = body.querySelector("#note-" + jump.dataset.jump);
      body.scrollTop += section.getBoundingClientRect().top - body.getBoundingClientRect().top - 12;
    }
  });
}
