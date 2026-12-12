/* Combined Dashboard JS — data.js + dashboard.js + dashboard-effects.js */
(function() {
"use strict";

/* F1 2026 Season Data — used by dashboard */
const drivers = [
  { id:'ANT',name:'Kimi Antonelli',team:'mercedes',number:12,country:'Italy',points:100,wins:3,poles:3 },
  { id:'RUS',name:'George Russell',team:'mercedes',number:63,country:'United Kingdom',points:80,wins:1,poles:1 },
  { id:'LEC',name:'Charles Leclerc',team:'ferrari',number:16,country:'Monaco',points:59,wins:0,poles:0 },
  { id:'NOR',name:'Lando Norris',team:'mclaren',number:4,country:'United Kingdom',points:51,wins:0,poles:0 },
  { id:'HAM',name:'Lewis Hamilton',team:'ferrari',number:44,country:'United Kingdom',points:51,wins:0,poles:0 },
  { id:'PIA',name:'Oscar Piastri',team:'mclaren',number:81,country:'Australia',points:43,wins:0,poles:0 },
  { id:'VER',name:'Max Verstappen',team:'redbull',number:1,country:'Netherlands',points:26,wins:0,poles:0 },
  { id:'BEA',name:'Oliver Bearman',team:'haas',number:87,country:'United Kingdom',points:17,wins:0,poles:0 },
  { id:'GAS',name:'Pierre Gasly',team:'alpine',number:10,country:'France',points:16,wins:0,poles:0 },
  { id:'LAW',name:'Liam Lawson',team:'racingbulls',number:30,country:'New Zealand',points:10,wins:0,poles:0 },
  { id:'COL',name:'Franco Colapinto',team:'alpine',number:43,country:'Argentina',points:7,wins:0,poles:0 },
  { id:'LIN',name:'Arvid Lindblad',team:'racingbulls',number:41,country:'United Kingdom',points:4,wins:0,poles:0 },
  { id:'HAD',name:'Isack Hadjar',team:'redbull',number:6,country:'France',points:4,wins:0,poles:0 },
  { id:'SAI',name:'Carlos Sainz',team:'williams',number:55,country:'Spain',points:4,wins:0,poles:0 },
  { id:'BOR',name:'Gabriel Bortoleto',team:'audi',number:5,country:'Brazil',points:4,wins:0,poles:0 },
  { id:'OCO',name:'Esteban Ocon',team:'haas',number:31,country:'France',points:1,wins:0,poles:0 },
  { id:'ALB',name:'Alexander Albon',team:'williams',number:23,country:'Thailand',points:1,wins:0,poles:0 },
  { id:'HUL',name:'Nico Hulkenberg',team:'audi',number:27,country:'Germany',points:0,wins:0,poles:0 },
  { id:'BOT',name:'Valtteri Bottas',team:'cadillac',number:77,country:'Finland',points:0,wins:0,poles:0 },
  { id:'PER',name:'Sergio Perez',team:'cadillac',number:11,country:'Mexico',points:0,wins:0,poles:0 },
  { id:'ALO',name:'Fernando Alonso',team:'astonmartin',number:14,country:'Spain',points:0,wins:0,poles:0 },
  { id:'STR',name:'Lance Stroll',team:'astonmartin',number:18,country:'Canada',points:0,wins:0,poles:0 }
];

const teams = [
  { id:'redbull',name:'Red Bull Racing',color:'#3671C6',logo:'RBR',championships:6 },
  { id:'mclaren',name:'McLaren',color:'#FF8000',logo:'MCL',championships:8 },
  { id:'ferrari',name:'Ferrari',color:'#E8002D',logo:'FER',championships:16 },
  { id:'mercedes',name:'Mercedes-AMG',color:'#27F4D2',logo:'MER',championships:8 },
  { id:'astonmartin',name:'Aston Martin',color:'#229971',logo:'AMR',championships:0 },
  { id:'alpine',name:'Alpine',color:'#FF87BC',logo:'ALP',championships:2 },
  { id:'williams',name:'Williams',color:'#64C4FF',logo:'WIL',championships:9 },
  { id:'racingbulls',name:'Racing Bulls',color:'#6692FF',logo:'RB',championships:0 },
  { id:'haas',name:'Haas F1',color:'#B6BABD',logo:'HAS',championships:0 },
  { id:'audi',name:'Audi F1',color:'#F50537',logo:'AUD',championships:0 },
  { id:'cadillac',name:'Cadillac F1',color:'#FFB81C',logo:'CAD',championships:0 }
];

const races = [];


function initDashboard() {
  const dashboard = document.getElementById('dashboard');
  if (!dashboard) return;

  // Compute standings
  const sortedDrivers = [...drivers].sort((a, b) => b.points - a.points);

  // Compute constructor standings
  const constructorMap = {};
  teams.forEach(t => { constructorMap[t.id] = { ...t, totalPoints: 0 }; });
  drivers.forEach(d => { if (constructorMap[d.team]) constructorMap[d.team].totalPoints += d.points; });
  const constructorStandings = Object.values(constructorMap).sort((a, b) => b.totalPoints - a.totalPoints);
  const maxConstructorPts = constructorStandings[0]?.totalPoints || 1;

  // Build standings rows with hover tooltip data
  const standingsHTML = sortedDrivers.map((d, i) => {
    const team = teams.find(t => t.id === d.team);
    return `
      <tr class="driver-row" data-team="${d.team}" data-driver-id="${d.id}">
        <td class="pos">${i + 1}</td>
        <td class="dash-driver-info">
          <span class="driver-color" style="background-color: ${team.color}"></span>
          <span class="dash-driver-name" data-driver="${d.id}">${d.name}</span>
          <span class="dash-driver-number">${d.number}</span>
          <!-- Driver Tooltip -->
          <div class="driver-tooltip" data-tooltip-for="${d.id}">
            <div class="tooltip-header" style="border-color: ${team.color};">
              <span class="tooltip-number" style="color: ${team.color};">#${d.number}</span>
              <span class="tooltip-name">${d.name}</span>
            </div>
            <div class="tooltip-body">
              <div class="tooltip-row"><span>Team</span><span style="color:${team.color};">${team.name}</span></div>
              <div class="tooltip-row"><span>Country</span><span>${d.country}</span></div>
              <div class="tooltip-row"><span>Points</span><span class="tooltip-pts">${d.points}</span></div>
              <div class="tooltip-row"><span>Wins</span><span>${d.wins}</span></div>
              <div class="tooltip-row"><span>Poles</span><span>${d.poles}</span></div>
            </div>
          </div>
        </td>
        <td class="gap" id="gap-${d.id}">${i === 0 ? 'Leader' : '+0.000'}</td>
        <td class="points count-up-value" data-target="${d.points}">0</td>
      </tr>`;
  }).join('');

  // Constructor bars
  const constructorHTML = constructorStandings.map(c => {
    const pct = maxConstructorPts > 0 ? (c.totalPoints / maxConstructorPts * 100) : 0;
    return `
      <div class="constructor-row">
        <span class="constructor-label">${c.logo}</span>
        <div class="constructor-bar-track">
          <div class="constructor-bar-fill" data-width="${pct.toFixed(1)}" style="background: ${c.color};"></div>
        </div>
        <span class="constructor-pts count-up-value" data-target="${c.totalPoints}">0</span>
      </div>`;
  }).join('');

  // Flag detail data
  const flagDetails = {
    'flag-green': {
      title: 'GREEN FLAG — Track Clear',
      color: '#39B54A',
      desc: 'Normal racing conditions. All sectors clear. Drivers are free to race at maximum speed. DRS is enabled in designated zones.',
      stats: [
        { label: 'Track Status', value: 'CLEAR' },
        { label: 'DRS', value: 'ENABLED' },
        { label: 'Pit Lane', value: 'OPEN' },
        { label: 'Max Speed', value: 'UNRESTRICTED' }
      ]
    },
    'flag-yellow': {
      title: 'YELLOW FLAG — Caution',
      color: '#F0C400',
      desc: 'Hazard on track. Drivers must reduce speed and are not permitted to overtake in the affected sector. Incident being cleared.',
      stats: [
        { label: 'Track Status', value: 'CAUTION' },
        { label: 'DRS', value: 'DISABLED' },
        { label: 'Overtaking', value: 'PROHIBITED' },
        { label: 'Speed', value: 'REDUCED' }
      ]
    },
    'flag-red': {
      title: 'RED FLAG — Session Stopped',
      color: '#E8002D',
      desc: 'Session suspended due to a serious incident or unsafe track conditions. All cars must return to the pit lane immediately.',
      stats: [
        { label: 'Track Status', value: 'STOPPED' },
        { label: 'DRS', value: 'DISABLED' },
        { label: 'Pit Lane', value: 'MANDATORY' },
        { label: 'Racing', value: 'SUSPENDED' }
      ]
    },
    'flag-sc': {
      title: 'SAFETY CAR — SC Deployed',
      color: '#00897B',
      desc: 'Safety Car deployed on track. All cars must form behind the Safety Car and maintain formation. No overtaking allowed. Pit stops permitted.',
      stats: [
        { label: 'Track Status', value: 'SC PERIOD' },
        { label: 'DRS', value: 'DISABLED' },
        { label: 'Overtaking', value: 'PROHIBITED' },
        { label: 'Pit Lane', value: 'OPEN' }
      ]
    },
    'flag-vsc': {
      title: 'VIRTUAL SAFETY CAR — VSC Active',
      color: '#7B1FA2',
      desc: 'Virtual Safety Car deployed. All drivers must reduce speed to a specified delta time in all sectors. No overtaking permitted.',
      stats: [
        { label: 'Track Status', value: 'VSC ACTIVE' },
        { label: 'DRS', value: 'DISABLED' },
        { label: 'Speed Delta', value: 'ENFORCED' },
        { label: 'Pit Lane', value: 'OPEN' }
      ]
    }
  };

  // Telemetry
  const speedPath = generateTelemetryPath(40, 200, 580, 35);
  const throttlePath = generateTelemetryPath(40, 200, 580, 50);
  const brakePath = generateTelemetryPath(40, 200, 580, 78);

  // Build full dashboard
  dashboard.innerHTML = `
    <div class="dash-main">

      <!-- Background Section Layers -->
      <div class="dash-bg-layer dash-bg-layer-1"></div>
      <div class="dash-bg-layer dash-bg-layer-2"></div>

      <div class="dash-grid">

        <!-- Race Control with Details Panel -->
        <div class="dash-card span-12" id="race-control-card">
          <div class="dash-card-header">
            <h3>Race Control</h3>
            <span style="font-size:0.7rem;color:var(--silver);letter-spacing:1px;">EMILIA ROMAGNA GP — LAP 42/63</span>
          </div>
          <div class="race-flags">
            <div class="flag-indicator flag-green selected" id="flag-green" data-flag="flag-green">GREEN</div>
            <div class="flag-indicator flag-yellow" id="flag-yellow" data-flag="flag-yellow">YELLOW</div>
            <div class="flag-indicator flag-red" id="flag-red" data-flag="flag-red">RED</div>
            <div class="flag-indicator flag-sc" id="flag-sc" data-flag="flag-sc">SAFETY CAR</div>
            <div class="flag-indicator flag-vsc" id="flag-vsc" data-flag="flag-vsc">VSC</div>
          </div>
          <div class="flag-details-panel" id="flag-details">
            <div class="flag-details-inner" id="flag-details-inner">
              <!-- Populated by JS on flag click -->
            </div>
          </div>
        </div>

        <!-- Driver Standings -->
        <div class="dash-card span-8 carbon-bg">
          <div class="dash-card-header">
            <h3>Driver Standings</h3>
            <button class="dash-sort-btn" id="sort-btn">Sort by Name ↕</button>
          </div>
          <table class="standings-table">
            <thead>
              <tr>
                <th>Pos</th>
                <th>Driver</th>
                <th>Gap</th>
                <th style="text-align:right">Pts</th>
              </tr>
            </thead>
            <tbody id="standings-body">${standingsHTML}</tbody>
          </table>
        </div>

        <!-- Constructor Standings -->
        <div class="dash-card span-4" id="constructor-card">
          <div class="dash-card-header">
            <h3>Constructors</h3>
          </div>
          <div class="constructor-bars" id="constructor-bars">${constructorHTML}</div>
          <!-- Championships + Donut Chart -->
          <div class="constructor-extra-v2">
            <div class="constructor-wins-grid">
              <div class="cw-title">Championships</div>
              ${constructorStandings.filter(c => c.championships > 0).slice(0, 5).map(c => `
                <div class="cw-row">
                  <span class="cw-dot" style="background:${c.color};"></span>
                  <span class="cw-name">${c.logo}</span>
                  <span class="cw-val">${c.championships}</span>
                </div>
              `).join('')}
            </div>
            <div class="constructor-donut-wrap-lg">
              <svg class="constructor-donut" viewBox="0 0 120 120">
                ${generateDonutChart(constructorStandings)}
                <text x="60" y="55" text-anchor="middle" fill="#fff" font-family="Orbitron" font-size="14">${constructorStandings.reduce((s,c) => s + c.totalPoints, 0)}</text>
                <text x="60" y="70" text-anchor="middle" fill="#999" font-family="Inter" font-size="7" text-transform="uppercase">TOTAL PTS</text>
              </svg>
            </div>
          </div>
        </div>

        <!-- Divider: Track Data -->
        <div class="dash-section-divider"><h2>Track Data</h2></div>

        <!-- Enhanced Telemetry -->
        <div class="dash-card span-8" id="telemetry-card">
          <div class="dash-card-header">
            <h3>Live Telemetry</h3>
            <div class="telemetry-controls">
              <button class="telem-btn active" data-channel="speed">Speed</button>
              <button class="telem-btn" data-channel="throttle">Throttle</button>
              <button class="telem-btn" data-channel="brake">Brake</button>
              <button class="telem-btn" data-channel="all">All</button>
            </div>
          </div>
          <!-- Stats row -->
          <div class="telem-stats-row">
            <div class="telem-stat">
              <span class="telem-stat-label">Top Speed</span>
              <span class="telem-stat-value" id="telem-top-speed">342.7</span>
              <span class="telem-stat-unit">km/h</span>
            </div>
            <div class="telem-stat">
              <span class="telem-stat-label">Avg Speed</span>
              <span class="telem-stat-value" id="telem-avg-speed">218.3</span>
              <span class="telem-stat-unit">km/h</span>
            </div>
            <div class="telem-stat">
              <span class="telem-stat-label">Max G-Force</span>
              <span class="telem-stat-value" id="telem-gforce">5.2</span>
              <span class="telem-stat-unit">G</span>
            </div>
            <div class="telem-stat">
              <span class="telem-stat-label">Sector Time</span>
              <span class="telem-stat-value telem-highlight" id="telem-sector">24.891</span>
              <span class="telem-stat-unit">sec</span>
            </div>
          </div>
          <div class="telemetry-container">
            <!-- Y-axis labels -->
            <div class="telem-y-axis">
              <span>350</span><span>250</span><span>150</span><span>50</span>
            </div>
            <svg class="telemetry-svg" viewBox="0 0 600 200" preserveAspectRatio="none">
              <!-- Grid -->
              <line class="telemetry-grid-line" x1="0" y1="50" x2="600" y2="50"/>
              <line class="telemetry-grid-line" x1="0" y1="100" x2="600" y2="100"/>
              <line class="telemetry-grid-line" x1="0" y1="150" x2="600" y2="150"/>
              <line class="telemetry-grid-line telem-grid-v" x1="150" y1="0" x2="150" y2="200"/>
              <line class="telemetry-grid-line telem-grid-v" x1="300" y1="0" x2="300" y2="200"/>
              <line class="telemetry-grid-line telem-grid-v" x1="450" y1="0" x2="450" y2="200"/>
              <!-- Gradient area fill under speed curve -->
              <defs>
                <linearGradient id="speedGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stop-color="rgba(232,0,45,0.25)"/>
                  <stop offset="100%" stop-color="rgba(232,0,45,0)"/>
                </linearGradient>
                <linearGradient id="throttleGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stop-color="rgba(39,244,210,0.15)"/>
                  <stop offset="100%" stop-color="rgba(39,244,210,0)"/>
                </linearGradient>
                <linearGradient id="brakeGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stop-color="rgba(255,165,0,0.15)"/>
                  <stop offset="100%" stop-color="rgba(255,165,0,0)"/>
                </linearGradient>
              </defs>
              <path class="telemetry-area speed-area" d="${speedPath} L 590,200 L 10,200 Z" fill="url(#speedGrad)"/>
              <path class="telemetry-area throttle-area" d="${throttlePath} L 590,200 L 10,200 Z" fill="url(#throttleGrad)" style="opacity:0"/>
              <path class="telemetry-area brake-area" d="${brakePath} L 590,200 L 10,200 Z" fill="url(#brakeGrad)" style="opacity:0"/>
              <!-- Lines -->
              <path class="telemetry-path speed" d="${speedPath}"/>
              <path class="telemetry-path throttle" d="${throttlePath}" style="opacity:0"/>
              <path class="telemetry-path brake" d="${brakePath}" style="opacity:0"/>
              <!-- Moving dots for each channel -->
              <circle class="telem-dot speed-dot" cx="10" cy="100" r="5" fill="#E8002D" filter="url(#dotGlow)"/>
              <circle class="telem-dot throttle-dot" cx="10" cy="100" r="5" fill="#27F4D2" style="opacity:0" filter="url(#dotGlow)"/>
              <circle class="telem-dot brake-dot" cx="10" cy="100" r="5" fill="#FFA500" style="opacity:0" filter="url(#dotGlow)"/>
              <defs>
                <filter id="dotGlow" x="-50%" y="-50%" width="200%" height="200%">
                  <feGaussianBlur stdDeviation="3" result="glow"/>
                  <feMerge><feMergeNode in="glow"/><feMergeNode in="SourceGraphic"/></feMerge>
                </filter>
              </defs>
            </svg>
            <!-- X-axis labels -->
            <div class="telem-x-axis">
              <span>0s</span><span>8s</span><span>16s</span><span>24s</span><span>30s</span>
            </div>
          </div>
          <div class="telemetry-legend">
            <div class="legend-item"><span class="legend-dot" style="background:var(--f1-red)"></span>Speed (km/h)</div>
            <div class="legend-item"><span class="legend-dot" style="background:var(--team-mercedes)"></span>Throttle (%)</div>
            <div class="legend-item"><span class="legend-dot" style="background:#FFA500"></span>Brake (%)</div>
          </div>
        </div>

        <!-- Weather -->
        <div class="dash-card span-4">
          <div class="dash-card-header">
            <h3>Weather</h3>
          </div>
          <div class="weather-grid">
            <div class="weather-item">
              <span class="icon">🌡️</span>
              <span class="value" id="w-temp">24°C</span>
              <span class="label">Air Temp</span>
            </div>
            <div class="weather-item">
              <span class="icon">🔥</span>
              <span class="value" id="w-track">36°C</span>
              <span class="label">Track Temp</span>
            </div>
            <div class="weather-item">
              <span class="icon">🌧️</span>
              <span class="value" id="w-rain">10%</span>
              <span class="label">Rain</span>
            </div>
            <div class="weather-item">
              <span class="icon">💨</span>
              <span class="value" id="w-wind">12 km/h</span>
              <span class="label">Wind</span>
            </div>
          </div>
        </div>

        <!-- Session Info (standalone, no divider) -->
        <div class="dash-card span-12" id="session-info-card">
          <div class="dash-card-header">
            <h3>Session Info</h3>
          </div>
          <div class="session-info-grid session-info-wide">
            <div class="session-stat">
              <span class="stat-label">Circuit</span>
              <span class="stat-value">Imola</span>
            </div>
            <div class="session-stat">
              <span class="stat-label">Session</span>
              <span class="stat-value highlight">RACE</span>
            </div>
            <div class="session-stat">
              <span class="stat-label">Lap Record</span>
              <span class="stat-value">1:15.484</span>
            </div>
            <div class="session-stat">
              <span class="stat-label">DRS Zones</span>
              <span class="stat-value">2</span>
            </div>
            <div class="session-stat">
              <span class="stat-label">Track Length</span>
              <span class="stat-value">4.909 km</span>
            </div>
            <div class="session-stat">
              <span class="stat-label">Pit Loss</span>
              <span class="stat-value highlight">22.1s</span>
            </div>
            <div class="session-stat">
              <span class="stat-label">Total Laps</span>
              <span class="stat-value">63</span>
            </div>
            <div class="session-stat">
              <span class="stat-label">Fastest Lap</span>
              <span class="stat-value highlight">ANT 1:16.203</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  `;

  // Load CSS

  // Init interactivity
  initSortToggle(sortedDrivers);
  initGapSimulation(sortedDrivers);
  initWeatherSimulation();
  initFlagSimulation();
  initFlagClickHandler(flagDetails);
  initTelemetryUpdate();
  initTelemetryChannels();
  initDriverTooltips();

  // Show default flag details for green
  showFlagDetails('flag-green', flagDetails);
}

/* ── Generate smooth SVG path ── */
function generateTelemetryPath(numPoints, chartHeight, chartWidth, seed) {
  const points = [];
  for (let i = 0; i < numPoints; i++) {
    const x = (i / (numPoints - 1)) * (chartWidth - 20);
    let y = chartHeight * 0.2 + Math.sin(i * 0.5 + seed) * chartHeight * 0.15
      + Math.cos(i * 0.3 + seed * 0.7) * chartHeight * 0.1
      + Math.sin(i * 1.2 + seed * 1.3) * chartHeight * 0.08;
    y = Math.max(10, Math.min(chartHeight - 10, y));
    points.push({ x: x + 10, y });
  }
  let d = `M ${points[0].x},${points[0].y}`;
  for (let i = 1; i < points.length; i++) {
    const prev = points[i - 1], curr = points[i];
    const cpx = (prev.x + curr.x) / 2;
    d += ` C ${cpx},${prev.y} ${cpx},${curr.y} ${curr.x},${curr.y}`;
  }
  return d;
}

/* ── Flag Click Handler ── */
function initFlagClickHandler(flagDetails) {
  document.querySelectorAll('.flag-indicator').forEach(flag => {
    flag.style.cursor = 'pointer';
    flag.addEventListener('click', () => {
      const flagId = flag.getAttribute('data-flag');
      // Remove selected AND active from all flags
      document.querySelectorAll('.flag-indicator').forEach(f => {
        f.classList.remove('selected');
        f.classList.remove('active');
      });
      // Only the clicked flag gets both selected + active
      flag.classList.add('selected');
      flag.classList.add('active');
      showFlagDetails(flagId, flagDetails);
    });
  });
}

function showFlagDetails(flagId, flagDetails) {
  const panel = document.getElementById('flag-details');
  const inner = document.getElementById('flag-details-inner');
  const data = flagDetails[flagId];
  if (!data || !inner) return;

  inner.style.opacity = '0';
  inner.style.transform = 'translateY(10px)';

  setTimeout(() => {
    inner.innerHTML = `
      <div class="flag-detail-header" style="border-left: 4px solid ${data.color};">
        <h4 style="color: ${data.color};">${data.title}</h4>
        <p>${data.desc}</p>
      </div>
      <div class="flag-detail-stats">
        ${data.stats.map(s => `
          <div class="flag-stat">
            <span class="flag-stat-label">${s.label}</span>
            <span class="flag-stat-value" style="color: ${data.color};">${s.value}</span>
          </div>
        `).join('')}
      </div>
    `;
    panel.classList.add('open');
    requestAnimationFrame(() => {
      inner.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
      inner.style.opacity = '1';
      inner.style.transform = 'translateY(0)';
    });
  }, 150);
}

/* ── Sort Toggle ── */
function initSortToggle(sortedDrivers) {
  const btn = document.getElementById('sort-btn');
  if (!btn) return;
  let sortByPoints = true;
  btn.addEventListener('click', () => {
    sortByPoints = !sortByPoints;
    btn.textContent = sortByPoints ? 'Sort by Name ↕' : 'Sort by Points ↕';
    const newSorted = [...drivers].sort((a, b) =>
      sortByPoints ? b.points - a.points : a.name.localeCompare(b.name)
    );
    const tbody = document.getElementById('standings-body');
    if (!tbody) return;
    tbody.innerHTML = newSorted.map((d, i) => {
      const team = teams.find(t => t.id === d.team);
      return `
        <tr class="driver-row animate-row" data-team="${d.team}" style="animation-delay:${i * 0.03}s">
          <td class="pos">${sortByPoints ? i + 1 : '-'}</td>
          <td class="dash-driver-info">
            <span class="driver-color" style="background-color: ${team.color}"></span>
            <span class="dash-driver-name">${d.name}</span>
            <span class="dash-driver-number">${d.number}</span>
          </td>
          <td class="gap" id="gap-${d.id}">${i === 0 && sortByPoints ? 'Leader' : '+0.000'}</td>
          <td class="points">${d.points}</td>
        </tr>`;
    }).join('');
  });
}

/* ── Gap Simulation ── */
function initGapSimulation(sortedDrivers) {
  setInterval(() => {
    let gap = 0;
    sortedDrivers.forEach((d, i) => {
      if (i === 0) return;
      gap += Math.random() * 2 + 0.5;
      const el = document.getElementById(`gap-${d.id}`);
      if (el) el.textContent = '+' + gap.toFixed(3);
    });
  }, 2500);
}

/* ── Weather Fluctuation ── */
function initWeatherSimulation() {
  setInterval(() => {
    const temp = document.getElementById('w-temp');
    const track = document.getElementById('w-track');
    if (temp) temp.textContent = (24 + (Math.random() - 0.5)).toFixed(1) + '°C';
    if (track) track.textContent = (36 + (Math.random() * 2 - 1)).toFixed(1) + '°C';
  }, 3000);
}

/* ── Flag Status Auto-Simulation (disabled — user controls flags via click) ── */
function initFlagSimulation() {
  // Auto-simulation removed so user click selection is preserved
}

/* ── Telemetry Channel Switching ── */
function initTelemetryChannels() {
  document.querySelectorAll('.telem-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.telem-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const channel = btn.getAttribute('data-channel');

      const speedLine = document.querySelector('.telemetry-path.speed');
      const throttleLine = document.querySelector('.telemetry-path.throttle');
      const brakeLine = document.querySelector('.telemetry-path.brake');
      const speedArea = document.querySelector('.speed-area');
      const throttleArea = document.querySelector('.throttle-area');
      const brakeArea = document.querySelector('.brake-area');
      const dot = document.querySelector('.telem-dot');

      const show = (el, on) => { if (el) el.style.opacity = on ? '1' : '0'; };
      const showDot = (sel, on, color) => {
        const d = document.querySelector(sel);
        if (d) { d.style.opacity = on ? '1' : '0'; if (color) d.setAttribute('fill', color); }
      };
      const trans = '0.5s ease';
      [speedLine, throttleLine, brakeLine, speedArea, throttleArea, brakeArea].forEach(el => {
        if (el) el.style.transition = `opacity ${trans}`;
      });

      if (channel === 'speed') {
        show(speedLine, true); show(throttleLine, false); show(brakeLine, false);
        show(speedArea, true); show(throttleArea, false); show(brakeArea, false);
        showDot('.speed-dot', true, '#E8002D'); showDot('.throttle-dot', false); showDot('.brake-dot', false);
      } else if (channel === 'throttle') {
        show(speedLine, false); show(throttleLine, true); show(brakeLine, false);
        show(speedArea, false); show(throttleArea, true); show(brakeArea, false);
        showDot('.speed-dot', false); showDot('.throttle-dot', true, '#27F4D2'); showDot('.brake-dot', false);
      } else if (channel === 'brake') {
        show(speedLine, false); show(throttleLine, false); show(brakeLine, true);
        show(speedArea, false); show(throttleArea, false); show(brakeArea, true);
        showDot('.speed-dot', false); showDot('.throttle-dot', false); showDot('.brake-dot', true, '#FFA500');
      } else {
        show(speedLine, true); show(throttleLine, true); show(brakeLine, true);
        show(speedArea, true); show(throttleArea, true); show(brakeArea, true);
        showDot('.speed-dot', true, '#E8002D'); showDot('.throttle-dot', true, '#27F4D2'); showDot('.brake-dot', true, '#FFA500');
      }
    });
  });
}

