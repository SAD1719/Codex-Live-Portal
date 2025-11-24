const starCanvas = document.getElementById('starfield');
const starCtx = starCanvas.getContext('2d');
const stars = [];
const STAR_COUNT = 180;
let animationFrameId = null;

function resizeStarCanvas() {
  starCanvas.width = window.innerWidth;
  starCanvas.height = window.innerHeight;
}

function createStar() {
  const speed = Math.random() * 0.4 + 0.05;
  return {
    x: Math.random() * starCanvas.width,
    y: Math.random() * starCanvas.height,
    radius: Math.random() * 1.3 + 0.2,
    speed,
    alpha: Math.random() * 0.6 + 0.2,
  };
}

function populateStars() {
  stars.length = 0;
  for (let i = 0; i < STAR_COUNT; i += 1) {
    stars.push(createStar());
  }
}

function updateStars() {
  for (const star of stars) {
    star.y += star.speed;
    if (star.y > starCanvas.height) {
      star.x = Math.random() * starCanvas.width;
      star.y = -star.radius;
      star.speed = Math.random() * 0.4 + 0.05;
      star.alpha = Math.random() * 0.6 + 0.2;
    }
  }
}

function drawStars() {
  starCtx.clearRect(0, 0, starCanvas.width, starCanvas.height);
  const gradient = starCtx.createLinearGradient(0, 0, 0, starCanvas.height);
  gradient.addColorStop(0, 'rgba(12, 15, 35, 0.8)');
  gradient.addColorStop(1, 'rgba(5, 6, 15, 0.95)');
  starCtx.fillStyle = gradient;
  starCtx.fillRect(0, 0, starCanvas.width, starCanvas.height);

  for (const star of stars) {
    starCtx.beginPath();
    starCtx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
    starCtx.fillStyle = `rgba(255, 255, 255, ${star.alpha})`;
    starCtx.fill();
  }
}

function animateStars() {
  updateStars();
  drawStars();
  animationFrameId = requestAnimationFrame(animateStars);
}

function initStarfield() {
  resizeStarCanvas();
  populateStars();
  animateStars();
}

// Constellation logic
const moduleDetailTitle = document.getElementById('module-detail-title');
const moduleDetailBody = document.getElementById('module-detail-body');
const moduleDetailLink = document.getElementById('module-detail-link');
const moduleButtons = document.querySelectorAll('.module-card');
const constellationCanvas = document.getElementById('constellation-canvas');
const constellationCtx = constellationCanvas ? constellationCanvas.getContext('2d') : null;
let activeModuleKey = null;

const modules = {
  'prime-ledger': {
    title: 'Prime Resonance Ledger',
    body: 'The resonance spine coordinating ledger harmonics and timestamp witnesses across the Codex.',
    link: 'Prime_Resonance_Ledger_FINAL copy.html',
  },
  'celestial-ledger': {
    title: 'Celestial Ledger',
    body: 'Orbital references that bind filings, verses, and observers to stellar alignment events.',
    link: 'CelestialLedger.csv',
  },
  'integration-map': {
    title: 'Integration Map',
    body: 'System-wide topology of active modules, notarized updates, and API bridge endpoints.',
    link: 'IntegrationMap.md',
  },
  'appendix-vault': {
    title: 'Appendix Signal Vault',
    body: 'Sealed appendix packets and witness placeholders awaiting custodial release instructions.',
    link: 'WitnessPlaceholders.md',
  },
  'proof-stack': {
    title: 'Living Proof Stack',
    body: 'Aggregated timestamps, notarized filings, and export-ready verification bundles.',
    link: 'Trust_Public_HashIndex_ScottAlanDygert.txt',
  },
  'ai-log': {
    title: 'AI Assist Log',
    body: 'Chronicle of Codex build interventions between human custodians and AI assistants.',
    link: 'AIAssist_Log.txt',
  },
};

const constellationNodes = [
  { key: 'prime-ledger', x: 120, y: 110, size: 12 },
  { key: 'celestial-ledger', x: 380, y: 90, size: 10 },
  { key: 'integration-map', x: 460, y: 220, size: 11 },
  { key: 'appendix-vault', x: 160, y: 270, size: 10 },
  { key: 'proof-stack', x: 280, y: 340, size: 13 },
  { key: 'ai-log', x: 70, y: 210, size: 9 },
];

const constellationLinks = [
  ['prime-ledger', 'celestial-ledger'],
  ['prime-ledger', 'integration-map'],
  ['prime-ledger', 'proof-stack'],
  ['appendix-vault', 'proof-stack'],
  ['ai-log', 'prime-ledger'],
  ['ai-log', 'appendix-vault'],
];

