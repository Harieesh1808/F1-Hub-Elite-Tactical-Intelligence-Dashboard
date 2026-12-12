/* ================================================================
   F1 HUB — Fan Zone: Combined JS
   Ported from Fan Zone Module
   Self-contained — no module imports.
   ================================================================ */
(function() {
"use strict";

/* ── Utility ── */
function scrollToContent(el) {
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

/* ── Fan Zone Logic ── */
function initFanzone() {
  initHeroCanvas();
  initCollapsibleRules();
  initScrollAnimations();
  initReactionTimer();
  initQuiz();
  // Helmet gallery removed
  initRadioMoments();
  initApexChallenge();
  initDreamTeam();
}

function initCollapsibleRules() {
  document.querySelectorAll('.rule-note-header').forEach(header => {
    header.addEventListener('click', () => {
      const parent = header.closest('.fz-rule-note');
      parent.classList.toggle('collapsed');
    });
  });
}

function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.fz-entrance').forEach(el => observer.observe(el));
}

function initHeroCanvas() {
  const canvas = document.getElementById('hero-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  
  function resize() {
    canvas.width = canvas.parentElement.clientWidth;
    canvas.height = canvas.parentElement.clientHeight;
  }
  window.addEventListener('resize', resize);
  resize();

  const particles = Array.from({length: 80}, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 2 + 1,
    color: Math.random() > 0.6 ? '#E8002D' : '#E8E6E1',
    speed: Math.random() * 0.4 + 0.1,
    opacity: Math.random() * 0.6 + 0.2
  }));

  function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.globalAlpha = p.opacity;
      ctx.fill();
      p.y -= p.speed;
      if (p.y < 0) p.y = canvas.height;
    });
    ctx.globalAlpha = 1;
    requestAnimationFrame(animateParticles);
  }
  animateParticles();
}

function initReactionTimer() {
  const btn = document.getElementById('reaction-btn');
  const lights = document.querySelectorAll('.light');
  const panel = document.querySelector('.reaction-lights');
  const timeDisplay = document.getElementById('reaction-time');
  const bestDisplay = document.getElementById('reaction-best');
  const ratingDisplay = document.getElementById('reaction-rating');
  if (!btn) return;

  let state = 'idle';
  let startTime;
  let timeoutIds = [];
  
  let bestTime = localStorage.getItem('f1_reaction_best') || Infinity;
  if (bestTime !== Infinity) bestDisplay.textContent = (bestTime / 1000).toFixed(3) + 's';

  const ratings = [
    { max: 150, label: 'WORLD CHAMPION', color: '#FFD700' },
    { max: 200, label: 'PRO DRIVER', color: '#39B54A' },
    { max: 300, label: 'SOLID ENGINEER', color: '#00A0E6' },
    { max: 500, label: 'MIDFIELD PACE', color: '#FF8000' },
    { max: Infinity, label: 'BACKMARKER', color: '#888' }
  ];

  btn.addEventListener('click', () => {
    if (state === 'idle' || state === 'waiting') {
      startSequence();
    } else if (state === 'sequence') {
      jumpStart();
    } else if (state === 'ready') {
      recordTime();
    }
  });

  function startSequence() {
    state = 'sequence';
    btn.textContent = 'WAITING...';
    btn.className = 'fz-btn waiting';
    timeDisplay.textContent = '0.000s';
    ratingDisplay.textContent = '-';
    ratingDisplay.style.color = '';
    lights.forEach(l => l.classList.remove('on'));
    panel.classList.remove('lights-out');
    
    timeoutIds.forEach(clearTimeout);
    timeoutIds = [];

    for (let i = 0; i < 5; i++) {
      timeoutIds.push(setTimeout(() => {
        lights[i].classList.add('on');
      }, (i + 1) * 1000));
    }

    timeoutIds.push(setTimeout(() => {
      lights.forEach(l => l.classList.remove('on'));
      panel.classList.add('lights-out');
      setTimeout(() => panel.classList.remove('lights-out'), 100);
      
      state = 'ready';
      startTime = performance.now();
      btn.textContent = 'NOW!';
      btn.className = 'fz-btn now';
    }, 5000 + Math.random() * 3000));
  }

  function jumpStart() {
    state = 'waiting';
    timeoutIds.forEach(clearTimeout);
    lights.forEach(l => l.classList.remove('on'));
    timeDisplay.textContent = 'JUMP START';
    ratingDisplay.textContent = '+0.300s penalty';
    ratingDisplay.style.color = '#E8002D';
    btn.textContent = 'TRY AGAIN';
    btn.className = 'fz-btn';
  }

  function recordTime() {
    const endTime = performance.now();
    const time = endTime - startTime;
    state = 'waiting';
    
    btn.textContent = 'TRY AGAIN';
    btn.className = 'fz-btn';

    timeDisplay.textContent = (time / 1000).toFixed(3) + 's';
    
    if (time < bestTime) {
      bestTime = time;
      localStorage.setItem('f1_reaction_best', bestTime);
      bestDisplay.textContent = (bestTime / 1000).toFixed(3) + 's';
    }

    const rating = ratings.find(r => time <= r.max);
    ratingDisplay.textContent = rating.label;
    ratingDisplay.style.color = rating.color;
  }
}