/* ── Telemetry Live Update ── */
function initTelemetryUpdate() {
  // Animate dots along their RESPECTIVE paths
  let dotPos = 0;
  setInterval(() => {
    const channels = [
      { path: '.telemetry-path.speed', dot: '.speed-dot' },
      { path: '.telemetry-path.throttle', dot: '.throttle-dot' },
      { path: '.telemetry-path.brake', dot: '.brake-dot' }
    ];
    channels.forEach(ch => {
      const pathEl = document.querySelector(ch.path);
      const dotEl = document.querySelector(ch.dot);
      if (pathEl && dotEl && dotEl.style.opacity !== '0') {
        try {
          const len = pathEl.getTotalLength();
          const pos = (dotPos) % len;
          const pt = pathEl.getPointAtLength(pos);
          dotEl.setAttribute('cx', pt.x);
          dotEl.setAttribute('cy', pt.y);
        } catch(e) { /* ignore */ }
      }
    });
    // Advance position (shared so dots move in sync)
    const speedPath = document.querySelector('.telemetry-path.speed');
    if (speedPath) {
      try {
        const len = speedPath.getTotalLength();
        dotPos = (dotPos + len * 0.02) % len;
      } catch(e) {}
    }
  }, 60);

  // Update telemetry data periodically
  setInterval(() => {
    const paths = [
      { sel: '.telemetry-path.speed', area: '.speed-area', seed: Math.random() * 100 },
      { sel: '.telemetry-path.throttle', area: '.throttle-area', seed: Math.random() * 100 + 50 },
      { sel: '.telemetry-path.brake', area: '.brake-area', seed: Math.random() * 100 + 25 }
    ];
    paths.forEach(p => {
      const el = document.querySelector(p.sel);
      const areaEl = document.querySelector(p.area);
      if (el) {
        const newPath = generateTelemetryPath(40, 200, 580, p.seed);
        el.style.transition = 'd 0.8s ease';
        el.setAttribute('d', newPath);
        if (areaEl) areaEl.setAttribute('d', newPath + ' L 590,200 L 10,200 Z');
      }
    });
    // Update stats
    const ts = document.getElementById('telem-top-speed');
    const as = document.getElementById('telem-avg-speed');
    const gf = document.getElementById('telem-gforce');
    const st = document.getElementById('telem-sector');
    if (ts) ts.textContent = (330 + Math.random() * 20).toFixed(1);
    if (as) as.textContent = (210 + Math.random() * 15).toFixed(1);
    if (gf) gf.textContent = (4.5 + Math.random() * 1.5).toFixed(1);
    if (st) st.textContent = (24 + Math.random() * 2).toFixed(3);
  }, 5000);
}

