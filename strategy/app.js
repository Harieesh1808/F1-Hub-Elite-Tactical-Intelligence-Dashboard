/* ================================================================
   F1 HUB — Strategy War Room: Combined JS
   Ported from Strategy Module
   Self-contained — no module imports.
   ================================================================ */
(function() {
"use strict";

/* ── Utility ── */
function scrollToContent(el) {
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

/* ── Strategy Logic ── */
function initStrategy() {
  const section = document.getElementById('strategy');
  if (!section) return;

  section.innerHTML = `
    <div class="strat-main">
      
      <!-- 1. Tire Strategy -->
      <div class="strat-divider visible">
        <h2>Tire Strategy Evolution</h2>
        <div class="strat-divider-line"></div>
      </div>
      
      <div class="strat-card visible">
        <div class="strat-card-header">
          <h3>Degradation Curves</h3>
        </div>
        <div class="tire-selector-row">
          <div class="tire-btn active" data-tire="soft" style="--tire-color: #FFFFFF">
            <svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" fill="none" stroke="#FFFFFF" stroke-width="8"/><text x="50" y="58" fill="#FFFFFF" font-family="Bebas Neue" font-size="28" text-anchor="middle">SOFT</text></svg>
          </div>
          <div class="tire-btn" data-tire="medium" style="--tire-color: #FFD800">
            <svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" fill="none" stroke="#FFD800" stroke-width="8"/><text x="50" y="58" fill="#FFD800" font-family="Bebas Neue" font-size="28" text-anchor="middle">MED</text></svg>
          </div>
          <div class="tire-btn" data-tire="hard" style="--tire-color: #E8002D">
            <svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" fill="none" stroke="#E8002D" stroke-width="8"/><text x="50" y="58" fill="#E8002D" font-family="Bebas Neue" font-size="28" text-anchor="middle">HARD</text></svg>
          </div>
          <div class="tire-btn" data-tire="inter" style="--tire-color: #00D800">
            <svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" fill="none" stroke="#00D800" stroke-width="8"/><text x="50" y="58" fill="#00D800" font-family="Bebas Neue" font-size="28" text-anchor="middle">INT</text></svg>
          </div>
          <div class="tire-btn" data-tire="wet" style="--tire-color: #0080FF">
            <svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" fill="none" stroke="#0080FF" stroke-width="8"/><text x="50" y="58" fill="#0080FF" font-family="Bebas Neue" font-size="28" text-anchor="middle">WET</text></svg>
          </div>
        </div>
        <div class="tire-chart-area">
          <svg viewBox="0 0 800 350" preserveAspectRatio="xMidYMid meet">
            <!-- Grid -->
            <line x1="0" y1="50" x2="800" y2="50" stroke="rgba(255,255,255,0.05)"/>
            <line x1="0" y1="150" x2="800" y2="150" stroke="rgba(255,255,255,0.05)"/>
            <line x1="0" y1="250" x2="800" y2="250" stroke="rgba(255,255,255,0.05)"/>
            
            <!-- Pit Window -->
            <rect class="tire-pit-window" x="200" y="0" width="100" height="350" />
            
            <!-- Curve and Points -->
            <path id="tire-curve" class="svg-draw" d="M 0,300 Q 200,280 400,200 T 800,50" fill="none" stroke="#E8002D" stroke-width="3"/>
            <g id="tire-points"></g>
          </svg>
        </div>
        <div class="tire-stats-row">
          <div class="tire-stat"><div class="tv count-up" data-val="18">0</div><div class="tl">Laps Expected</div></div>
          <div class="tire-stat"><div class="tv count-up" data-val="1.2">0</div><div class="tl">Time Delta (s)</div></div>
          <div class="tire-stat"><div class="tv count-up" data-val="85">0</div><div class="tl">Grip Level (%)</div></div>
        </div>
      </div>

      <!-- 2. Pit Stop Simulator -->
      <div class="strat-divider visible">
        <h2>Pit Stop Simulator</h2>
        <div class="strat-divider-line"></div>
      </div>

      <div class="strat-card visible">
        <div class="strat-card-header">
          <h3>Interactive Simulation</h3>
        </div>
        <div class="pit-sim-container">
          <svg class="pit-box-svg" viewBox="0 0 800 300">
            <!-- Pit box lines -->
            <rect x="250" y="50" width="300" height="200" fill="none" stroke="rgba(255,255,255,0.1)" stroke-width="2"/>
            <!-- Car outline and Tires -->
            <g id="pit-car">
              <rect x="300" y="100" width="200" height="100" fill="#222" rx="10"/>
              <circle class="pit-tire" cx="330" cy="90" r="15" fill="#E8002D"/>
              <circle class="pit-tire" cx="470" cy="90" r="15" fill="#E8002D"/>
              <circle class="pit-tire" cx="330" cy="210" r="15" fill="#E8002D"/>
              <circle class="pit-tire" cx="470" cy="210" r="15" fill="#E8002D"/>
            </g>
            <!-- Crew (dots) -->
            <circle class="crew-member" cx="330" cy="60" r="6" fill="#C0C0B8"><title>Front Left Tire Mechanic</title></circle>
            <circle class="crew-member" cx="470" cy="60" r="6" fill="#C0C0B8"><title>Rear Left Tire Mechanic</title></circle>
            <circle class="crew-member" cx="330" cy="240" r="6" fill="#C0C0B8"><title>Front Right Tire Mechanic</title></circle>
            <circle class="crew-member" cx="470" cy="240" r="6" fill="#C0C0B8"><title>Rear Right Tire Mechanic</title></circle>
            <circle class="crew-member" cx="280" cy="150" r="6" fill="#C0C0B8"><title>Front Jack</title></circle>
            <circle class="crew-member" cx="520" cy="150" r="6" fill="#C0C0B8"><title>Rear Jack</title></circle>
          </svg>
          <div class="pit-play-wrap">
            <button class="pit-play-btn" id="pit-play">Play Simulation</button>
          </div>
          <div class="pit-controls">
            <div class="pit-timeline"><div class="pit-timeline-fill" id="pit-timeline-fill"></div></div>
            <div class="pit-time-display" id="pit-time">0.00s</div>
          </div>
          <div class="pit-roles">
            <div class="pit-role"><div class="pit-role-dot" style="background:#E8002D"></div><div class="pit-role-name">Tires Off</div><div class="pit-role-time">0.8s</div></div>
            <div class="pit-role"><div class="pit-role-dot" style="background:#27F4D2"></div><div class="pit-role-name">Tires On</div><div class="pit-role-time">1.2s</div></div>
            <div class="pit-role"><div class="pit-role-dot" style="background:#C0C0B8"></div><div class="pit-role-name">Front Jack</div><div class="pit-role-time">1.8s</div></div>
            <div class="pit-role"><div class="pit-role-dot" style="background:#C0C0B8"></div><div class="pit-role-name">Rear Jack</div><div class="pit-role-time">1.9s</div></div>
          </div>
        </div>
      </div>

      <!-- 3. Driver Skill Radar -->
      <div class="strat-divider visible">
        <h2>Driver Skill Matrix</h2>
        <div class="strat-divider-line"></div>
      </div>

      <div class="strat-card visible">
        <div class="strat-card-header">
          <h3>Attributes Comparison</h3>
        </div>
        <div class="radar-container">
          <div class="radar-chart-wrap">
            <svg viewBox="0 0 400 400" id="radar-svg">
              <polygon id="radar-poly-1" points="200,50 342,96 390,242 288,362 112,362 10,242 58,96" fill="rgba(232,0,45,0.2)" stroke="#E8002D" stroke-width="2"/>
              <polygon id="radar-poly-2" points="200,20 350,70 390,242 288,380 112,380 10,242 50,70" fill="rgba(39,244,210,0.2)" stroke="#27F4D2" stroke-width="2"/>
              <!-- Axis lines -->
              <line x1="200" y1="200" x2="200" y2="20" stroke="rgba(255,255,255,0.1)"/>
              <line x1="200" y1="200" x2="350" y2="70" stroke="rgba(255,255,255,0.1)"/>
              <line x1="200" y1="200" x2="390" y2="242" stroke="rgba(255,255,255,0.1)"/>
              <line x1="200" y1="200" x2="288" y2="380" stroke="rgba(255,255,255,0.1)"/>
              <line x1="200" y1="200" x2="112" y2="380" stroke="rgba(255,255,255,0.1)"/>
              <line x1="200" y1="200" x2="10" y2="242" stroke="rgba(255,255,255,0.1)"/>
              <line x1="200" y1="200" x2="50" y2="70" stroke="rgba(255,255,255,0.1)"/>
              
              <!-- Labels -->
              <text x="200" y="12" fill="#fff" font-size="11" font-family="Orbitron, sans-serif" font-weight="bold" text-anchor="middle">Qualifying</text>
              <text x="350" y="60" fill="#fff" font-size="11" font-family="Orbitron, sans-serif" font-weight="bold">Race Pace</text>
              <text x="390" y="242" fill="#fff" font-size="11" font-family="Orbitron, sans-serif" font-weight="bold">Tire Mgmt</text>
              <text x="290" y="390" fill="#fff" font-size="11" font-family="Orbitron, sans-serif" font-weight="bold">Overtaking</text>
              <text x="110" y="390" fill="#fff" font-size="11" font-family="Orbitron, sans-serif" font-weight="bold" text-anchor="end">Wet Weather</text>
              <text x="10" y="242" fill="#fff" font-size="11" font-family="Orbitron, sans-serif" font-weight="bold" text-anchor="end">Racecraft</text>
              <text x="50" y="60" fill="#fff" font-size="11" font-family="Orbitron, sans-serif" font-weight="bold" text-anchor="end">Consistency</text>
            </svg>
          </div>
          <div class="radar-controls">
            <select class="radar-select">
              <option>Charles Leclerc</option>
              <option>Lando Norris</option>
              <option>George Russell</option>
            </select>
            <select class="radar-select">
              <option>Max Verstappen</option>
              <option>Lewis Hamilton</option>
              <option>Carlos Sainz</option>
            </select>
            <div class="radar-legend">
              <div class="radar-legend-item"><div class="radar-legend-dot" style="background:#E8002D"></div> Driver 1</div>
              <div class="radar-legend-item"><div class="radar-legend-dot" style="background:#27F4D2"></div> Driver 2</div>
            </div>
          </div>
        </div>
      </div>
      
      <!-- 4. Championship Trajectory -->
      <div class="strat-divider visible">
        <h2>Championship Trajectory</h2>
        <div class="strat-divider-line"></div>
      </div>
      
      <div class="strat-card visible">
        <div class="strat-card-header">
          <h3>Projected Outcomes</h3>
        </div>
        <div class="champ-controls">
          <button class="champ-scenario-btn active">Optimistic</button>
          <button class="champ-scenario-btn">Realistic</button>
          <button class="champ-scenario-btn">Pessimistic</button>
        </div>
        <div class="champ-chart-wrap">
          <svg viewBox="0 0 800 380" preserveAspectRatio="xMidYMid meet">
            <line x1="0" y1="100" x2="800" y2="100" stroke="rgba(255,255,255,0.05)"/>
            <line x1="0" y1="200" x2="800" y2="200" stroke="rgba(255,255,255,0.05)"/>
            <line x1="0" y1="300" x2="800" y2="300" stroke="rgba(255,255,255,0.05)"/>
            
            <!-- Y Axis Labels -->
            <text x="10" y="45" fill="rgba(255,255,255,0.3)" font-size="12" font-family="Inter">400 pts</text>
            <text x="10" y="145" fill="rgba(255,255,255,0.3)" font-size="12" font-family="Inter">300 pts</text>
            <text x="10" y="245" fill="rgba(255,255,255,0.3)" font-size="12" font-family="Inter">200 pts</text>
            
            <!-- X Axis Labels -->
            <text x="100" y="375" fill="rgba(255,255,255,0.3)" font-size="12" font-family="Inter">Race 5</text>
            <text x="300" y="375" fill="rgba(255,255,255,0.3)" font-size="12" font-family="Inter">Race 10</text>
            <text x="500" y="375" fill="rgba(255,255,255,0.3)" font-size="12" font-family="Inter">Race 15</text>
            <text x="700" y="375" fill="rgba(255,255,255,0.3)" font-size="12" font-family="Inter">Race 20</text>
            
            <path class="svg-draw" d="M 0,350 L 100,320 L 200,280 L 300,250 L 400,200 L 500,150 L 600,100 L 700,50 L 800,10" fill="none" stroke="#E8002D" stroke-width="3"/>
            <path class="svg-draw" d="M 0,360 L 100,330 L 200,310 L 300,290 L 400,260 L 500,220 L 600,190 L 700,150 L 800,120" fill="none" stroke="#27F4D2" stroke-width="3"/>
          </svg>
        </div>
      </div>
      
      <!-- 5. Lap Breakdown -->
      <div class="strat-divider visible">
        <h2>Lap-by-Lap Breakdown</h2>
        <div class="strat-divider-line"></div>
      </div>
      
      <div class="strat-card visible">
        <div class="strat-card-header">
          <h3>Race Events Timeline</h3>
        </div>
        <div class="lap-timeline-wrap">
          <div class="lap-timeline" id="lap-timeline">
            <!-- Generated via JS -->
          </div>
        </div>
      </div>
      
      <!-- 6. Fuel & Energy -->
      <div class="strat-divider visible">
        <h2>Fuel & Energy</h2>
        <div class="strat-divider-line"></div>
      </div>
      
      <div class="strat-grid strat-grid-2">
        <div class="strat-card visible">
          <div class="strat-card-header">
            <h3>Fuel Depletion</h3>
          </div>
          <svg class="fuel-tank-svg" viewBox="0 0 200 200">
            <defs>
              <clipPath id="fuelClip">
                <rect id="fuel-clip-rect" x="0" y="20" width="200" height="180" />
              </clipPath>
            </defs>
            <path d="M 50,20 L 150,20 L 160,180 L 40,180 Z" fill="none" stroke="rgba(255,255,255,0.2)" stroke-width="4"/>
            <path id="fuel-liquid" d="M 45,20 L 155,20 L 160,180 L 40,180 Z" fill="rgba(0,216,0,0.6)" clip-path="url(#fuelClip)"/>
            <text id="fuel-text" x="100" y="135" fill="#fff" font-size="24" font-family="Bebas Neue" text-anchor="middle">110.0 KG</text>
            <text id="fuel-level-text" x="100" y="160" fill="rgba(0,216,0,1)" font-size="14" font-family="Inter" text-anchor="middle" font-weight="bold">FULL</text>
          </svg>
          <div class="fuel-gauge"><div class="fuel-gauge-fill" id="fuel-gauge-bar" style="width: 100%;"></div></div>
        </div>
        <div class="strat-card visible">
          <div class="strat-card-header">
            <h3>ERS Deployment</h3>
          </div>
          <div class="power-mode-btns">
            <button class="pit-btn">Save</button>
            <button class="pit-btn active">Standard</button>
            <button class="pit-btn">Push</button>
          </div>
          <svg class="ers-flow-svg" viewBox="0 0 300 220">
            <rect x="100" y="100" width="100" height="60" fill="#222" stroke="#444"/>
            <text x="150" y="135" fill="#fff" font-size="16" text-anchor="middle">BATTERY</text>
            <path d="M 50,130 L 100,130" stroke="#00D800" stroke-width="4" stroke-dasharray="5 5" class="ers-anim-flow"/>
            <path d="M 200,130 L 250,130" stroke="#E8002D" stroke-width="4" stroke-dasharray="5 5" class="ers-anim-flow"/>
            <text x="40" y="135" fill="#00D800" font-size="12" text-anchor="end">MGU-K (Harvest)</text>
            <text x="260" y="135" fill="#E8002D" font-size="12">MGU-H (Deploy)</text>
          </svg>
        </div>
      </div>
      
      <!-- 7. Glossary -->
      <div class="strat-divider visible">
        <h2>Strategy Glossary</h2>
        <div class="strat-divider-line"></div>
      </div>
      
      <div class="glossary-grid">
        <div class="glossary-item">
          <div class="glossary-term">Undercut</div>
          <div class="glossary-def">Pitting earlier than a rival to use fresh tires' speed advantage to pass them when they pit later.</div>
          <div class="glossary-anim"><div style="height:2px;background:#E8002D;width:100%;margin-top:20px;"></div><div style="height:2px;background:#fff;width:60%;margin-top:10px;"></div></div>
        </div>
        <div class="glossary-item">
          <div class="glossary-term">Overcut</div>
          <div class="glossary-def">Staying out on older tires while a rival pits, using clear air to build a gap before pitting.</div>
          <div class="glossary-anim"><div style="height:2px;background:#E8002D;width:60%;margin-top:20px;"></div><div style="height:2px;background:#fff;width:100%;margin-top:10px;"></div></div>
        </div>
        <div class="glossary-item">
          <div class="glossary-term">Lift and Coast</div>
          <div class="glossary-def">Lifting off the throttle before the braking zone to save fuel and cool brakes, sacrificing top speed.</div>
          <div class="glossary-anim">
            <svg viewBox="0 0 200 60" width="100%" height="100%">
              <path d="M0,50 L100,50 L120,20 L180,20" stroke="#E8002D" stroke-width="2" fill="none" class="svg-draw" />
              <path d="M0,50 L100,50 L110,40 L180,40" stroke="#fff" stroke-width="2" fill="none" stroke-dasharray="4 4" class="svg-draw" style="animation-delay: 200ms;" />
              <text x="110" y="15" fill="#E8002D" font-size="10" font-family="Inter" opacity="0.8">Normal</text>
              <text x="110" y="55" fill="#fff" font-size="10" font-family="Inter" opacity="0.8">Lift & Coast</text>
            </svg>
          </div>
        </div>
      </div>
      
    </div>
  `;

  // Initialize scripts
  setTimeout(() => {
    initTireStrategy();
    initPitSimulator();
    initRadar();
    initChamp();
    initLapTimeline();
    initERS();
    initFuel();
    triggerAnimations();
  }, 50);
}

function initTireStrategy() {
  const btns = document.querySelectorAll('.tire-btn');
  const curve = document.getElementById('tire-curve');
  const pointsGroup = document.getElementById('tire-points');
  const colors = {
    'soft': '#FFFFFF',
    'medium': '#FFD800',
    'hard': '#E8002D',
    'inter': '#00D800',
    'wet': '#0080FF'
  };
  const paths = {
    'soft': 'M 0,300 Q 150,280 300,150 T 800,20',
    'medium': 'M 0,300 Q 250,290 500,200 T 800,100',
    'hard': 'M 0,300 Q 350,295 600,250 T 800,200',
    'inter': 'M 0,250 Q 200,200 400,100 T 800,0',
    'wet': 'M 0,200 Q 300,180 500,100 T 800,0'
  };
  const statVals = {
    'soft': ['18', '1.2', '85'],
    'medium': ['32', '0.8', '92'],
    'hard': ['45', '0.5', '95'],
    'inter': ['25', '2.5', '60'],
    'wet': ['40', '4.0', '40']
  };

  const pointData = {
    'soft': [{x: 100, y: 274}, {x: 300, y: 150}, {x: 500, y: 53}, {x: 700, y: 23}],
    'medium': [{x: 200, y: 279}, {x: 400, y: 233}, {x: 600, y: 164}, {x: 750, y: 107}],
    'hard': [{x: 250, y: 288}, {x: 500, y: 264}, {x: 650, y: 235}, {x: 750, y: 207}],
    'inter': [{x: 150, y: 205}, {x: 350, y: 124}, {x: 550, y: 39}, {x: 700, y: 6}],
    'wet': [{x: 200, y: 174}, {x: 400, y: 130}, {x: 600, y: 61}, {x: 750, y: 12}]
  };

  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      btns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const tire = btn.getAttribute('data-tire');
      curve.setAttribute('stroke', colors[tire]);
      curve.setAttribute('d', paths[tire]);
      curve.classList.remove('drawn');
      setTimeout(() => curve.classList.add('drawn'), 50);

      // Render Data Points
      pointsGroup.innerHTML = '';
      pointData[tire].forEach((p, idx) => {
        const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        circle.setAttribute('cx', p.x);
        circle.setAttribute('cy', p.y + 20);
        circle.setAttribute('r', '6');
        circle.setAttribute('stroke', colors[tire]);
        circle.classList.add('tire-data-point');
        circle.style.animationDelay = `${200 + idx * 150}ms`;
        pointsGroup.appendChild(circle);
      });

      // Update Hover/Active Color Variable
      btn.style.setProperty('--tire-color', colors[tire]);

      const stats = document.querySelectorAll('.tire-stat .tv');
      stats.forEach((st, i) => {
        st.textContent = statVals[tire][i];
        st.style.color = colors[tire];
      });
    });
  });
  
  // trigger initial
  if(btns[0]) btns[0].click();
}