const quizQuestions = [
  {
    q: "Who holds the record for most F1 World Championships?",
    options: ["Michael Schumacher", "Lewis Hamilton", "Ayrton Senna", "Sebastian Vettel"],
    answer: 1,
    fact: "Lewis Hamilton won his 8th title in 2024, breaking Schumacher's record of 7."
  },
  {
    q: "Which circuit is known as 'The Temple of Speed'?",
    options: ["Silverstone", "Monaco", "Monza", "Spa"],
    answer: 2,
    fact: "Monza in Italy has hosted F1 since 1950 and is famous for its high-speed layout."
  },
  {
    q: "What does DRS stand for?",
    options: ["Drag Reduction System", "Driver Response Signal", "Dynamic Race Speed", "Dual Rear Spoiler"],
    answer: 0,
    fact: "DRS opens the rear wing flap to reduce drag on straights, replaced by Overtake mode in 2026."
  },
  {
    q: "Which team has won the most Constructors Championships?",
    options: ["Red Bull", "McLaren", "Williams", "Ferrari"],
    answer: 3,
    fact: "Ferrari has won 16 Constructors Championships, the most in F1 history."
  },
  {
    q: "In what year did Max Verstappen win his first F1 title?",
    options: ["2020", "2021", "2022", "2023"],
    answer: 1,
    fact: "Verstappen clinched his first title in controversial circumstances at the 2021 Abu Dhabi GP."
  },
  {
    q: "What is the shortest circuit on the 2026 F1 calendar?",
    options: ["Monaco", "Bahrain", "Singapore", "Hungary"],
    answer: 0,
    fact: "Monaco at 3.337km is the shortest circuit, yet one of the most prestigious."
  },
  {
    q: "Which new manufacturer joined F1 in 2026?",
    options: ["Porsche", "Audi", "BMW", "Toyota"],
    answer: 1,
    fact: "Audi took over the Sauber entry, marking their debut as a full works F1 constructor."
  },
  {
    q: "What replaced MGU-H in 2026 power units?",
    options: ["Bigger battery", "Turbo override", "Enhanced MGU-K", "Hydrogen cell"],
    answer: 2,
    fact: "The 2026 regs scrapped MGU-H, replacing it with a far more powerful MGU-K delivering 50% of total power."
  },
  {
    q: "Who was the youngest F1 race winner ever?",
    options: ["Max Verstappen", "Sebastian Vettel", "Fernando Alonso", "Lando Norris"],
    answer: 0,
    fact: "Verstappen won the 2016 Spanish GP aged 18 years and 228 days — still the record."
  },
  {
    q: "What is the name of Aston Martin's 2026 car?",
    options: ["AMR25", "AMR26", "AM-RB001", "Valkyrie"],
    answer: 1,
    fact: "The AMR26 is Aston Martin's 2026 challenger, powered by Honda's new RA626H power unit."
  }
];