/* ── Donut Chart Generator (Enhanced) ── */
function generateDonutChart(standings) {
  const total = standings.reduce((s, c) => s + c.totalPoints, 0) || 1;
  const r = 45, innerR = 28, cx = 60, cy = 60;
  let cumAngle = -90;
  // Outer glow ring
  let svg = `<circle cx="${cx}" cy="${cy}" r="${r + 2}" fill="none" stroke="rgba(255,255,255,0.06)" stroke-width="1"/>`;
  // Inner ring
  svg += `<circle cx="${cx}" cy="${cy}" r="${innerR}" fill="#0a0a0a" stroke="rgba(255,255,255,0.04)" stroke-width="0.5"/>`;
  // Segments
  svg += standings.filter(c => c.totalPoints > 0).map(c => {
    const angle = (c.totalPoints / total) * 360;
    const startRad = (cumAngle * Math.PI) / 180;
    const endRad = ((cumAngle + angle) * Math.PI) / 180;
    // Outer arc
    const ox1 = cx + r * Math.cos(startRad), oy1 = cy + r * Math.sin(startRad);
    const ox2 = cx + r * Math.cos(endRad), oy2 = cy + r * Math.sin(endRad);
    // Inner arc
    const ix1 = cx + innerR * Math.cos(endRad), iy1 = cy + innerR * Math.sin(endRad);
    const ix2 = cx + innerR * Math.cos(startRad), iy2 = cy + innerR * Math.sin(startRad);
    const largeArc = angle > 180 ? 1 : 0;
    cumAngle += angle;
    return `<path d="M ${ox1},${oy1} A ${r},${r} 0 ${largeArc} 1 ${ox2},${oy2} L ${ix1},${iy1} A ${innerR},${innerR} 0 ${largeArc} 0 ${ix2},${iy2} Z" fill="${c.color}" opacity="0.85" stroke="#0a0a0a" stroke-width="1.5"/>`;
  }).join('');
  return svg;
}

