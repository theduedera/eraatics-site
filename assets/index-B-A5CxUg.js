(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var e=[[`Desk companions offered in India`,[[`Nameless`,`DZbotics describes an offline Pomodoro timer, touch controls and games. It reports shipping from Chennai.`,`https://www.dzbotics.com/blogs/nameless-faq-everything`],[`Kubo Bot`,`Its India-focused site advertises integrated focus timers and an offline desk companion.`,`https://www.kubobot.com/`],[`Chotu Bot`,`Its store lists focus mode, a clock and games.`,`https://chotubot.com/`],[`Sudo`,`Presence Labs lists a conversational desk companion with an announced dispatch date.`,`https://www.presencelabs.in/`]]],[`Companions and interfaces`,[[`Miko`,`The Indian company sells AI learning robots for children. Its own pages report different global unit totals.`,`https://miko.ai/pages/about-us`],[`Eilik`,`Energize Lab lists countdown and Pomodoro timer functions for Eilik.`,`https://energizelab.com/supportview/eilik015`],[`EMO and AIBI`,`Living.AI offers a desktop pet and a pocket companion.`,`https://living.ai/`],[`LOOI`,`Its maker describes a smartphone-based AI companion with voice and memory.`,`https://looirobot.com/`],[`Lumi One`,`Lumi-Numi describes a prototype with voice, notifications and timers.`,`https://lumi-numi.com/one`],[`Loona`,`KEYi lists voice control, games and expressive movement in a mobile pet.`,`https://keyirobot.com/products/petbot`],[`LOVOT`,`GROOVE X describes touch sensors and physical responses to petting.`,`https://lovot.life/en/technology/`],[`Bumi`,`Noetix describes an app-controlled walking humanoid. Its form and purpose differ from a desk timer.`,`https://www.noetixrobotics.com/en/detail/Bumi/`]]],[`Alternatives without a robot`,[[`Time Timer`,`A visual countdown with an optional end alert offers a simple desk comparison.`,`https://www.timetimer.com/collections/all-1/products/time-timer-mod-120-minute`],[`Apple Focus`,`An iPhone can already filter notifications without additional hardware.`,`https://support.apple.com/en-lamr/guide/iphone/iphd6288a67f/ios`]]]],t=`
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
    <figure class="bench-figure"><img src="/eraatics-site/1.jpg" alt="Electronics, wiring and a meter on a workbench" loading="lazy"><figcaption>Still from supplied electronics footage · Context only</figcaption></figure>
  </section>`,n=`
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
  </section>`,r=`modulepreload`,i=function(e){return`/eraatics-site/`+e},a={},o={},s=function(e){return e.pathname.endsWith(`.css`)},c=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},l=function(e,t,n){let l=Promise.resolve();if(t&&t.length>0){let e,u=document.querySelector(`meta[property=csp-nonce]`),d=u?.nonce||u?.getAttribute(`nonce`);l=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{var l;t=i(t,n);let u=(l=t,import.meta.resolve?new URL(import.meta.resolve(l)):new URL(l,import.meta.url)),f=s(u);return c(a,u.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=f?e.styles:e.all,n=f?o[u.href]:void 0;if(!n&&t.has(u.href))return;let i=document.createElement(`link`);if(i.rel=f?`stylesheet`:r,f||(i.as=`script`),i.crossOrigin=``,i.href=u.href,d&&i.setAttribute(`nonce`,d),n&&delete o[u.href],n?.isConnected?n.replaceWith(i):document.head.appendChild(i),f)return new Promise((e,t)=>{let n=r=>{i.removeEventListener(`load`,n),i.removeEventListener(`error`,n),r.type===`error`?(o[u.href]=i,t(Error(`Unable to preload CSS for ${u}`))):e(r)};i.addEventListener(`load`,n),i.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function u(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return l.then(t=>{for(let e of t||[])e.status===`rejected`&&u(e.reason);return e().catch(u)})},u=e=>document.querySelector(e),d=e=>[...document.querySelectorAll(e)],f={mode:0,rotation:0,system:0,started:0,cue:0},p=matchMedia(`(prefers-reduced-motion: reduce)`),m=`The arrival|The founder|Product concept|Market & competition|Introducing ERAATICS|Long-term vision|Funding proposal & roadmap`.split(`|`),h=`arrival founder systems landscape assembly vision investment`.split(` `),g=e=>String(e).padStart(2,`0`);function _(e,t,n=``,r=``,i=``,a=0){let o=h[e-1];u(`nav`).insertAdjacentHTML(`beforeend`,`<a href="#${o}"><small>${g(e)}</small>${m[e-1]}</a>`),u(`main`).insertAdjacentHTML(`beforeend`,`<section id="${o}" class="${i}" style="--length:${a}"><div class="stage"><article>${e===1?t:`<h2>${t}</h2>`}${n}</article>${r}</div></section>`)}_(1,`<div class="hero-context"><strong>ERAATICS</strong><span>Indian robotics venture</span></div><div class="hero-titles"><h1>What if you could meet<br><em>yourself?</em></h1><h2>Meet Another<br><em>You</em></h2></div><p class="hero-description">Dued is our proposed personal AI companion. We’re at the pre-prototype stage.</p>`,``,`<div class="beam"></div><small class="arrival-caption">Dued · Concept visualization</small>`,`render`,145),u(`#arrival`).insertAdjacentHTML(`beforeend`,`<span id="smaller-you" aria-hidden="true"></span>`),_(2,`PRIYANSH`,`<div class="identity">Founder <b>/</b> 20 <b>/</b> India</div>
  <p class="mission">I want to build machines that people <em>grow attached to.</em></p>
  <p class="bio">I’m self-taught. I lead product design and software at ERAATICS. My co-founder, Hemant, leads our electronics experiments.</p>
  <dl class="disciplines">
    <div><dt><b>01 /</b> Intelligence</dt><dd>Software and AI experiments</dd></div>
    <div><dt><b>02 /</b> Machines</dt><dd>Hardware integration</dd></div>
    <div><dt><b>03 /</b> Experience</dt><dd>Interaction design</dd></div>
  </dl>
  <div class="founder-vision">The vision</div>
  <blockquote>“I want every Indian to own a personal robot, and India to be known for the intelligence it develops and the machines the world chooses to live with.”</blockquote>
  <button class="notes-link" data-notes="founder" aria-haspopup="dialog">Founder journey &amp; team <span aria-hidden="true">↗</span></button>`,`<div class="portrait-track"><div class="portrait"><img src="/eraatics-site/priyansh.jpg" alt="Priyansh, founder of ERAATICS"><img loading="lazy" src="/eraatics-site/visor.jpg" alt=""><span class="portrait-label">Priyansh / Founder</span></div></div>`,`white`,55);var v=[{label:`Learn`,title:`A little more familiar, over time`,copy:`Personal memory could help Dued recall a chosen preference. We’d explore what to remember and how people can change it. This is a future research direction.`,features:`Proposed · Personal memory · User control`},{label:`Connect`,title:`Digital moments, made physical`,copy:`A message or reminder could arrive as a small movement. Phone pairing is a future experiment, explored only after the standalone prototype works and permissions are clear.`,features:`Research direction · Phone pairing · Expressive cues`},{label:`Entertain`,title:`Personality, expressed in motion`,copy:`A glance, tilt or playful reaction could give a small machine its own character. Our proposed first experiment pairs an offline timer and physical button with one motor-driven head movement. Voice and games would come later.`,features:`Proposed · Timer and movement · Voice & games later`}];_(3,`What could Dued <em>do?</em>`,`<div class="tabs" id="systemsNav" role="group" aria-label="Robot capabilities">
    ${v.map(({label:e},t)=>`<button aria-controls="ability-${t}" aria-pressed="${t===0}">${e}</button>`).join(``)}
  </div>
  <div id="systemsNavText" aria-live="polite">
    ${v.map(({label:e,title:t,copy:n,features:r},i)=>`<div id="ability-${i}" aria-hidden="${i!==0}">
      <small>${g(i+1)} / ${e} · Proposed</small>
      <h3>${t}</h3>
      <p>${n}</p>
      <strong>${r.split(` · `).map(e=>`<span>${e}</span>`).join(``)}</strong>
    </div>`).join(``)}
  </div>
  <p class="prototype-scope"><b>First milestone</b> · Offline timer, physical button and one motor for a head movement. The physical prototype has not been built.</p>
  <button class="notes-link" data-notes="technical" aria-haspopup="dialog">Explore proposed design <span aria-hidden="true">↗</span></button>`,`<div class="drag" tabindex="0" role="slider" aria-label="Rotate the Dued concept robot" aria-valuemin="-180" aria-valuemax="180" aria-valuenow="0"><small>↔ &nbsp; Dued concept · Drag to rotate</small></div>`,`render`),_(4,`People already<br>buy <em>robots</em>`,`<div class="demand-side">
     <h3>Could Dued earn a place in <em>everyday life?</em></h3>
     <p class="demand-intro">Products already span learning, play and companionship. We want to test what an expressive desk companion adds for adult students in India compared with a timer or phone.</p>
   </div>
   <div class="evidence">${[{label:`Miko · Global sales`,number:`700K+`,metric:`Units sold, reported by Miko`,detail:`Miko’s About page reports 700K+ units sold. This company-reported total has no India sales breakdown or reporting period.`,links:[[`Miko · About`,`https://miko.ai/pages/about-us`]]},{label:`Avishkaar · 2022`,number:`2,100`,metric:`Robotics kits per month`,detail:`Mint reported this monthly sales rate for educational kits sold online in 2022. It tells us little about demand for a finished companion.`,links:[[`Mint · 2022`,`https://www.livemint.com/industry/manufacturing/desi-toymakers-unbox-the-power-of-the-stem-11647451653241.html`]]},{label:`India · 2030 forecast`,number:`$2.74B`,metric:`Consumer robotics revenue forecast`,detail:`Grand View Research projects 30.3% compound annual growth from 2025 to 2030. This includes household robots. The forecast gives no student breakdown.`,links:[[`Grand View Research`,`https://www.grandviewresearch.com/horizon/outlook/consumer-robotics-market/india`]]}].map(({label:e,number:t,metric:n,detail:r,links:i},a)=>`
     <div class="stat">
       <h3><span>${g(a+1)} /</span> ${e}</h3>
       <strong>${t}</strong>
       <b>${n}</b>
       <p>${r}</p>
       <div class="citations">${i.map(([e,t])=>`<a href="${t}" target="_blank" rel="noopener">${e} ↗</a>`).join(``)}</div>
     </div>`).join(``)}</div>
   <div class="opportunity-bar">
     <div>
       <small>First hypothesis · College students in India</small>
       <p>Our hypothesis is that a physical cue could make a study timer more appealing. We’d compare the same timer with a nod, a beep and students’ usual tools, then record repeat choices and reasons.</p>
     </div>
     <button id="compare" aria-haspopup="dialog">Explore competitors and alternatives ↗</button>
   </div>`,``,`white`),u(`#landscape`).insertAdjacentHTML(`beforeend`,`<span id="india" aria-hidden="true"></span><span id="opportunity" aria-hidden="true"></span>`);var y=[[`Mini humanoids`,`Proposed prototype`,`A face. A gesture. A response. Dued is our concept for a personal robot with expressive movement. We want to test whether people enjoy living with it.`],[`Personal AI`,`Research direction`,`Memory is a starting point for personality. We want to explore how a companion might adapt to a preference while keeping people in control of what it remembers.`],[`Swarm robotics`,`Long-term vision`,`Could Dued and other small robots coordinate, then connect into one larger machine? It’s a long-term engineering question, shown here as a concept animation.`]];_(5,`ERAATICS`,`<p class="brand-line">Engineering <em>companionship</em></p>
  <p class="brand-story">We’re an Indian robotics venture developing Dued as a personal AI companion concept. Our first proposed build combines an offline timer, a button and one head movement. Personal memory and coordinated robots are longer-term research directions.</p>
  <div id="directions" role="group" aria-label="Explore our research directions">
    ${y.map(([e],t)=>`<button aria-pressed="${t===0}" aria-controls="direction-${t}">${e}</button>`).join(`<span aria-hidden="true">/</span>`)}
  </div>
  <div class="direction-copy" aria-live="polite">
    ${y.map(([,e,t],n)=>`<div id="direction-${n}" aria-hidden="${n!==0}"><small>${e}</small><p>${t}</p></div>`).join(``)}
  </div>`,`<small class="model-caption">Concept render</small>`,`render white`,145);var b=d(`#directions button`);b.forEach((e,t)=>{e.onclick=()=>{b.forEach((e,n)=>{e.setAttribute(`aria-pressed`,t===n),u(`#direction-`+n).setAttribute(`aria-hidden`,t!==n)})}}),_(6,`What if they could<br><em>work together?</em>`,`<p>Our long-term vision is for Dued and a family of small robots to share signals, coordinate and physically join into a larger form. The sequence is a concept animation; the system is not built.</p><small>Modular robotics · Long-term concept</small>`,`<div class="relay"><small>Long-term concept</small><h3 id="vision-phase">Individual units</h3></div><small class="fallback-caption">Static concept view</small>`,`render white`,390),_(7,`Dued’s First<br>Prototype Launch<br><em>31 March 2027</em>`,`<small class="round">Target launch</small>
  <div class="closing-actions">
    <button id="open-terms" class="action" aria-haspopup="dialog" aria-describedby="code-help">View funding proposal &amp; roadmap <span aria-hidden="true">→</span></button>
    <div id="code-help">Explore the proposal or <a id="contact" href="mailto:priyanshbisht@gmail.com?subject=ERAATICS%20investor%20enquiry">contact Priyansh ↗</a></div>
  </div>`,``,`render`),u(`#investment`).insertAdjacentHTML(`beforeend`,`<span id="conversation" aria-hidden="true"></span>`);var x,S=u(`#scene`);S.classList.add(`fallback`);var C=()=>l(async()=>{let{studio:e}=await import(`./robot-C-Xv4K8D.js`);return{studio:e}},[]).then(({studio:e})=>{x=e(S),S.classList.remove(`fallback`),M=k=!0,W()}).catch(()=>{S.classList.add(`fallback`)});requestAnimationFrame(()=>setTimeout(C,80));var w=d(`section`),T=u(`#scene`),E=u(`header`),D=e=>Math.max(0,Math.min(1,e)),O=0,k=!0,A=null,j=0,M=!0,N=matchMedia(`(max-width: 800px) and (orientation: portrait), (min-width: 801px) and (max-aspect-ratio: 4/5)`);function P(){M=k=!0,W()}for(let e of[`scroll`,`resize`,`pageshow`])addEventListener(e,P,{passive:!0});p.addEventListener(`change`,P);var F=new ResizeObserver(P);w.forEach(e=>{F.observe(e),F.observe(e.firstElementChild),F.observe(e.querySelector(`article`))});var I=u(`#chapterSplash`),L=I.querySelector(`strong`),R=matchMedia(`(max-width: 800px), (pointer: coarse) and (max-height: 600px)`),z;R.addEventListener(`change`,()=>I.classList.remove(`show`));function B(e){p.matches||R.matches||e<=1?I.classList.remove(`show`):(L.textContent=m[e-1],I.classList.toggle(`light`,w[e-1].classList.contains(`white`)),I.classList.remove(`show`),I.offsetWidth,I.classList.add(`show`),clearTimeout(z),z=setTimeout(()=>I.classList.remove(`show`),1350))}function V(e,t){k=!1;let n=innerHeight,r=w.map(e=>e.getBoundingClientRect()),i=Math.max(0,r.findIndex(e=>e.bottom>n*.5)),a=i+1,o=r.findIndex(e=>e.bottom>E.offsetHeight*.5),s=w[i],c=r[i],l=t?a===1?0:1:D(-c.top/Math.max(1,c.height-n));a!==O&&O!==0&&a===O+1&&B([`investment`,`vision`].includes(s.id)?0:a),O=a,E.classList.toggle(`light`,w[Math.max(0,o)].classList.contains(`white`)),u(`#progress`).style.transform=`scaleX(`+D(scrollY/Math.max(1,document.documentElement.scrollHeight-n))+`)`;let d=t?0:D(-r[0].top/Math.max(1,r[0].height-n)),p=t?0:D((d-.34)/.32),m=u(`#arrival h1`),g=u(`#arrival h2`),_=p>=.5,v=1-.18*Math.sin(Math.PI*p);m.style.transform=`translateY(`+-8*p+`px)`,g.style.transform=`translateY(`+8*(1-p)+`px)`,m.style.opacity=_?`0`:String(v),g.style.opacity=t?`1`:_?String(v):`0`,g.setAttribute(`aria-hidden`,String(!t&&!_));let y=w[1].querySelector(`.portrait-track`).getBoundingClientRect(),b=D(e?-y.top/Math.max(1,y.height-n):-r[1].top/Math.max(1,r[1].height-n)),x=D((b-.12)/.65);w[1].style.setProperty(`--portrait-mix`,t?Number(b>=.5):x*x*(3-2*x));let S=h.indexOf(`vision`),C=h.indexOf(`investment`),M=h.indexOf(`assembly`),N=t?1:D(-r[S].top/Math.max(1,r[S].height-n));w[S].querySelector(`article`).style.opacity=t?1:1-D((N-.045)/.085),u(`.relay`).style.opacity=t?0:D((N-.09)/.07);let P=N<.34?`Individual units`:N<.82?`Align & connect`:`Connected concept`;u(`#vision-phase`).textContent!==P&&(u(`#vision-phase`).textContent=P);let F=(e&&i>M&&i<=C&&r[i-1].bottom>1?[i-1]:[i,i-1,i+1]).find(e=>w[e]?.classList.contains(`render`)&&r[e].top<n&&r[e].bottom>0);if(A=h[F],T.dataset.scene=A||``,w[S].classList.toggle(`covered`,A===`investment`),w[C].classList.toggle(`covered`,A!==`investment`),A){let a=w[F],o=a.firstElementChild;j=F===i?l:F>i?0:1,A===`investment`&&(j=t?1:D(1-2*r[C].top/n));let s=o.getBoundingClientRect(),c=e?s.bottom-n:A===`investment`?s.top:A===`vision`?Math.min(0,s.top):0;T.style.opacity=e&&F>=M&&F<C?D(r[F].bottom/(n*.22)):1,f.copyEnd=a.querySelector(`article`).getBoundingClientRect().bottom-c,T.style.transform=c?`translate3d(0,`+Math.round(c)+`px,0)`:`none`,T.classList.toggle(`day`,a.classList.contains(`white`))}}var H=0,U=0;function W(){!document.hidden&&!U&&(U=requestAnimationFrame(G))}function G(e){if(U=0,document.querySelector(`dialog[open]`))return;let t=N.matches,n=p.matches;k&&V(t,n);let r=t?1e3/24:1e3/30;A&&x&&(!n||M)&&(n||e-H>=r-1)&&(x(A,j,f,n?0:e/1e3,t,n),H=e,M=!1),A&&x&&!n&&W()}document.addEventListener(`close`,P,!0),document.addEventListener(`visibilitychange`,()=>{document.hidden&&U?(cancelAnimationFrame(U),U=0):document.hidden||P()});for(let e of[`click`,`keydown`,`pointermove`])document.addEventListener(e,()=>{M=!0,W()},{passive:!0});W(),u(`#contact`).title=`priyanshbisht@gmail.com`;var K=u(`dialog`),q=u(`nav`);u(`#scene`).addEventListener(`webglcontextlost`,()=>{x=null,u(`#scene`).classList.add(`fallback`)}),u(`#index`).onclick=()=>{d(`nav a`).forEach((e,t)=>t+1===O?e.setAttribute(`aria-current`,`location`):e.removeAttribute(`aria-current`)),q.hidden=!1,u(`dialog strong`).textContent=`Chapters`,K.showModal()},u(`#close`).onclick=()=>K.close(),q.onclick=()=>K.close(),K.addEventListener(`click`,e=>{e.target===K&&K.close()});var J,Y=u(`#sound`);Y.onclick=async function(){this.disabled=!0;try{let e=window.AudioContext||window.webkitAudioContext;if(!e)throw Error(`Audio unavailable`);if(J||=new e,this.getAttribute(`aria-pressed`)===`true`){await J.suspend(),this.setAttribute(`aria-pressed`,`false`),this.setAttribute(`aria-label`,`Sound off — click to turn on`);return}if(await J.resume(),!this.dataset.init){for(let e of[73.42,110,147.1,220.3]){let t=J.createOscillator(),n=J.createGain(),r=J.createOscillator(),i=J.createGain();t.frequency.value=e,n.gain.value=.019,r.frequency.value=e/1500,i.gain.value=.013,r.connect(i).connect(n.gain),t.connect(n).connect(J.destination),t.start(),r.start()}this.dataset.init=`1`}this.setAttribute(`aria-pressed`,`true`),this.setAttribute(`aria-label`,`Sound on — click to turn off`)}catch{this.setAttribute(`aria-pressed`,`false`),this.setAttribute(`aria-label`,`Sound unavailable in this browser`),this.title=`Sound unavailable in this browser`}finally{this.disabled=!1}},document.addEventListener(`visibilitychange`,()=>{document.hidden&&J&&Y.getAttribute(`aria-pressed`)===`true`&&(J.suspend().catch(()=>{}),Y.setAttribute(`aria-pressed`,`false`),Y.setAttribute(`aria-label`,`Sound off — click to turn on`))}),d(`.drag`).forEach(e=>{function t(t){f.rotation=Math.max(-Math.PI,Math.min(Math.PI,t)),e.setAttribute(`aria-valuenow`,Math.round(f.rotation*180/Math.PI))}let n;e.onpointerdown=t=>{n=t.clientX-f.rotation*100,e.setPointerCapture(t.pointerId)},e.onpointermove=r=>{e.hasPointerCapture(r.pointerId)&&t((r.clientX-n)/100)},e.onkeydown=e=>{[`ArrowLeft`,`ArrowRight`].includes(e.key)&&(e.preventDefault(),t(f.rotation+(e.key===`ArrowRight`?.24:-.24)))}});var X=d(`#systemsNav button`);X.forEach((e,t)=>{e.onclick=()=>{f.system=t,X.forEach((e,n)=>{e.setAttribute(`aria-pressed`,t===n),u(`#ability-`+n).setAttribute(`aria-hidden`,t!==n)})}}),(h.includes(location.hash.slice(1))||[`#conversation`,`#smaller-you`,`#india`,`#opportunity`].includes(location.hash))&&!scrollY&&requestAnimationFrame(()=>u(location.hash).scrollIntoView({behavior:`instant`}));var Z=document.createElement(`dialog`);Z.id=`comparison-notes`,Z.setAttribute(`aria-labelledby`,`comparison-title`),Z.innerHTML=`<div class="row"><strong id="comparison-title">Competitive landscape</strong><button>Close ×</button></div>
<p>Product descriptions from manufacturers and stores, reviewed December 2026. Listings and preorders do not establish sales or outcomes.</p>
${e.map(([e,t])=>`<h3>${e}</h3>${t.map(([e,t,n])=>`<div class="peer"><a href="${n}" target="_blank" rel="noopener">${e} ↗</a><span>${t}</span></div>`).join(``)}`).join(``)}`,document.body.append(Z),u(`#compare`).onclick=()=>{Z.showModal(),Z.scrollTop=0},Z.querySelector(`button`).onclick=()=>Z.close();var Q=document.createElement(`dialog`);Q.id=`investor-room`,Q.setAttribute(`aria-label`,`Funding proposal`),Q.innerHTML=`<div class="row"><strong>Funding proposal</strong><button id="dismiss" aria-label="Close proposal">Close ×</button></div>
<div id="terms"></div>`,document.body.append(Q);var $=u(`#terms`);u(`#open-terms`).onclick=async()=>{if(Q.showModal(),$.scrollTop=0,!$.querySelector(`.proposal`)){$.textContent=`Loading proposal…`;try{let{default:e}=await l(async()=>{let{default:e}=await import(`./proposal-l0EjykS6.js`);return{default:e}},[]);$.innerHTML=`<div class="proposal">
      <div class="proposal-head">
        <section class="proposal-stage">
          <small>Our current stage · Founder-reported</small>
          <h2>We have a mini lab. Next, a prototype</h2>
          <p>${e.currentStage}</p>
        </section>
        <section class="proposal-ask" aria-label="Proposed funding ask">
          <small>Our ask</small>
          <h2>${e.monthly.replace(/\s*\/\s*month$/i,``)}<span> / month</span></h2>
          <p>${e.period} <b>·</b> ${e.total} total</p>
          <div class="equity-offer"><strong>${e.equity}</strong><span>Proposed equity for the full six-month commitment</span></div>
        </section>
      </div>
      <p class="valuation-note">${e.valuation} This is an illustrative valuation on a post-money basis.</p>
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
        <div class="allocation-list">${e.allocation.map(e=>`<article><div><h4>${e.name}</h4><p>${e.output}</p><small>${e.quote}</small></div><strong>₹${e.amount.toLocaleString(`en-IN`)}</strong></article>`).join(``)}</div>
        <div class="allocation-total"><b>Planning total</b><strong>₹${e.allocation.reduce((e,t)=>e+t.amount,0).toLocaleString(`en-IN`)}</strong></div>
      </section>
      <section class="private-roadmap">
        <div class="roadmap-title"><div><small>IF FUNDED</small><h3>Six-month roadmap</h3></div><p>Proposed milestones · timing depends on relocation, parts and funding.</p></div>
        <div id="proposal-months" role="group" aria-label="Select a roadmap month">${e.roadmap.map(({month:e},t)=>`<button aria-pressed="${t===0}" aria-controls="proposal-step">${e.slice(0,3)}</button>`).join(``)}</div>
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
      <section class="funding-reporting"><h3>Monthly reporting</h3><p>${e.reporting}</p></section>
      <details class="proposal-details"><summary>Terms to agree</summary><p>${e.terms}</p></details>
    </div>`;let t=d(`#proposal-months button`);function n(n){t.forEach((e,t)=>e.setAttribute(`aria-pressed`,String(n===t)));let r=e.roadmap[n];u(`#proposal-step`).innerHTML=`<div class="roadmap-step"><small>${r.month}</small><div><h4>${r.title}</h4><p>${r.plan}</p></div><div class="roadmap-check"><small>Expected output</small><p>${r.output}</p><small>Evaluation</small><p>${r.check}</p><small>Dependency</small><p>${r.dependency}</p></div></div>`}t.forEach((e,t)=>e.onclick=()=>n(t)),n(0),$.scrollTop=0}catch{$.textContent=`The proposal could not be loaded. Please try again.`}}},u(`#dismiss`).onclick=()=>Q.close(),Q.addEventListener(`click`,e=>{e.target===Q&&Q.close()}),function(){let e=document.createElement(`dialog`);e.id=`project-notes`,e.setAttribute(`aria-labelledby`,`notes-label`),e.innerHTML=`<div class="notes-header"><strong id="notes-label"></strong><button type="button" aria-label="Close details">Close ×</button></div><div class="notes-body"></div>`,document.body.append(e);let r=e.querySelector(`.notes-body`),i=e.querySelector(`#notes-label`);document.querySelectorAll(`[data-notes]`).forEach(a=>{a.addEventListener(`click`,()=>{let o=a.dataset.notes===`founder`;i.textContent=o?`Founder journey & team`:`Proposed design`,r.innerHTML=o?t:n,r.scrollTop=0,e.showModal()})}),e.querySelector(`.notes-header button`).onclick=()=>e.close(),e.addEventListener(`click`,t=>{t.target===e&&e.close();let n=t.target.closest(`[data-jump]`);if(n){let e=r.querySelector(`#note-`+n.dataset.jump);r.scrollTop+=e.getBoundingClientRect().top-r.getBoundingClientRect().top-12}})}();