function initPitSimulator() {
  const playBtn = document.getElementById('pit-play');
  const fill = document.getElementById('pit-timeline-fill');
  const timeDisp = document.getElementById('pit-time');
  const car = document.getElementById('pit-car');
  const tires = document.querySelectorAll('.pit-tire');
  const crew = document.querySelectorAll('.crew-member');
  let playing = false;
  let t = 0;

  playBtn.addEventListener('click', () => {
    if (playing) return;
    playing = true;
    t = 0;
    fill.style.width = '0%';
    
    // Reset classes
    car.classList.remove('leaving');
    car.classList.add('in-box');
    
    // Wait for car to arrive (0.6s)
    setTimeout(() => {
      crew.forEach(c => c.classList.add('active'));
      
      const interval = setInterval(() => {
        t += 0.05;
        timeDisp.textContent = t.toFixed(2) + 's';
        fill.style.width = Math.min((t / 2.5) * 100, 100) + '%';
        
        // At 1s: Tires change color
        if (t > 1.0 && t < 1.1) {
           tires.forEach(tr => tr.setAttribute('fill', '#FFFFFF')); // new hard tires
        }
        
        if (t >= 2.5) {
          clearInterval(interval);
          crew.forEach(c => c.classList.remove('active'));
          
          setTimeout(() => {
            car.classList.remove('in-box');
            car.classList.add('leaving');
            setTimeout(() => { 
              playing = false; 
              tires.forEach(tr => tr.setAttribute('fill', '#E8002D')); 
              car.classList.remove('leaving');
              car.classList.add('reset');
              setTimeout(() => car.classList.remove('reset'), 50);
            }, 500);
          }, 300);
        }
      }, 50);
    }, 600);
  });
}