/* ── Driver Name Hover Tooltips ── */
function initDriverTooltips() {
  document.querySelectorAll('.dash-driver-name[data-driver]').forEach(name => {
    const tooltip = name.parentElement.querySelector('.driver-tooltip');
    if (!tooltip) return;

    name.addEventListener('mouseenter', () => {
      tooltip.classList.add('visible');
    });
    name.addEventListener('mouseleave', () => {
      tooltip.classList.remove('visible');
    });
  });
}

/* ── CSS Loader ── */
function loadCSS(href) {
  if (document.querySelector(`link[href="${href}"]`)) return;
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = href;
  document.head.appendChild(link);
}

/* ================================================================
   DASHBOARD-EFFECTS.JS — Animation Engine for Dashboard
   Handles parallax, observers, reversible bars, count-ups, chart anims.
   Only runs on the dashboard page.
   ================================================================ */

function initDashboardEffects() {
  const dashHero = document.querySelector('.dash-hero');
  if (!dashHero) return;

  initParallax();
  initCardObserver();
  initRowObserver();
  initReversibleBarObserver();
  initChartAnimation();
  initCountUpObserver();
  initBackgroundParallax();
}

/* ── Parallax for Hero Video ── */
function initParallax() {
  const bg = document.querySelector('.dash-hero-video');
  const watermark = document.querySelector('.dash-watermark');
  if (!bg) return;

  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        const scrolled = window.scrollY;
        const heroH = document.querySelector('.dash-hero')?.offsetHeight || 600;
        if (scrolled < heroH * 1.5) {
          bg.style.transform = `translateY(${scrolled * 0.35}px) translateZ(0)`;
          if (watermark) {
            watermark.style.transform = `translateX(${scrolled * 0.08}px) translateZ(0)`;
          }
        }
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });
}