function initQuiz() {
  let currentQ = 0;
  let score = 0;
  let hasAnswered = false;
  
  const qContainer = document.getElementById('quiz-question-container');
  const qEl = document.getElementById('quiz-question');
  const optEl = document.getElementById('quiz-options');
  const feedbackEl = document.getElementById('quiz-feedback');
  const factEl = document.getElementById('quiz-fact');
  const nextBtn = document.getElementById('quiz-next-btn');
  const endEl = document.getElementById('quiz-end');
  const progressText = document.getElementById('quiz-progress');
  const scoreText = document.getElementById('quiz-score');
  const fill = document.getElementById('quiz-progress-fill');
  
  if (!qEl) return;

  function loadQuestion() {
    hasAnswered = false;
    const q = quizQuestions[currentQ];
    qEl.textContent = q.q;
    optEl.innerHTML = '';
    
    q.options.forEach((opt, index) => {
      const btn = document.createElement('button');
      btn.className = 'quiz-option';
      btn.innerHTML = `<span class="opt-letter">${String.fromCharCode(65 + index)}</span> ${opt}`;
      btn.onclick = () => selectAnswer(index, btn);
      optEl.appendChild(btn);
    });
    
    feedbackEl.style.display = 'none';
    progressText.textContent = `QUESTION ${currentQ + 1} OF ${quizQuestions.length}`;
    scoreText.textContent = `SCORE: ${score}/${currentQ}`;
    fill.style.width = `${((currentQ) / quizQuestions.length) * 100}%`;
  }

  function selectAnswer(selectedIndex, btn) {
    if (hasAnswered) return;
    hasAnswered = true;

    const buttons = optEl.querySelectorAll('button');
    buttons.forEach(b => b.disabled = true);
    
    const q = quizQuestions[currentQ];
    if (selectedIndex === q.answer) {
      btn.classList.add('correct');
      btn.innerHTML += ' <span style="margin-left:auto">✓</span>';
      score++;
    } else {
      btn.classList.add('wrong');
      btn.innerHTML += ' <span style="margin-left:auto">✗</span>';
      buttons[q.answer].classList.add('correct');
    }
    
    scoreText.textContent = `SCORE: ${score}/${currentQ + 1}`;
    factEl.textContent = q.fact;
    feedbackEl.style.display = 'flex';
  }

  document.addEventListener('keydown', (e) => {
    if (!hasAnswered && e.key >= '1' && e.key <= '4') {
      const idx = parseInt(e.key) - 1;
      const btns = optEl.querySelectorAll('button');
      if (btns[idx]) selectAnswer(idx, btns[idx]);
    }
  });

  nextBtn.onclick = () => {
    currentQ++;
    if (currentQ < quizQuestions.length) {
      loadQuestion();
    } else {
      showEnd();
    }
  };

  function showEnd() {
    qContainer.style.display = 'none';
    feedbackEl.style.display = 'none';
    endEl.style.display = 'block';
    fill.style.width = '100%';
    
    const finalScore = document.getElementById('quiz-final-score');
    document.querySelector('#quiz-end h3').textContent = `${score}/${quizQuestions.length}`;
    
    if (score === 10) finalScore.textContent = 'FLAWLESS VICTORY! You know your F1 inside out.';
    else if (score >= 7) finalScore.textContent = 'PODIUM FINISH! Great knowledge.';
    else if (score >= 4) finalScore.textContent = 'IN THE POINTS! A solid midfield performance.';
    else finalScore.textContent = 'OUT IN Q1. Time to brush up on your F1 facts!';
  }

  document.getElementById('quiz-restart-btn').onclick = () => {
    currentQ = 0;
    score = 0;
    qContainer.style.display = 'block';
    endEl.style.display = 'none';
    loadQuestion();
  };

  loadQuestion();
}