function initLapTimeline() {
  const container = document.getElementById('lap-timeline');
  if (!container) return;
  let html = '';
  for (let i = 1; i <= 50; i++) {
    const height = 20 + Math.random() * 30;
    let icon = '';
    if (i === 15 || i === 32) icon = '<div class="lap-event-icon">🔵</div>';
    if (i === 24) icon = '<div class="lap-event-icon">🟡</div>';
    
    html += `
      <div class="lap-cell">
        ${icon}
        <div class="lap-bar" style="height: ${height}px; background: rgba(255,255,255,${0.2 + Math.random()*0.5})"></div>
        <div class="lap-num">${i}</div>
        <div class="lap-detail-popup">Lap ${i} - Sector 1 Green, Sector 2 Purple</div>
      </div>
    `;
  }
  container.innerHTML = html;
}

function triggerAnimations() {
  setTimeout(() => {
    document.querySelectorAll('.svg-draw').forEach(el => el.classList.add('drawn'));
    document.querySelectorAll('.count-up').forEach(el => {
      const val = parseFloat(el.getAttribute('data-val'));
      el.textContent = val;
    });
  }, 100);
}

function initRadar() {
  const selects = document.querySelectorAll('.radar-select');
  const poly1 = document.getElementById('radar-poly-1');
  const poly2 = document.getElementById('radar-poly-2');
  
  const driverData = {
    'Charles Leclerc': '200,50 342,96 390,242 288,362 112,362 10,242 58,96',
    'Lando Norris': '200,70 320,110 380,220 270,350 130,350 20,220 80,110',
    'George Russell': '200,60 330,100 360,250 290,340 120,340 30,250 70,100',
    'Max Verstappen': '200,20 350,70 390,242 288,380 112,380 10,242 50,70',
    'Lewis Hamilton': '200,40 340,80 370,230 280,360 120,360 20,230 60,80',
    'Carlos Sainz': '200,55 335,95 380,240 285,355 115,355 15,240 65,95'
  };

  selects[0].addEventListener('change', (e) => {
    poly1.setAttribute('points', driverData[e.target.value]);
  });
  selects[1].addEventListener('change', (e) => {
    poly2.setAttribute('points', driverData[e.target.value]);
  });
}