/* ── Staggered Card Entrances ── */
function initCardObserver() {
  const cards = document.querySelectorAll('.dash-card');
  if (!cards.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate-in');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  cards.forEach(card => observer.observe(card));
}

/* ── Row Entrance Animation ── */
function initRowObserver() {
  const tableBody = document.getElementById('standings-body');
  if (!tableBody) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const rows = entry.target.querySelectorAll('.driver-row');
        rows.forEach(row => row.classList.add('animate-row'));
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  observer.observe(tableBody);
}

/* ── REVERSIBLE Constructor Bar Observer ── 
   Bars grow from 0 when scrolled into view,
   and collapse back to 0 when scrolled out. */
function initReversibleBarObserver() {
  const barsContainer = document.getElementById('constructor-bars');
  if (!barsContainer) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      const fills = entry.target.querySelectorAll('.constructor-bar-fill');
      const pts = entry.target.querySelectorAll('.constructor-pts');

      if (entry.isIntersecting) {
        // Grow bars with staggered delay
        fills.forEach((fill, i) => {
          const targetWidth = fill.getAttribute('data-width') || '0';
          fill.style.transition = `width 1.2s cubic-bezier(0.22, 1, 0.36, 1) ${i * 0.08}s`;
          fill.style.width = targetWidth + '%';
        });
        // Animate count-up for constructor points
        pts.forEach(pt => {
          const target = parseInt(pt.getAttribute('data-target'), 10) || 0;
          animateCountUp(pt, 0, target, 1200);
        });
      } else {
        // Collapse bars back to 0
        fills.forEach(fill => {
          fill.style.transition = 'width 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
          fill.style.width = '0%';
        });
        // Reset point values
        pts.forEach(pt => {
          pt.textContent = '0';
        });
      }
    });
  }, { threshold: 0.15 });

  observer.observe(barsContainer);
}