function initHelmetGallery() {
  const grid = document.getElementById('helmets-grid');
  const filterStrip = document.getElementById('helmet-filter-strip');
  if (!grid) return;
  
  const drivers = [
    { name: "VER", team: "redbull", teamColor: "#3671C6" }, { name: "HAD", team: "redbull", teamColor: "#3671C6" },
    { name: "NOR", team: "mclaren", teamColor: "#FF8000" }, { name: "PIA", team: "mclaren", teamColor: "#FF8000" },
    { name: "LEC", team: "ferrari", teamColor: "#E8002D" }, { name: "HAM", team: "ferrari", teamColor: "#E8002D" },
    { name: "RUS", team: "mercedes", teamColor: "#00D2BE" }, { name: "ANT", team: "mercedes", teamColor: "#00D2BE" },
    { name: "ALO", team: "astonmartin", teamColor: "#229971" }, { name: "STR", team: "astonmartin", teamColor: "#229971" },
    { name: "GAS", team: "alpine", teamColor: "#FF87BC" }, { name: "COL", team: "alpine", teamColor: "#FF87BC" },
    { name: "SAI", team: "williams", teamColor: "#64C4FF" }, { name: "ALB", team: "williams", teamColor: "#64C4FF" },
    { name: "LAW", team: "racingbulls", teamColor: "#6692FF" }, { name: "LIN", team: "racingbulls", teamColor: "#6692FF" },
    { name: "OCO", team: "haas", teamColor: "#B6BABD" }, { name: "BEA", team: "haas", teamColor: "#B6BABD" },
    { name: "HUL", team: "audi", teamColor: "#F50537" }, { name: "BOR", team: "audi", teamColor: "#F50537" },
    { name: "BOT", team: "cadillac", teamColor: "#FFB81C" }, { name: "PER", team: "cadillac", teamColor: "#FFB81C" }
  ];

  grid.innerHTML = drivers.map(d => `
    <div class="helmet-wrapper" data-team="${d.team}">
      <div class="helmet" style="--team-color: ${d.teamColor}"></div>
      <span class="helmet-driver">${d.name}</span>
    </div>
  `).join('');

  // Setup filters
  const uniqueTeams = [...new Set(drivers.map(d => d.team))];
  filterStrip.innerHTML = `<button class="h-filter-btn active" data-filter="all">ALL</button>` + 
    uniqueTeams.map(t => {
      const color = drivers.find(d => d.team === t).teamColor;
      return `<button class="h-filter-btn" data-filter="${t}" style="--team-color: ${color}">${t.toUpperCase()}</button>`;
    }).join('');

  const filterBtns = filterStrip.querySelectorAll('.h-filter-btn');
  const wrappers = grid.querySelectorAll('.helmet-wrapper');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;

      wrappers.forEach(w => {
        if (filter === 'all' || w.dataset.team === filter) {
          w.classList.remove('dimmed');
        } else {
          w.classList.add('dimmed');
        }
      });
    });
  });
}