function initChamp() {
  const btns = document.querySelectorAll('.champ-scenario-btn');
  const paths = document.querySelectorAll('.champ-chart-wrap .svg-draw');
  
  const scenarios = {
    'Optimistic': [
      'M 0,350 L 100,320 L 200,280 L 300,250 L 400,200 L 500,150 L 600,100 L 700,50 L 800,10',
      'M 0,360 L 100,330 L 200,310 L 300,290 L 400,260 L 500,220 L 600,190 L 700,150 L 800,120'
    ],
    'Realistic': [
      'M 0,350 L 100,330 L 200,300 L 300,280 L 400,250 L 500,210 L 600,180 L 700,140 L 800,100',
      'M 0,360 L 100,340 L 200,320 L 300,300 L 400,280 L 500,250 L 600,220 L 700,190 L 800,160'
    ],
    'Pessimistic': [
      'M 0,350 L 100,340 L 200,330 L 300,320 L 400,310 L 500,280 L 600,270 L 700,250 L 800,240',
      'M 0,360 L 100,345 L 200,320 L 300,300 L 400,270 L 500,240 L 600,200 L 700,160 L 800,110'
    ]
  };

  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      btns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const sc = btn.textContent.trim();
      paths[0].setAttribute('d', scenarios[sc][0]);
      paths[1].setAttribute('d', scenarios[sc][1]);
    });
  });
}

