/* ================================================================
   F1 HUB — Teams: Combined JS
   Ported from Teams Module
   Self-contained — no module imports.
   ================================================================ */
(function() {
"use strict";

const teams2026 = [
  {
    name: "Mercedes-AMG",
    id: "mercedes",
    color: "#00D2BE",
    colorRgb: "0,210,190",
    position: 1,
    principal: "Toto Wolff",
    base: "Brackley, UK",
    chassis: "W17",
    powerUnit: "Mercedes FW-26",
    drivers: ["George Russell", "Kimi Antonelli"],
    driverCodes: ["RUS", "ANT"],
    driverNos: [63, 12],
    points: 180,
    wins: 4,
    podiums: 7,
    poles: 4,
    founded: 2010,
    championships: 8,
    fastestLaps: 2,
    history: "Mercedes-AMG Petronas returned as a constructor in 2010 and proceeded to dominate F1 with an unprecedented 8 consecutive constructors championships from 2014 to 2021. Under Toto Wolff, they built arguably the greatest dynasty in F1 history. Now thriving under the 2026 regulations, young star Kimi Antonelli has won three consecutive races alongside George Russell in a spectacular start to the new era."
  },
  {
    name: "Ferrari",
    id: "ferrari",
    color: "#E8002D",
    colorRgb: "232,0,45",
    position: 2,
    principal: "Fred Vasseur",
    base: "Maranello, Italy",
    chassis: "SF-26",
    powerUnit: "Ferrari 066/12",
    drivers: ["Charles Leclerc", "Lewis Hamilton"],
    driverCodes: ["LEC", "HAM"],
    driverNos: [16, 44],
    points: 110,
    wins: 0,
    podiums: 5,
    poles: 0,
    founded: 1950,
    championships: 16,
    fastestLaps: 1,
    history: "Scuderia Ferrari is the oldest and most successful constructor in Formula 1 history, competing since the inaugural 1950 season. With 16 constructors championships and legendary drivers from Fangio to Schumacher, Ferrari is synonymous with F1 itself. The arrival of Lewis Hamilton in 2025 marked a new era as the team chases their first constructors title since 2008."
  },
  {
    name: "McLaren",
    id: "mclaren",
    color: "#FF8000",
    colorRgb: "255,128,0",
    position: 3,
    principal: "Andrea Stella",
    base: "Woking, UK",
    chassis: "MCL39",
    powerUnit: "Mercedes FW-26",
    drivers: ["Lando Norris", "Oscar Piastri"],
    driverCodes: ["NOR", "PIA"],
    driverNos: [4, 81],
    points: 94,
    wins: 0,
    podiums: 3,
    poles: 0,
    founded: 1966,
    championships: 8,
    fastestLaps: 1,
    history: "McLaren Racing was founded by New Zealander Bruce McLaren in 1966. Home to legends like Senna, Prost, and Häkkinen, McLaren won 8 constructors championships. After a difficult decade, the team roared back under Andrea Stella, winning the 2024 Constructors Championship — their first since 1998."
  },
  {
    name: "Red Bull Racing",
    id: "redbull",
    color: "#3671C6",
    colorRgb: "54,113,198",
    position: 4,
    principal: "Christian Horner",
    base: "Milton Keynes, UK",
    chassis: "RB26",
    powerUnit: "Ford Red Bull Powertrains",
    drivers: ["Max Verstappen", "Isack Hadjar"],
    driverCodes: ["VER", "HAD"],
    driverNos: [1, 6],
    points: 30,
    wins: 0,
    podiums: 1,
    poles: 0,
    founded: 2005,
    championships: 6,
    fastestLaps: 0,
    history: "Red Bull Racing was founded in 2005 after Red Bull GmbH purchased the Jaguar Racing team. Under Adrian Newey's legendary design direction, they dominated F1 with 4 consecutive titles from 2010-2013. A second dynasty began in 2022 with Max Verstappen, winning the constructors title in 2022, 2023 and further cementing their legacy as one of the sport's greatest constructors."
  },
  {
    name: "Alpine",
    id: "alpine",
    color: "#FF87BC",
    colorRgb: "255,135,188",
    position: 5,
    principal: "Oliver Oakes",
    base: "Enstone, UK",
    chassis: "A526",
    powerUnit: "Renault E-Tech 26",
    drivers: ["Pierre Gasly", "Franco Colapinto"],
    driverCodes: ["GAS", "COL"],
    driverNos: [10, 43],
    points: 23,
    wins: 0,
    podiums: 0,
    poles: 0,
    founded: 1981,
    championships: 2,
    fastestLaps: 0,
    history: "With roots going back to Toleman in 1981, through Benetton and Renault, the team has a rich history including back-to-back championships with Michael Schumacher in 1994-95 and Alonso in 2005-06. Rebranded as Alpine in 2021, the French manufacturer continues to develop their in-house power unit."
  },
  {
    name: "Haas F1",
    id: "haas",
    color: "#B6BABD",
    colorRgb: "182,186,189",
    position: 6,
    principal: "Ayao Komatsu",
    base: "Kannapolis, USA",
    chassis: "VF-26",
    powerUnit: "Ferrari 066/12",
    drivers: ["Esteban Ocon", "Oliver Bearman"],
    driverCodes: ["OCO", "BEA"],
    driverNos: [31, 87],
    points: 18,
    wins: 0,
    podiums: 0,
    poles: 0,
    founded: 2016,
    championships: 0,
    fastestLaps: 0,
    history: "Haas became the first American Formula 1 constructor in 30 years when they debuted in 2016. Founded by Gene Haas, the team uses Ferrari power and a unique business model of outsourcing non-listed parts. Despite limited resources, they regularly punch above their weight in the midfield."
  },
  {
    name: "Williams",
    id: "williams",
    color: "#64C4FF",
    colorRgb: "100,196,255",
    position: 7,
    principal: "James Vowles",
    base: "Grove, UK",
    chassis: "FW47",
    powerUnit: "Mercedes FW-26",
    drivers: ["Carlos Sainz", "Alexander Albon"],
    driverCodes: ["SAI", "ALB"],
    driverNos: [55, 23],
    points: 5,
    wins: 0,
    podiums: 0,
    poles: 0,
    founded: 1977,
    championships: 7,
    fastestLaps: 0,
    history: "Williams Racing is one of F1's most storied constructors, winning 7 championships under Sir Frank Williams and Patrick Head. Dominant in the late 80s and 90s with Nigel Mansell, Alain Prost, Damon Hill and Jacques Villeneuve. Now under new ownership and James Vowles, the team is on a determined path back to the front."
  },
  {
    name: "Racing Bulls",
    id: "racingbulls",
    color: "#6692FF",
    colorRgb: "102,146,255",
    position: 8,
    principal: "Laurent Mekies",
    base: "Faenza, Italy",
    chassis: "VCARB 02",
    powerUnit: "Ford Red Bull Powertrains",
    drivers: ["Liam Lawson", "Arvid Lindblad"],
    driverCodes: ["LAW", "LIN"],
    driverNos: [30, 41],
    points: 14,
    wins: 0,
    podiums: 0,
    poles: 0,
    founded: 2006,
    championships: 0,
    fastestLaps: 0,
    history: "Originally founded as Scuderia Toro Rosso in 2006 as Red Bull's junior team, the team has launched the careers of drivers like Sebastian Vettel, Daniel Ricciardo, Max Verstappen and Carlos Sainz. Rebranded as Racing Bulls in 2024, they continue to develop future F1 stars."
  },
  {
    name: "Audi F1",
    id: "audi",
    color: "#FF0000",
    colorRgb: "255,0,0",
    position: 9,
    principal: "Mattia Binotto",
    base: "Hinwil, Switzerland",
    chassis: "C46",
    powerUnit: "Audi 1.6T 2026",
    drivers: ["Nico Hulkenberg", "Gabriel Bortoleto"],
    driverCodes: ["HUL", "BOR"],
    driverNos: [27, 5],
    points: 4,
    wins: 0,
    podiums: 0,
    poles: 0,
    founded: 2026,
    championships: 0,
    fastestLaps: 0,
    history: "Audi makes their Formula 1 debut in 2026, taking over the Sauber entry which has competed since 1993. With their own in-house power unit developed for the new 2026 regulations and Mattia Binotto leading operations, Audi brings massive manufacturer backing as one of the most anticipated F1 entries in decades."
  },
  {
    name: "Cadillac F1",
    id: "cadillac",
    color: "#FFB81C",
    colorRgb: "255,184,28",
    position: 10,
    principal: "Graeme Lowdon",
    base: "Silverstone, UK",
    chassis: "CAD26",
    powerUnit: "Ferrari 066/12",
    drivers: ["Valtteri Bottas", "Sergio Perez"],
    driverCodes: ["BOT", "PER"],
    driverNos: [77, 11],
    points: 0,
    wins: 0,
    podiums: 0,
    poles: 0,
    founded: 2026,
    championships: 0,
    fastestLaps: 0,
    history: "Cadillac F1 marks General Motors' return to Formula 1 as an 11th team in 2026. Backed by the iconic American luxury brand, the team is powered by Ferrari engines in their debut season. With experienced drivers Valtteri Bottas and Sergio Perez, Cadillac aims to build a competitive foundation for the long term."
  },
  {
    name: "Aston Martin",
    id: "astonmartin",
    color: "#229971",
    colorRgb: "34,153,113",
    position: 11,
    principal: "Andy Cowell",
    base: "Silverstone, UK",
    chassis: "AMR26",
    powerUnit: "Honda RA626H",
    drivers: ["Fernando Alonso", "Lance Stroll"],
    driverCodes: ["ALO", "STR"],
    driverNos: [14, 18],
    points: 0,
    wins: 0,
    podiums: 0,
    poles: 0,
    founded: 2021,
    championships: 0,
    fastestLaps: 0,
    history: "Aston Martin returned to Formula 1 as a constructor in 2021 when Lawrence Stroll rebranded Racing Point. With the iconic British luxury brand livery and Fernando Alonso joining in 2023, the team made significant strides. The 2026 Honda power unit partnership marks a major new chapter."
  }
];

function getCarSilhouetteSVG(color) {
  return `<svg viewBox="0 0 600 180" class="car-svg" xmlns="http://www.w3.org/2000/svg">
  <ellipse cx="300" cy="120" rx="220" ry="28" fill="${color}"/>
  <ellipse cx="270" cy="98" rx="70" ry="22" fill="${color}"/>
  <path d="M230 98 Q270 72 310 98" stroke="#c0c0b8" stroke-width="4" fill="none"/>
  <rect x="60" y="130" width="80" height="6" rx="2" fill="${color}"/>
  <rect x="460" y="88" width="60" height="5" rx="2" fill="${color}"/>
  <ellipse cx="140" cy="148" rx="30" ry="30" fill="#111" stroke="#333" stroke-width="3"/>
  <ellipse cx="140" cy="148" rx="16" ry="16" fill="#222"/>
  <ellipse cx="430" cy="148" rx="34" ry="34" fill="#111" stroke="#333" stroke-width="3"/>
  <ellipse cx="430" cy="148" rx="18" ry="18" fill="#222"/>
  <text x="300" y="118" font-family="Bebas Neue" font-size="20"
    fill="rgba(255,255,255,0.15)" text-anchor="middle">#1</text>
</svg>`;
}

function scrollToContent(el) {
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function initTeams() {
  const section = document.getElementById('teams');
  if (!section) return;

  const maxPoints = Math.max(...teams2026.map(t => t.points));
  let currentSort = 'position';
  let currentTeams = [...teams2026];

  function renderAll() {
    section.innerHTML = '';

    const standingsHTML = teams2026
      .slice()
      .sort((a, b) => b.points - a.points)
      .map(t => `
        <div class="champ-bar-row">
          <span class="champ-bar-label" style="color: ${t.color}">${t.name}</span>
          <div class="champ-bar-track">
            <div class="champ-bar-fill" 
                 data-width="${(t.points / maxPoints * 100).toFixed(1)}" 
                 style="background: ${t.color}; color: ${t.color};"></div>
          </div>
          <span class="champ-bar-pts">${t.points} PTS</span>
        </div>
      `).join('');

    const cardsHTML = currentTeams.map((t, i) => `
      <div class="team-card" 
           data-team-idx="${teams2026.indexOf(t)}" 
           style="--team-color: ${t.color}; --team-color-rgb: ${t.colorRgb};">
        <div class="team-car-section">
          <div class="team-car-container">
            ${getCarSilhouetteSVG(t.color)}
            <div class="car-shadow"></div>
          </div>
        </div>
        <div class="team-info">
          <div class="team-info-header">
            <h3>${t.name}</h3>
            <span class="team-position">#P${t.position}</span>
          </div>
          <div class="team-divider"></div>
          <div class="team-detail-row">
            <span class="team-detail-label">Principal</span>
            <span class="team-detail-value">${t.principal}</span>
          </div>
          <div class="team-detail-row">
            <span class="team-detail-label">Base</span>
            <span class="team-detail-value">${t.base}</span>
          </div>
          <div class="team-detail-row">
            <span class="team-detail-label">Power Unit</span>
            <span class="team-detail-value">${t.powerUnit}</span>
          </div>
          <div class="team-detail-row">
            <span class="team-detail-label">Chassis</span>
            <span class="team-detail-value">${t.chassis}</span>
          </div>
          <div class="team-divider"></div>
          <div class="team-drivers-row">Drivers: ${t.driverCodes[0]} · ${t.driverCodes[1]}</div>
          <div class="team-stats-row">
            <span class="team-stat">Points: <strong>${t.points}</strong></span>
            <span class="team-stat">Wins: <strong>${t.wins}</strong></span>
          </div>
          <span class="team-view-profile">VIEW FULL PROFILE →</span>
        </div>
      </div>
    `).join('');

    section.innerHTML = `
      <div class="champ-standings-bar" id="champ-standings">
        <h3>CONSTRUCTORS CHAMPIONSHIP 2026</h3>
        ${standingsHTML}
      </div>
      <div class="teams-filter-bar">
        <button class="filter-btn ${currentSort === 'position' ? 'active' : ''}" data-sort="position">ALL TEAMS</button>
        <button class="filter-btn ${currentSort === 'points' ? 'active' : ''}" data-sort="points">BY POINTS ↓</button>
        <button class="filter-btn ${currentSort === 'wins' ? 'active' : ''}" data-sort="wins">BY WINS ↓</button>
        <input type="text" class="filter-search" id="team-search" placeholder="Search teams..." />
      </div>
      <div class="teams-layout" id="teams-grid">
        ${cardsHTML}
      </div>
      <div class="team-modal" id="team-modal">
        <div class="modal-inner" id="modal-inner">
          <button class="modal-close-btn" id="modal-close">&times;</button>
          <div id="modal-content"></div>
        </div>
      </div>
    `;

    attachCardEvents();
    attachFilterEvents();
    attachModalEvents();
    initBarAnimations();
    initCardAnimations();
  }

  function attachCardEvents() {
    document.querySelectorAll('.team-card').forEach(card => {
      card.addEventListener('click', () => {
        const idx = parseInt(card.getAttribute('data-team-idx'));
        openModal(teams2026[idx]);
      });
    });
  }

  function attachFilterEvents() {
    document.querySelectorAll('.filter-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const sort = btn.getAttribute('data-sort');
        currentSort = sort;
        if (sort === 'points') {
          currentTeams = [...teams2026].sort((a, b) => b.points - a.points);
        } else if (sort === 'wins') {
          currentTeams = [...teams2026].sort((a, b) => b.wins - a.wins || b.points - a.points);
        } else {
          currentTeams = [...teams2026].sort((a, b) => a.position - b.position);
        }
        renderAll();
        const firstCard = document.querySelector('.team-card');
        if (firstCard) setTimeout(() => scrollToContent(firstCard), 50);
      });
    });
    const searchInput = document.getElementById('team-search');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        const q = e.target.value.toLowerCase();
        document.querySelectorAll('.team-card').forEach(card => {
          const idx = parseInt(card.getAttribute('data-team-idx'));
          const team = teams2026[idx];
          const match = team.name.toLowerCase().includes(q) ||
                        team.principal.toLowerCase().includes(q) ||
                        team.drivers.some(d => d.toLowerCase().includes(q)) ||
                        team.base.toLowerCase().includes(q);
          card.style.display = match ? '' : 'none';
        });
      });
    }
  }

  function attachModalEvents() {
    const modal = document.getElementById('team-modal');
    const closeBtn = document.getElementById('modal-close');
    if (!modal) return;
    closeBtn.addEventListener('click', () => modal.classList.remove('open'));
    modal.addEventListener('click', (e) => { if (e.target === modal) modal.classList.remove('open'); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') modal.classList.remove('open'); });
  }

  function openModal(team) {
    const modal = document.getElementById('team-modal');
    const inner = document.getElementById('modal-inner');
    const content = document.getElementById('modal-content');
    inner.style.setProperty('--team-color', team.color);
    inner.style.setProperty('--team-color-rgb', team.colorRgb);
    inner.style.borderTopColor = team.color;
    content.innerHTML = `
      <div class="team-car-container modal-car-img-container">
        ${getCarSilhouetteSVG(team.color)}
        <div class="car-shadow"></div>
      </div>
      <div class="modal-team-header">
        <span class="modal-team-name">${team.name}</span>
        <span class="modal-team-founded">Founded: ${team.founded}</span>
      </div>
      <div class="modal-divider"></div>
      <div class="modal-stats-grid">
        <div class="modal-stat-item"><span class="modal-stat-label">Principal</span><span class="modal-stat-value">${team.principal}</span></div>
        <div class="modal-stat-item"><span class="modal-stat-label">Championships</span><span class="modal-stat-value">${team.championships}</span></div>
        <div class="modal-stat-item"><span class="modal-stat-label">Base</span><span class="modal-stat-value">${team.base}</span></div>
        <div class="modal-stat-item"><span class="modal-stat-label">2026 Wins</span><span class="modal-stat-value">${team.wins}</span></div>
        <div class="modal-stat-item"><span class="modal-stat-label">Chassis</span><span class="modal-stat-value">${team.chassis}</span></div>
        <div class="modal-stat-item"><span class="modal-stat-label">2026 Poles</span><span class="modal-stat-value">${team.poles}</span></div>
        <div class="modal-stat-item"><span class="modal-stat-label">Power Unit</span><span class="modal-stat-value">${team.powerUnit}</span></div>
        <div class="modal-stat-item"><span class="modal-stat-label">2026 Podiums</span><span class="modal-stat-value">${team.podiums}</span></div>
      </div>
      <div class="modal-section-title">DRIVERS 2026</div>
      ${team.drivers.map((d, i) => `
        <div class="modal-driver-row">
          <span class="modal-driver-number" style="color: ${team.color}">#${team.driverNos[i]}</span>
          <span class="modal-driver-name">${d}</span>
        </div>
      `).join('')}
      <div class="modal-section-title">TEAM HISTORY</div>
      <p class="modal-history-text">${team.history}</p>
      <div class="modal-section-title">2026 SEASON STATS</div>
      <div class="modal-season-stats">
        <div class="modal-season-stat"><span class="modal-season-stat-value" style="color: ${team.color}">${team.points}</span><span class="modal-season-stat-label">Points</span></div>
        <div class="modal-season-stat"><span class="modal-season-stat-value" style="color: ${team.color}">${team.wins}</span><span class="modal-season-stat-label">Wins</span></div>
        <div class="modal-season-stat"><span class="modal-season-stat-value" style="color: ${team.color}">${team.podiums}</span><span class="modal-season-stat-label">Podiums</span></div>
      </div>
    `;
    modal.classList.add('open');
  }

  function initBarAnimations() {
    const standingsEl = document.getElementById('champ-standings');
    if (!standingsEl) return;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const bars = entry.target.querySelectorAll('.champ-bar-fill');
          bars.forEach((bar, i) => {
            setTimeout(() => { bar.style.width = bar.getAttribute('data-width') + '%'; bar.classList.add('animated'); }, i * 100);
          });
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.2 });
    observer.observe(standingsEl);
  }

  function initCardAnimations() {
    const cards = document.querySelectorAll('.team-card');
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const idx = Array.from(cards).indexOf(entry.target);
          setTimeout(() => { entry.target.style.opacity = '1'; entry.target.style.transform = 'translateX(0)'; }, idx * 120);
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    cards.forEach(card => {
      card.style.opacity = '0';
      card.style.transform = 'translateX(-30px)';
      card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
      obs.observe(card);
    });
  }

  renderAll();
}

document.addEventListener('DOMContentLoaded', initTeams);
})();