const radioMomentsData = [
  { driver: "MAX VERSTAPPEN", team: "Red Bull", color: "#3671C6",
    race: "Brazilian GP 2022", quote: "THIS IS UNACCEPTABLE. THIS IS UNACCEPTABLE.",
    context: "Verstappen refusing team orders to let Perez past" },
  { driver: "LEWIS HAMILTON", team: "Mercedes", color: "#00D2BE",
    race: "Hungarian GP 2020", quote: "I STILL DON'T KNOW HOW I DID THAT LAP.",
    context: "After a stunning pole lap in wet conditions" },
  { driver: "LANDO NORRIS", team: "McLaren", color: "#FF8000",
    race: "Miami GP 2024", quote: "P1. WE ACTUALLY DID IT. YES YES YES!",
    context: "Norris taking his first F1 victory" },
  { driver: "CHARLES LECLERC", team: "Ferrari", color: "#E8002D",
    race: "Italian GP 2019", quote: "FOR THE TIFOSI. THIS ONE IS FOR THE TIFOSI.",
    context: "Leclerc winning at Monza for the first time" },
  { driver: "SEBASTIAN VETTEL", team: "Red Bull", color: "#3671C6",
    race: "Italian GP 2008", quote: "I'M CRYING. I DON'T KNOW WHAT TO SAY.",
    context: "Vettel winning his first F1 race aged 21" },
  { driver: "FERNANDO ALONSO", team: "Aston Martin", color: "#229971",
    race: "Bahrain GP 2023", quote: "I AM READY. LET'S GO. I AM READY.",
    context: "Alonso on magnificent podium charge in new Aston era" }
];

function initRadioMoments() {
  const grid = document.getElementById('radio-grid');
  if (!grid) return;

  grid.innerHTML = radioMomentsData.map((r, i) => `
    <div class="radio-card" id="radio-${i}" style="--team-color: ${r.color}">
      <div class="radio-header">
        <span class="radio-driver">${r.driver}</span>
        <span class="radio-race-pill">${r.race}</span>
      </div>
      <div class="quote-wrap">
        <span class="quote-mark">"</span>
        <div class="radio-quote-area">
          <button class="play-btn">▶</button>
          <div class="quote-text">...</div>
        </div>
      </div>
      <div class="waveform">
        ${Array(16).fill(0).map((_, j) => `<div class="wave-bar" style="animation-delay: ${Math.random() * -1}s"></div>`).join('')}
      </div>
      <div class="radio-context">${r.context}</div>
    </div>
  `).join('');

  document.querySelectorAll('.radio-card').forEach((card, index) => {
    card.addEventListener('click', () => {
      document.querySelectorAll('.radio-card').forEach(c => c.classList.remove('playing'));
      document.querySelectorAll('.quote-text').forEach(q => q.textContent = '...');
      
      card.classList.add('playing');
      const textEl = card.querySelector('.quote-text');
      textEl.textContent = '';
      
      const fullText = radioMomentsData[index].quote;
      let i = 0;
      const typeWriter = setInterval(() => {
        if (i < fullText.length) {
          textEl.textContent += fullText.charAt(i);
          i++;
        } else {
          clearInterval(typeWriter);
          setTimeout(() => {
            card.classList.remove('playing');
          }, 2000);
        }
      }, 40);
    });
  });
}

function initApexChallenge() {
  const btn = document.getElementById('apex-btn');
  const car = document.getElementById('apex-car');
  const result = document.getElementById('apex-result');
  const point = document.querySelector('.apex-point');
  if (!btn) return;

  let animating = false;
  let carPos = 0;
  let animId;

  btn.addEventListener('click', () => {
    if (!animating) {
      animating = true;
      carPos = 0;
      car.style.left = '0%';
      car.classList.remove('stopped');
      point.classList.remove('hit');
      result.textContent = '';
      result.className = 'apex-result';
      btn.textContent = 'BRAKE NOW';
      
      function step() {
        carPos += 0.8;
        car.style.left = carPos + '%';
        if (carPos > 100) {
          endGame(carPos);
        } else {
          animId = requestAnimationFrame(step);
        }
      }
      animId = requestAnimationFrame(step);
    } else {
      cancelAnimationFrame(animId);
      endGame(carPos);
    }
  });

  function endGame(pos) {
    animating = false;
    car.classList.add('stopped');
    btn.textContent = 'TRY AGAIN';
    result.classList.add('show');
    
    if (pos > 100) {
      result.innerHTML = '<span style="color:#E8002D">MISSED THE CORNER 💥</span>';
    } else if (pos >= 71 && pos <= 79) {
      result.innerHTML = '<span style="color:#39B54A;text-shadow:0 0 10px #39b54a">PERFECT APEX ⭐</span>';
      point.classList.add('hit');
    } else if (pos >= 60 && pos < 71) {
      result.innerHTML = '<span style="color:#00A0E6">GOOD BRAKING — CLOSE! 👏</span>';
    } else if (pos > 79 && pos <= 100) {
      result.innerHTML = '<span style="color:#FF8000">BRAKED TOO LATE 😬</span>';
    } else if (pos < 60) {
      result.innerHTML = '<span style="color:#FF8000">BRAKED TOO EARLY 🐢</span>';
    }
  }
}