function initERS() {
  const btns = document.querySelectorAll('.power-mode-btns .pit-btn');
  const anims = document.querySelectorAll('.ers-anim-flow');
  
  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      btns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const mode = btn.textContent.trim();
      if (mode === 'Save') {
        anims[0].style.strokeDasharray = '10 10'; anims[0].style.strokeWidth = '6'; 
        anims[1].style.strokeDasharray = '2 15'; anims[1].style.strokeWidth = '2'; 
      } else if (mode === 'Standard') {
        anims[0].style.strokeDasharray = '5 5'; anims[0].style.strokeWidth = '4';
        anims[1].style.strokeDasharray = '5 5'; anims[1].style.strokeWidth = '4';
      } else if (mode === 'Push') {
        anims[0].style.strokeDasharray = '2 15'; anims[0].style.strokeWidth = '2'; 
        anims[1].style.strokeDasharray = '10 10'; anims[1].style.strokeWidth = '6'; 
      }
    });
  });

  const standardBtn = Array.from(btns).find(b => b.textContent.trim() === 'Standard');
  if (standardBtn) standardBtn.click();
}

function initFuel() {
  let fuel = 110.0;
  const fuelText = document.getElementById('fuel-text');
  const fuelLevelText = document.getElementById('fuel-level-text');
  const fuelLiquid = document.getElementById('fuel-liquid');
  const fuelGauge = document.getElementById('fuel-gauge-bar');
  const fuelClip = document.getElementById('fuel-clip-rect');
  
  if(!fuelText) return;

  setInterval(() => {
    if (fuel > 5) fuel -= (Math.random() * 0.4);
    const pct = (fuel / 110) * 100;
    
    fuelText.textContent = fuel.toFixed(1) + ' KG';
    fuelGauge.style.width = pct + '%';
    
    let color = 'rgba(0,216,0,0.6)';
    let level = 'FULL';
    let textColor = 'rgba(0,216,0,1)';
    
    if (pct < 30) {
      color = 'rgba(232,0,45,0.6)';
      level = 'DANGER LEVEL';
      textColor = 'rgba(232,0,45,1)';
    } else if (pct < 85) {
      color = 'rgba(255,216,0,0.6)';
      level = 'SAFER';
      textColor = 'rgba(255,216,0,1)';
    }

    fuelLiquid.setAttribute('fill', color);
    fuelLevelText.textContent = level;
    fuelLevelText.setAttribute('fill', textColor);
    fuelGauge.style.background = textColor;
    
    // Scale the clip rect to simulate liquid going down
    fuelClip.setAttribute('y', 200 - (pct / 100 * 180));
    fuelClip.setAttribute('height', (pct / 100 * 180));
  }, 1000);
}

document.addEventListener('DOMContentLoaded', initStrategy);
})();