/* ── SVG Telemetry Chart Draw Animation ── */
function initChartAnimation() {
  const container = document.querySelector('.telemetry-container');
  if (!container) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const svgPaths = entry.target.querySelectorAll('.telemetry-path');
        svgPaths.forEach(path => {
          try {
            const length = path.getTotalLength();
            path.style.strokeDasharray = length;
            path.style.strokeDashoffset = length;
            path.getBoundingClientRect();
            path.style.transition = 'stroke-dashoffset 2.5s ease-out';
            path.style.strokeDashoffset = '0';
          } catch(e) { /* SVG might not be visible */ }
        });
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  observer.observe(container);
}

/* ── Count-Up Animation for Points ── */
function initCountUpObserver() {
  const countElements = document.querySelectorAll('.dash-card:not(#constructor-card) .count-up-value');
  if (!countElements.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.getAttribute('data-target'), 10) || 0;
        animateCountUp(el, 0, target, 1200);
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.3 });

  countElements.forEach(el => observer.observe(el));
}

function animateCountUp(element, start, end, duration) {
  if (end === 0) {
    element.textContent = '0';
    return;
  }

  element.classList.add('counting');
  const startTime = performance.now();

  function update(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.round(start + (end - start) * eased);
    element.textContent = current;

    if (progress < 1) {
      requestAnimationFrame(update);
    } else {
      element.textContent = end;
      element.classList.remove('counting');
    }
  }

  requestAnimationFrame(update);
}

/* ── Background Section Parallax ── */
function initBackgroundParallax() {
  const bg1 = document.querySelector('.dash-bg-layer-1');
  const bg2 = document.querySelector('.dash-bg-layer-2');
  if (!bg1 && !bg2) return;

  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        const scrolled = window.scrollY;
        if (bg1) bg1.style.transform = `translateY(${scrolled * 0.08}px) translateZ(0)`;
        if (bg2) bg2.style.transform = `translateY(${scrolled * 0.04}px) translateZ(0)`;
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });
}


/* ── Boot ── */
document.addEventListener('DOMContentLoaded', () => {
  // Mobile nav toggle
  const navToggle = document.getElementById('nav-toggle');
  const navLinks = document.getElementById('nav-links');
  if (navToggle) navToggle.addEventListener('click', () => navLinks.classList.toggle('open'));

  initDashboard();
  initDashboardEffects();
});
})();



