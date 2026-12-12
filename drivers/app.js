/* ================================================================
   F1 HUB — Drivers Page: Combined JS
   Merged: data + drivers.js + drivers-upgrade.js
   Self-contained — no module imports.
   ================================================================ */
(function() {
"use strict";

/* ── F1 2026 Data ── */
const drivers = [
  { id:'ANT',name:'Kimi Antonelli',team:'mercedes',number:12,country:'IT',points:100,wins:3,poles:3,image:'images/ANT.jpg' },
  { id:'RUS',name:'George Russell',team:'mercedes',number:63,country:'GB',points:80,wins:1,poles:1,image:'images/RUS.jpg' },
  { id:'LEC',name:'Charles Leclerc',team:'ferrari',number:16,country:'MC',points:59,wins:0,poles:0,image:'images/LEC.jpg' },
  { id:'NOR',name:'Lando Norris',team:'mclaren',number:4,country:'GB',points:51,wins:0,poles:0,image:'images/NOR.jpg' },
  { id:'HAM',name:'Lewis Hamilton',team:'ferrari',number:44,country:'GB',points:51,wins:0,poles:0,image:'images/HAM.jpg' },
  { id:'PIA',name:'Oscar Piastri',team:'mclaren',number:81,country:'AU',points:43,wins:0,poles:0,image:'images/PIA.jpg' },
  { id:'VER',name:'Max Verstappen',team:'redbull',number:1,country:'NL',points:26,wins:0,poles:0,image:'images/VER.jpg' },
  { id:'BEA',name:'Oliver Bearman',team:'haas',number:87,country:'GB',points:17,wins:0,poles:0,image:'images/BEA.jpg' },
  { id:'GAS',name:'Pierre Gasly',team:'alpine',number:10,country:'FR',points:16,wins:0,poles:0,image:'images/GAS.jpg' },
  { id:'LAW',name:'Liam Lawson',team:'racingbulls',number:30,country:'NZ',points:10,wins:0,poles:0,image:'images/LAW.jpg' },
  { id:'COL',name:'Franco Colapinto',team:'alpine',number:43,country:'AR',points:7,wins:0,poles:0,image:'images/COL.jpg' },
  { id:'LIN',name:'Arvid Lindblad',team:'racingbulls',number:41,country:'GB',points:4,wins:0,poles:0,image:'images/LIN.jpg' },
  { id:'HAD',name:'Isack Hadjar',team:'redbull',number:6,country:'FR',points:4,wins:0,poles:0,image:'images/HAD.jpg' },
  { id:'SAI',name:'Carlos Sainz',team:'williams',number:55,country:'ES',points:4,wins:0,poles:0,image:'images/SAI.jpg' },
  { id:'BOR',name:'Gabriel Bortoleto',team:'audi',number:5,country:'BR',points:4,wins:0,poles:0,image:'images/BOR.jpg' },
  { id:'OCO',name:'Esteban Ocon',team:'haas',number:31,country:'FR',points:1,wins:0,poles:0,image:'images/OCO.jpg' },
  { id:'ALB',name:'Alexander Albon',team:'williams',number:23,country:'TH',points:1,wins:0,poles:0,image:'images/ALB.jpg' },
  { id:'HUL',name:'Nico Hulkenberg',team:'audi',number:27,country:'DE',points:0,wins:0,poles:0,image:'images/HUL.jpg' },
  { id:'BOT',name:'Valtteri Bottas',team:'cadillac',number:77,country:'FI',points:0,wins:0,poles:0,image:'images/BOT.jpg' },
  { id:'PER',name:'Sergio Perez',team:'cadillac',number:11,country:'MX',points:0,wins:0,poles:0,image:'images/PER.jpg' },
  { id:'ALO',name:'Fernando Alonso',team:'astonmartin',number:14,country:'ES',points:0,wins:0,poles:0,image:'images/ALO.jpg' },
  { id:'STR',name:'Lance Stroll',team:'astonmartin',number:18,country:'CA',points:0,wins:0,poles:0,image:'images/STR.jpg' }
];

const teamColors = {
  'redbull':'#3671C6','ferrari':'#E8002D','mercedes':'#27F4D2','mclaren':'#FF8000',
  'astonmartin':'#229971','alpine':'#FF87BC','williams':'#64C4FF','racingbulls':'#6692FF',
  'audi':'#F50537','haas':'#B6BABD','cadillac':'#FFB81C'
};
const teamNames = {
  'redbull':'Red Bull','ferrari':'Ferrari','mercedes':'Mercedes','mclaren':'McLaren',
  'astonmartin':'Aston Martin','alpine':'Alpine','williams':'Williams','racingbulls':'Racing Bulls',
  'audi':'Audi','haas':'Haas','cadillac':'Cadillac'
};
const countryFlags = {
  'NL':'🇳🇱','MX':'🇲🇽','GB':'🇬🇧','MC':'🇲🇨','ES':'🇪🇸','AU':'🇦🇺','FI':'🇫🇮',
  'DE':'🇩🇪','TH':'🇹🇭','FR':'🇫🇷','CA':'🇨🇦','IT':'🇮🇹','AR':'🇦🇷','NZ':'🇳🇿','BR':'🇧🇷'
};
const driverBios = {
  'VER':{dob:'Sep 30, 1997',birthplace:'Hasselt, Belgium',debut:'2015 Australian GP',firstWin:'2016 Spanish GP',championships:4,podiums:110,fastestLaps:31},
  'HAD':{dob:'Sep 28, 2004',birthplace:'Paris, France',debut:'2026 Australian GP',firstWin:'N/A',championships:0,podiums:0,fastestLaps:0},
  'HAM':{dob:'Jan 7, 1985',birthplace:'Stevenage, England',debut:'2007 Australian GP',firstWin:'2007 Canadian GP',championships:7,podiums:201,fastestLaps:67},
  'LEC':{dob:'Oct 16, 1997',birthplace:'Monte Carlo, Monaco',debut:'2018 Australian GP',firstWin:'2019 Belgian GP',championships:0,podiums:38,fastestLaps:10},
  'RUS':{dob:'Feb 15, 1998',birthplace:"King's Lynn, England",debut:'2019 Australian GP',firstWin:'2022 Brazilian GP',championships:0,podiums:14,fastestLaps:8},
  'ANT':{dob:'Aug 25, 2006',birthplace:'Bologna, Italy',debut:'2025 Australian GP',firstWin:'2026 Australian GP',championships:0,podiums:3,fastestLaps:0},
  'NOR':{dob:'Nov 13, 1999',birthplace:'Bristol, England',debut:'2019 Australian GP',firstWin:'2024 Miami GP',championships:0,podiums:21,fastestLaps:9},
  'PIA':{dob:'Apr 6, 2001',birthplace:'Melbourne, Australia',debut:'2023 Bahrain GP',firstWin:'2024 Hungarian GP',championships:0,podiums:8,fastestLaps:3},
  'ALO':{dob:'Jul 29, 1981',birthplace:'Oviedo, Spain',debut:'2001 Australian GP',firstWin:'2003 Hungarian GP',championships:2,podiums:106,fastestLaps:24},
  'STR':{dob:'Oct 29, 1998',birthplace:'Montreal, Canada',debut:'2017 Australian GP',firstWin:'N/A',championships:0,podiums:3,fastestLaps:0},
  'ALB':{dob:'Mar 23, 1996',birthplace:'London, England',debut:'2019 Australian GP',firstWin:'N/A',championships:0,podiums:2,fastestLaps:1},
  'SAI':{dob:'Sep 1, 1994',birthplace:'Madrid, Spain',debut:'2015 Australian GP',firstWin:'2022 British GP',championships:0,podiums:25,fastestLaps:5},
  'GAS':{dob:'Feb 7, 1996',birthplace:'Rouen, France',debut:'2017 Malaysian GP',firstWin:'2020 Italian GP',championships:0,podiums:5,fastestLaps:3},
  'COL':{dob:'May 27, 2003',birthplace:'Buenos Aires, Argentina',debut:'2024 Italian GP',firstWin:'N/A',championships:0,podiums:0,fastestLaps:0},
  'OCO':{dob:'Sep 17, 1996',birthplace:'Évreux, France',debut:'2016 Belgian GP',firstWin:'2021 Hungarian GP',championships:0,podiums:3,fastestLaps:1},
  'BEA':{dob:'May 8, 2005',birthplace:'Chelmsford, England',debut:'2024 Saudi Arabian GP',firstWin:'N/A',championships:0,podiums:0,fastestLaps:0},
  'LAW':{dob:'Feb 11, 2002',birthplace:'Hastings, New Zealand',debut:'2023 Dutch GP',firstWin:'N/A',championships:0,podiums:0,fastestLaps:0},
  'LIN':{dob:'Apr 16, 2006',birthplace:'London, England',debut:'2026 Australian GP',firstWin:'N/A',championships:0,podiums:0,fastestLaps:0},
  'HUL':{dob:'Aug 19, 1987',birthplace:'Emmerich, Germany',debut:'2010 Bahrain GP',firstWin:'N/A',championships:0,podiums:0,fastestLaps:2},
  'BOR':{dob:'Oct 14, 2004',birthplace:'São Paulo, Brazil',debut:'2026 Australian GP',firstWin:'N/A',championships:0,podiums:0,fastestLaps:0},
  'PER':{dob:'Jan 26, 1990',birthplace:'Guadalajara, Mexico',debut:'2011 Australian GP',firstWin:'2020 Sakhir GP',championships:0,podiums:39,fastestLaps:12},
  'BOT':{dob:'Aug 28, 1989',birthplace:'Nastola, Finland',debut:'2013 Australian GP',firstWin:'2017 Russian GP',championships:0,podiums:67,fastestLaps:19}
};

/* ── Utility ── */
function scrollToContent(el) {
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

/* ── Main Init ── */
function initDriversPage() {
  const section = document.getElementById('drivers');
  if (!section) return;
  section.style.opacity = '1';
  section.style.transform = 'none';

  const maxPoints = Math.max(...drivers.map(d => d.points));
  const sortedDrivers = [...drivers].sort((a, b) => b.points - a.points);
  const uniqueTeams = [...new Set(drivers.map(d => d.team))];

  // Filter bar
  const filterBtns = `
    <div class="filter-bar">
      <button class="filter-btn active" data-team="all">ALL DRIVERS</button>
      ${uniqueTeams.map(t => `
        <button class="filter-btn" data-team="${t}" style="--btn-accent: ${teamColors[t]}">${teamNames[t] || t}</button>
      `).join('')}
    </div>`;

  // Driver cards
  const cardsHTML = drivers.map(d => {
    const tc = teamColors[d.team] || '#333';
    const tn = teamNames[d.team] || d.team;
    const flag = countryFlags[d.country] || '';
    const bio = driverBios[d.id] || {};
    const pct = maxPoints > 0 ? Math.round((d.points / maxPoints) * 100) : 0;
    return `
      <div class="driver-card-premium animate-on-scroll"
           data-team="${d.team}" data-driver-id="${d.id}"
           style="background-image: url('${d.image}'); --team-color: ${tc};">
        <div class="driver-flag">${flag} <span class="country-code">${d.country}</span></div>
        <div class="driver-number-watermark">${d.number}</div>
        <div class="driver-card-info">
          <div class="driver-team-label">${tn}</div>
          <div class="driver-card-name">${d.name.split(' ')[0]}<span>${d.name.split(' ').slice(1).join(' ')}</span></div>
          <div class="driver-points-badge">${d.points} PTS</div>
        </div>
        <div class="driver-hover-panel">
          <div class="hover-stat-grid">
            <div class="hover-stat"><div class="label">Points</div><div class="value">${d.points}</div></div>
            <div class="hover-stat"><div class="label">Wins</div><div class="value">${d.wins}</div></div>
            <div class="hover-stat"><div class="label">Poles</div><div class="value">${d.poles}</div></div>
            <div class="hover-stat"><div class="label">Podiums</div><div class="value">${bio.podiums || 0}</div></div>
            <div class="hover-stat"><div class="label">Fastest</div><div class="value">${bio.fastestLaps || 0}</div></div>
            <div class="hover-stat"><div class="label">Champs</div><div class="value">${bio.championships || 0}</div></div>
          </div>
          <div class="points-bar-bg"><div class="points-bar-fill" style="width: ${pct}%"></div></div>
          <div class="hover-driver-bio">${flag} ${d.country} · DOB: ${bio.dob || 'N/A'} · Debut: ${bio.debut || 'N/A'}</div>
        </div>
      </div>`;
  }).join('');

  // Championship standings
  const standingsHTML = sortedDrivers.map((d, i) => {
    const tc = teamColors[d.team] || '#333';
    const pct = maxPoints > 0 ? Math.round((d.points / maxPoints) * 100) : 0;
    return `
      <div class="standings-row animate-on-scroll" data-pts-pct="${pct}">
        <div class="standings-pos ${i < 3 ? 'top3' : ''}">P${i + 1}</div>
        <div class="standings-driver-name">${d.name.split(' ').pop()}</div>
        <div class="standings-bar-wrapper"><div class="standings-bar" style="background: ${tc}; width: 0;"></div></div>
        <div class="standings-pts">${d.points} PTS</div>
      </div>`;
  }).join('');

  // Render
  section.innerHTML = `
    <div class="container">
      ${filterBtns}
      <div class="drivers-grid-premium" id="drivers-grid-premium">${cardsHTML}</div>
      <div class="championship-section">
        <h2>Drivers Championship 2026</h2>
        <div class="standings-bar-chart" id="standings-chart">${standingsHTML}</div>
      </div>
    </div>`;

  // === INTERACTIVITY ===

  // Team filter
  const filterButtons = document.querySelectorAll('.filter-btn');
  const driverCards = document.querySelectorAll('.driver-card-premium');
  
  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const team = btn.dataset.team;
      filterButtons.forEach(b => b.classList.toggle('active', b === btn));
      scrollToContent(document.getElementById('drivers-grid-premium'));

      // FLIP: First (Record initial positions)
      const first = Array.from(driverCards).map(c => c.getBoundingClientRect());

      driverCards.forEach(card => {
        const isMatch = team === 'all' || card.dataset.team === team;
        
        if (isMatch) {
          card.style.display = 'block';
          // Start appearing
          requestAnimationFrame(() => card.classList.remove('filtered-out'));
        } else {
          card.classList.add('filtered-out');
          // Hide after transition
          setTimeout(() => {
             if (card.classList.contains('filtered-out')) card.style.display = 'none';
          }, 500);
        }
      });

      // FLIP: Last (Wait for reflow then record new positions)
      // We use requestAnimationFrame to ensure the display: block has taken effect for the 'Match' cards
      requestAnimationFrame(() => {
        const last = Array.from(driverCards).map(c => c.getBoundingClientRect());

        driverCards.forEach((card, i) => {
          const isMatch = team === 'all' || card.dataset.team === team;
          if (isMatch) {
            const dx = first[i].left - last[i].left;
            const dy = first[i].top - last[i].top;

            if (dx !== 0 || dy !== 0) {
              // FLIP: Invert
              card.style.transition = 'none';
              card.style.transform = `translate(${dx}px, ${dy}px)`;
              
              // FLIP: Play
              requestAnimationFrame(() => {
                card.style.transition = ''; // Re-enable CSS transition
                card.style.transform = '';
              });
            }
          }
        });
      });
    });
  });

  // 3D tilt
  driverCards.forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `perspective(800px) rotateY(${x*6}deg) rotateX(${-y*6}deg) translateY(-8px)`;
    });
    card.addEventListener('mouseleave', () => { card.style.transform = ''; });
  });

  // Championship bar animation
  const chartObs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const bar = entry.target.querySelector('.standings-bar');
        const pct = entry.target.dataset.ptsPct;
        if (bar) setTimeout(() => { bar.style.width = pct + '%'; }, 100);
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1 });
  document.querySelectorAll('.standings-row').forEach(row => chartObs.observe(row));

  // Card scroll-enter
  const cardObs = new IntersectionObserver(entries => {
    entries.forEach(entry => { if (entry.isIntersecting) entry.target.classList.add('visible'); });
  }, { threshold: 0.1 });
  driverCards.forEach(card => cardObs.observe(card));

  // Driver detail modal
  const modal = document.createElement('div');
  modal.className = 'driver-modal-overlay';
  modal.id = 'driver-modal';
  document.body.appendChild(modal);

  driverCards.forEach(card => {
    card.addEventListener('click', () => {
      const dId = card.dataset.driverId;
      const d = drivers.find(dr => dr.id === dId);
      if (!d) return;
      const tc = teamColors[d.team] || '#333';
      const tn = teamNames[d.team] || d.team;
      const bio = driverBios[d.id] || {};
      const flag = countryFlags[d.country] || '';

      modal.innerHTML = `
        <button class="modal-close" id="modal-close-btn">✕</button>
        <div class="modal-image-side" style="background-image: url('${d.image}');"></div>
        <div class="modal-info-side">
          <div class="modal-driver-number">#${d.number}</div>
          <div class="modal-driver-name">${d.name.toUpperCase()}</div>
          <div class="modal-driver-team" style="--team-color: ${tc}">${tn} · ${flag} ${d.country}</div>
          <div class="modal-section-label">Career Stats</div>
          <div class="modal-stats-grid">
            <div class="modal-stat"><div class="val">${bio.championships||0}</div><div class="lbl">Championships</div></div>
            <div class="modal-stat"><div class="val">${d.wins}</div><div class="lbl">Wins</div></div>
            <div class="modal-stat"><div class="val">${d.poles}</div><div class="lbl">Poles</div></div>
            <div class="modal-stat"><div class="val">${bio.podiums||0}</div><div class="lbl">Podiums</div></div>
            <div class="modal-stat"><div class="val">${bio.fastestLaps||0}</div><div class="lbl">Fastest Laps</div></div>
            <div class="modal-stat"><div class="val">${d.points}</div><div class="lbl">2026 Points</div></div>
          </div>
          <div class="modal-section-label">2026 Season</div>
          <div class="modal-stats-grid">
            <div class="modal-stat"><div class="val">${d.points}</div><div class="lbl">Points</div></div>
            <div class="modal-stat"><div class="val">P${[...drivers].sort((a,b)=>b.points-a.points).findIndex(dr=>dr.id===d.id)+1}</div><div class="lbl">Position</div></div>
            <div class="modal-stat"><div class="val">${d.wins}</div><div class="lbl">Wins</div></div>
          </div>
          <div class="modal-section-label">Biography</div>
          <div class="modal-bio">Born: ${bio.dob||'N/A'} · ${bio.birthplace||'N/A'}<br>F1 Debut: ${bio.debut||'N/A'}<br>First Win: ${bio.firstWin||'N/A'}</div>
        </div>`;
      modal.classList.add('open');
      document.body.style.overflow = 'hidden';
      document.getElementById('modal-close-btn').addEventListener('click', () => {
        modal.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  });

  modal.addEventListener('click', e => {
    if (e.target === modal) { modal.classList.remove('open'); document.body.style.overflow = ''; }
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && modal.classList.contains('open')) { modal.classList.remove('open'); document.body.style.overflow = ''; }
  });
}

/* ── Boot ── */
document.addEventListener('DOMContentLoaded', () => {
  const navToggle = document.getElementById('nav-toggle');
  const navLinks = document.getElementById('nav-links');
  if (navToggle) navToggle.addEventListener('click', () => navLinks.classList.toggle('open'));
  initDriversPage();
});
})();