function drawConstellation(activeKey) {
  if (!constellationCtx || !constellationCanvas) return;

  constellationCtx.clearRect(0, 0, constellationCanvas.width, constellationCanvas.height);

  // background glow
  const gradient = constellationCtx.createRadialGradient(
    constellationCanvas.width / 2,
    constellationCanvas.height / 2,
    60,
    constellationCanvas.width / 2,
    constellationCanvas.height / 2,
    300,
  );
  gradient.addColorStop(0, 'rgba(80, 92, 200, 0.35)');
  gradient.addColorStop(1, 'rgba(8, 10, 28, 0.05)');
  constellationCtx.fillStyle = gradient;
  constellationCtx.fillRect(0, 0, constellationCanvas.width, constellationCanvas.height);

  // draw links
  constellationCtx.lineWidth = 1.4;
  constellationCtx.strokeStyle = 'rgba(120, 140, 255, 0.4)';
  constellationCtx.beginPath();
  for (const [fromKey, toKey] of constellationLinks) {
    const fromNode = constellationNodes.find((node) => node.key === fromKey);
    const toNode = constellationNodes.find((node) => node.key === toKey);
    if (!fromNode || !toNode) continue;
    constellationCtx.moveTo(fromNode.x, fromNode.y);
    constellationCtx.lineTo(toNode.x, toNode.y);
  }
  constellationCtx.stroke();

  // draw nodes
  for (const node of constellationNodes) {
    const isActive = node.key === activeKey;
    const radius = node.size + (isActive ? 4 : 0);
    constellationCtx.beginPath();
    constellationCtx.arc(node.x, node.y, radius, 0, Math.PI * 2);
    constellationCtx.fillStyle = isActive ? 'rgba(108, 123, 255, 0.9)' : 'rgba(108, 123, 255, 0.55)';
    constellationCtx.fill();

    if (isActive) {
      constellationCtx.beginPath();
      constellationCtx.arc(node.x, node.y, radius + 8, 0, Math.PI * 2);
      constellationCtx.strokeStyle = 'rgba(108, 255, 206, 0.35)';
      constellationCtx.lineWidth = 2;
      constellationCtx.stroke();
    }
  }
}

function setActiveModule(key) {
  if (!moduleDetailTitle || !moduleDetailBody || !moduleDetailLink || !constellationCtx) {
    return;
  }

  const module = modules[key];
  if (!module) return;

  activeModuleKey = key;

  moduleButtons.forEach((button) => {
    const pressed = button.dataset.key === key ? 'true' : 'false';
    button.setAttribute('aria-pressed', pressed);
  });

  moduleDetailTitle.textContent = module.title;
  moduleDetailBody.textContent = module.body;
  if (module.link) {
    moduleDetailLink.hidden = false;
    moduleDetailLink.href = module.link;
    moduleDetailLink.textContent = 'Open ' + module.title;
    moduleDetailLink.target = '_blank';
    moduleDetailLink.rel = 'noopener noreferrer';
  } else {
    moduleDetailLink.hidden = true;
    moduleDetailLink.removeAttribute('href');
    moduleDetailLink.removeAttribute('target');
    moduleDetailLink.removeAttribute('rel');
  }

  drawConstellation(key);
}

moduleButtons.forEach((button) => {
  button.addEventListener('click', () => setActiveModule(button.dataset.key));
  button.addEventListener('keyup', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      setActiveModule(button.dataset.key);
    }
  });
});

// Observation stream controls
const observationArticles = Array.from(document.querySelectorAll('.observation'));
const streamButtons = document.querySelectorAll('.stream-controls [data-action]');
let observationIndex = 0;
let isPaused = false;
let observationInterval = null;

function setActiveObservation(index) {
  const count = observationArticles.length;
  if (!count) return;

  observationArticles.forEach((article, i) => {
    article.classList.toggle('active', i === index);
  });
  observationIndex = index % count;
}

function nextObservation(step = 1) {
  const count = observationArticles.length;
  if (!count) return;
  const nextIndex = (observationIndex + step + count) % count;
  setActiveObservation(nextIndex);
}

function startObservationRotation() {
  if (observationArticles.length <= 1) return;
  observationInterval = setInterval(() => {
    if (!isPaused) {
      nextObservation(1);
    }
  }, 7000);
}

streamButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const action = button.dataset.action;
    if (action === 'next') {
      nextObservation(1);
    } else if (action === 'previous') {
      nextObservation(-1);
    } else if (action === 'pause') {
      isPaused = !isPaused;
      button.textContent = isPaused ? 'Resume' : 'Pause';
      button.setAttribute('aria-pressed', String(isPaused));
    }
  });
});

function init() {
  initStarfield();
  drawConstellation();
  setActiveModule('prime-ledger');
  setActiveObservation(0);
  startObservationRotation();
}

window.addEventListener('resize', () => {
  resizeStarCanvas();
  populateStars();
  if (!animationFrameId) {
    animateStars();
  }
  drawConstellation(activeModuleKey);
});

document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    if (animationFrameId) {
      cancelAnimationFrame(animationFrameId);
      animationFrameId = null;
    }
  } else {
    if (!animationFrameId) {
      animateStars();
    }
  }
});

window.addEventListener('load', init);