function initDreamTeam() {
  const drivers = [
    {n:"Max Verstappen", t:"#3671C6"}, {n:"Lando Norris", t:"#FF8000"}, {n:"Charles Leclerc", t:"#E8002D"},
    {n:"Lewis Hamilton", t:"#E8002D"}, {n:"George Russell", t:"#00D2BE"}, {n:"Oscar Piastri", t:"#FF8000"},
    {n:"Fernando Alonso", t:"#229971"}, {n:"Kimi Antonelli", t:"#00D2BE"}, {n:"Carlos Sainz", t:"#64C4FF"}
  ];
  const constructors = [
    {n:"Red Bull", t:"#3671C6"}, {n:"McLaren", t:"#FF8000"}, {n:"Ferrari", t:"#E8002D"}, 
    {n:"Mercedes", t:"#00D2BE"}, {n:"Aston Martin", t:"#229971"}, {n:"Audi", t:"#F50537"},
    {n:"Cadillac", t:"#FFB81C"}
  ];
  
  const d1 = document.getElementById('dt-driver1');
  const d2 = document.getElementById('dt-driver2');
  const team = document.getElementById('dt-team');
  const pts = document.getElementById('dt-points');
  const rating = document.getElementById('dt-rating');
  const resultsCard = document.querySelector('.dream-results');

  if (!d1) return;

  drivers.forEach(d => {
    d1.add(new Option(d.n, d.n));
    d2.add(new Option(d.n, d.n));
  });
  constructors.forEach(t => team.add(new Option(t.n, t.n)));

  function applyTeamColor(selectEl, arr) {
    const val = selectEl.value;
    const item = arr.find(x => x.n === val);
    if (item) {
      selectEl.parentElement.style.borderTop = `3px solid ${item.t}`;
    } else {
      selectEl.parentElement.style.borderTop = 'none';
    }
  }

  function calculate() {
    applyTeamColor(d1, drivers);
    applyTeamColor(d2, drivers);
    applyTeamColor(team, constructors);

    if (!d1.value || !d2.value || !team.value) {
      resultsCard.classList.remove('show');
      return;
    }
    
    resultsCard.classList.add('show');

    const basePts = (drivers.findIndex(d=>d.n===d1.value) + 1) * 20 + 
                    (drivers.findIndex(d=>d.n===d2.value) + 1) * 20 + 
                    (constructors.findIndex(t=>t.n===team.value) + 1) * 50;
    const finalPts = 800 - Math.min(basePts, 700) + Math.floor(Math.random() * 50);
    
    pts.textContent = finalPts;
    
    if (finalPts > 600) {
      rating.innerHTML = '<span class="rating-CHAMPION">CHAMPIONSHIP CONTENDER</span>';
    } else if (finalPts > 400) {
      rating.innerHTML = '<span class="rating-PODIUM">PODIUM CHALLENGER</span>';
    } else if (finalPts > 200) {
      rating.innerHTML = '<span class="rating-MIDFIELD">MIDFIELD RUNNER</span>';
    } else {
      rating.innerHTML = '<span class="rating-BACKMARKER">BACKMARKER</span>';
    }
  }

  d1.addEventListener('change', calculate);
  d2.addEventListener('change', calculate);
  team.addEventListener('change', calculate);
}

document.addEventListener('DOMContentLoaded', initFanzone);
})();



