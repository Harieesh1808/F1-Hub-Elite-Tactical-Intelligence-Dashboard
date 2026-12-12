const hexToRgba = (hex, alpha) => {
    const [r, g, b] = hex.match(/\w\w/g).map(x => parseInt(x, 16));
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
};

const colors = { mercedes: '#00D2BE', ferrari: '#DC0000', mclaren: '#FF8700', redbull: '#3671C6', aston: '#006F62', williams: '#005AFF' };
const gridConfig = { color: 'rgba(192, 192, 184, 0.15)', borderColor: 'transparent', drawBorder: false };

Object.assign(Chart.defaults, {
    color: '#C0C0B8',
    font: { family: "'Inter', sans-serif", size: 11 },
    animation: { duration: 400, easing: 'easeOutQuart' },
    plugins: { tooltip: { enabled: false } }
});

const handleTouchReset = (cb) => {
    let timeout;
    return (e) => { 
        if (e.native && e.native.type.includes('touch')) {
            clearTimeout(timeout); timeout = setTimeout(cb, 2000); 
        }
    };
};

// 1. Driver Points Chart
const drvLabels = ['ANTONELLI', 'RUSSELL', 'LECLERC', 'NORRIS', 'HAMILTON', 'PIASTRI', 'VERSTAPPEN', 'BEARMAN', 'GASLY', 'LAWSON'];
const drvData = [100, 80, 59, 51, 51, 43, 26, 17, 16, 10];
const drvBg = [colors.mercedes, colors.mercedes, colors.ferrari, colors.mclaren, colors.ferrari, colors.mclaren, colors.redbull, '#B6BABD', '#FF87BC', '#6692FF'];

let activeDrv = -1;
const drvChart = new Chart(document.getElementById('driverPointsChart'), {
    type: 'bar',
    data: { labels: drvLabels, datasets: [{ data: drvData, backgroundColor: [...drvBg], borderWidth: 0 }] },
    options: {
        indexAxis: 'y', responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } },
        scales: { 
            x: { grid: gridConfig, ticks: { display: false } }, 
            y: { grid: { display: false }, ticks: { color: '#C0C0B8' }, categoryPercentage: 0.7, barPercentage: 0.7 } 
        },
        onHover: (e, el, chart) => {
            const scan = document.getElementById('drv-scan'), glow = document.getElementById('drv-glow'), lbl = document.getElementById('drv-lbl');
            const reset = () => {
                if (activeDrv === -1) return;
                activeDrv = -1; chart.data.datasets[0].backgroundColor = [...drvBg]; chart.update();
                [scan, glow, lbl].forEach(m => m.classList.remove('active', 'active-side'));
            };
            const touchReset = handleTouchReset(reset);
            if (!el.length) return reset();
            touchReset(e);
            const idx = el[0].index;
            if (activeDrv === idx) return;
            activeDrv = idx;
            const bar = chart.getDatasetMeta(0).data[idx], color = drvBg[idx];
            chart.data.datasets[0].backgroundColor = drvBg.map((c, i) => i === idx ? c : hexToRgba(c, 0.25));
            chart.update('none');
            Object.assign(scan.style, { top: bar.y + 'px', backgroundColor: color }); scan.classList.add('active');
            Object.assign(glow.style, { top: (bar.y - bar.height/2) + 'px', left: bar.base + 'px', width: bar.width + 'px', height: bar.height + 'px', boxShadow: `0 0 20px ${color}`, backgroundColor: color }); glow.classList.add('active');
            Object.assign(lbl.style, { top: bar.y + 'px', left: bar.x + 'px', borderColor: color });
            lbl.querySelector('.lbl-txt').innerText = drvLabels[idx];
            lbl.querySelector('.val').innerText = drvData[idx] + ' PTS';
            lbl.classList.add('active-side');
        }
    }
});

// 2. Constructors Donut
const donutLabels = ['Mercedes', 'Ferrari', 'McLaren', 'Red Bull', 'Alpine', 'Haas'], donutDataArr = [180, 110, 94, 30, 23, 18], donutBgArr = [colors.mercedes, colors.ferrari, colors.mclaren, colors.redbull, '#FF87BC', '#B6BABD'];
let activeDonut = -1, donutRaf;
const donutChart = new Chart(document.getElementById('constructorDonutChart'), {
    type: 'doughnut',
    data: { labels: donutLabels, datasets: [{ data: donutDataArr, backgroundColor: [...donutBgArr], borderWidth: 1, borderColor: '#161616' }] },
    options: {
        responsive: true, maintainAspectRatio: false, cutout: '75%', plugins: { legend: { display: false } },
        onHover: (e, el, chart) => {
            const name = document.getElementById('donut-name'), pts = document.getElementById('donut-pts');
            const reset = () => {
                if (activeDonut === -1) return;
                activeDonut = -1; chart.data.datasets[0].backgroundColor = [...donutBgArr]; 
                Object.assign(chart.data.datasets[0], { hoverOffset: 0, borderWidth: 1, borderColor: '#161616' });
                chart.update(); cancelAnimationFrame(donutRaf);
                name.innerText = 'CONSTRUCTORS'; name.style.color = 'var(--detail)'; pts.innerText = '';
            };
            const touchReset = handleTouchReset(reset);
            if (!el.length) return reset();
            touchReset(e);
            const idx = el[0].index;
            if (activeDonut === idx) return;
            activeDonut = idx;
            const color = donutBgArr[idx], target = donutDataArr[idx];
            chart.data.datasets[0].backgroundColor = donutBgArr.map((c, i) => i === idx ? c : hexToRgba(c, 0.3));
            Object.assign(chart.data.datasets[0], { borderWidth: donutBgArr.map((_, i) => i === idx ? 3 : 1), borderColor: donutBgArr.map((_, i) => i === idx ? 'white' : '#161616'), hoverOffset: 24 });
            chart.update('none');
            name.innerText = donutLabels[idx]; name.style.color = color;
            cancelAnimationFrame(donutRaf);
            let start = null;
            const step = (ts) => {
                if(!start) start = ts;
                const prog = Math.min((ts - start) / 600, 1), ease = 1 - Math.pow(1 - prog, 3);
                pts.innerText = Math.floor(ease * target) + ' PTS';
                if(prog < 1) donutRaf = requestAnimationFrame(step);
            };
            donutRaf = requestAnimationFrame(step);
        }
    }
});

const constLeg = document.getElementById('constructorLegend');
if (constLeg) donutLabels.forEach((label, i) => {
    constLeg.innerHTML += `<div class="legend-item" style="justify-content: space-between; width: 100%;"><div style="display: flex; align-items: center; gap: 0.5rem;"><div class="legend-color" style="background-color: ${donutBgArr[i]}"></div>${label}</div><span class="bebas" style="font-size: 1.1rem; color: #E8E6E1;">${donutDataArr[i]} PTS</span></div>`;
});

// 3. Progression Chart
const lineColors = [colors.mercedes, colors.mercedes, colors.ferrari, colors.mclaren, colors.ferrari, colors.mclaren], lineDash = [[], [5,5], [], [5,5], [], [5,5]];
let activeLineDs = -1, activeLineIdx = -1;
const progChart = new Chart(document.getElementById('progressionChart'), {
    type: 'line',
    data: {
        labels: ['AUS', 'CHN', 'JPN', 'MIA'],
        datasets: ['Antonelli', 'Russell', 'Leclerc', 'Norris', 'Hamilton', 'Piastri'].map((l, i) => ({
            label: l, data: [[18, 43, 75, 100], [25, 43, 62, 80], [15, 33, 47, 59], [8, 22, 33, 51], [12, 30, 43, 51], [6, 18, 28, 43]][i], 
            borderColor: lineColors[i], backgroundColor: lineColors[i], borderDash: lineDash[i], borderWidth: 2, pointRadius: 4, fill: false
        }))
    },
    options: {
        responsive: true, maintainAspectRatio: false, interaction: { mode: 'nearest', intersect: false },
        plugins: { legend: { display: false } },
        scales: { x: { grid: { display: false } }, y: { grid: gridConfig, ticks: { stepSize: 20 } } },
        onHover: (e, el, chart) => {
            const lbl = document.getElementById('prog-lbl');
            const reset = () => {
                if (activeLineDs === -1) return;
                activeLineDs = -1; chart.data.datasets.forEach((ds, i) => Object.assign(ds, { borderWidth: 2, borderColor: lineColors[i], backgroundColor: lineColors[i], fill: false, pointRadius: 4 }));
                chart.update(); lbl.classList.remove('active');
            };
            if (!el.length) return reset();
            const { datasetIndex: dsIdx, index: iIdx } = el[0];
            if (activeLineDs === dsIdx && activeLineIdx === iIdx) return;
            activeLineDs = dsIdx; activeLineIdx = iIdx;
            chart.data.datasets.forEach((ds, i) => {
                const isActive = i === dsIdx;
                Object.assign(ds, {
                    borderWidth: isActive ? 3 : 0.5, borderColor: isActive ? lineColors[i] : hexToRgba(lineColors[i], 0.15),
                    fill: isActive, backgroundColor: isActive ? hexToRgba(lineColors[i], 0.2) : hexToRgba(lineColors[i], 0.15),
                    pointRadius: ds.data.map((_, j) => isActive && j === iIdx ? 10 : 4)
                });
            });
            chart.update('none');
            const pt = chart.getDatasetMeta(dsIdx).data[iIdx], ds = chart.data.datasets[dsIdx];
            Object.assign(lbl.style, { left: pt.x + 'px', top: pt.y + 'px', borderLeftColor: lineColors[dsIdx] });
            document.getElementById('prog-txt').innerText = ds.label;
            document.getElementById('prog-val').innerText = ds.data[iIdx] + ' PTS';
            lbl.classList.add('active');
        }
    }
});

// 4. Bubble Chart
const bubbleRaw = [
    { t: 'Mercedes', p: 180, x: 45.0, y: 4, r: 25, c: colors.mercedes },
    { t: 'Ferrari', p: 110, x: 27.5, y: 0, r: 18, c: colors.ferrari },
    { t: 'McLaren', p: 94, x: 23.5, y: 0, r: 16, c: colors.mclaren },
    { t: 'Red Bull', p: 30, x: 7.5, y: 0, r: 10, c: colors.redbull },
    { t: 'Alpine', p: 23, x: 5.7, y: 0, r: 8, c: '#FF87BC' }
];
let activeBub = -1;
const bubChart = new Chart(document.getElementById('bubbleChart'), {
    type: 'bubble',
    data: { datasets: bubbleRaw.map(b => ({ label: b.t, data: [{x: b.x, y: b.y, r: b.r}], backgroundColor: b.c, borderColor: b.c, borderWidth: 1 })) },
    options: {
        responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } },
        scales: { x: { grid: gridConfig, title: { display: true, text: 'POINTS PER RACE' } }, y: { grid: gridConfig, title: { display: true, text: 'TOTAL WINS' }, ticks: {stepSize: 1} } },
        onHover: (e, el, chart) => {
            const ripple = document.getElementById('bubble-ripple'), lbl = document.getElementById('bubble-lbl');
            const reset = () => {
                if (activeBub === -1) return;
                activeBub = -1; chart.data.datasets.forEach((ds, i) => Object.assign(ds, { backgroundColor: bubbleRaw[i].c, borderColor: bubbleRaw[i].c, borderWidth: 1, data: [{...ds.data[0], r: bubbleRaw[i].r}] }));
                chart.update(); [ripple, lbl].forEach(m => m.classList.remove('active'));
            };
            if (!el.length) return reset();
            const idx = el[0].datasetIndex;
            if (activeBub === idx) return;
            activeBub = idx;
            chart.data.datasets.forEach((ds, i) => {
                const active = i === idx;
                Object.assign(ds, { 
                    backgroundColor: hexToRgba(bubbleRaw[i].c, active ? 1 : 0.2), borderColor: active ? 'white' : hexToRgba(bubbleRaw[i].c, 0.2), 
                    borderWidth: active ? 2 : 1, data: [{...ds.data[0], r: bubbleRaw[i].r * (active ? 1.5 : 0.6)}] 
                });
            });
            chart.update('none');
            const pt = chart.getDatasetMeta(idx).data[0], b = bubbleRaw[idx];
            Object.assign(ripple.style, { left: pt.x + 'px', top: pt.y + 'px', width: b.r * 3 + 'px', height: b.r * 3 + 'px', borderColor: b.c }); ripple.classList.add('active');
            Object.assign(lbl.style, { left: pt.x + 'px', top: (pt.y - b.r * 1.5) + 'px', borderTopColor: b.c });
            document.getElementById('bubble-name').innerText = b.t; document.getElementById('bubble-name').style.color = b.c;
            document.getElementById('bubble-wins').innerText = b.y; document.getElementById('bubble-pts').innerText = b.p;
            lbl.classList.add('active');
        }
    }
});

// 5. Quali Gap Chart
const gapLabels = ['ANT', 'RUS', 'LEC', 'NOR', 'HAM', 'PIA'], gapDataArr = [0, 0.187, 0.345, 0.412, 0.510, 0.567], gapBg = [colors.mercedes, colors.mercedes, colors.ferrari, colors.mclaren, colors.ferrari, colors.mclaren];
let activeGap = -1;
new Chart(document.getElementById('qualiGapChart'), {
    type: 'bar',
    data: { labels: gapLabels, datasets: [{ data: gapDataArr, backgroundColor: [...gapBg], barThickness: 8 }] },
    options: {
        indexAxis: 'y', responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } },
        scales: { x: { grid: gridConfig, title: { display: true, text: 'GAP TO POLE (S)' } }, y: { grid: { display: false } } },
        onHover: (e, el, chart) => {
            const scan = document.getElementById('gap-scan'), glow = document.getElementById('gap-glow'), lbl = document.getElementById('gap-lbl');
            const reset = () => {
                if (activeGap === -1) return;
                activeGap = -1; chart.data.datasets[0].backgroundColor = [...gapBg]; chart.update();
                [scan, glow, lbl].forEach(m => m.classList.remove('active', 'active-side'));
            };
            if (!el.length) return reset();
            const idx = el[0].index;
            if (activeGap === idx) return;
            activeGap = idx;
            const bar = chart.getDatasetMeta(0).data[idx], color = gapBg[idx];
            chart.data.datasets[0].backgroundColor = gapBg.map((c, i) => i === idx ? c : hexToRgba(c, 0.25));
            chart.update('none');
            Object.assign(scan.style, { top: bar.y + 'px', backgroundColor: color }); scan.classList.add('active');
            Object.assign(glow.style, { top: (bar.y - bar.height/2) + 'px', left: bar.base + 'px', width: Math.max(bar.width, 2) + 'px', height: bar.height + 'px', boxShadow: `0 0 15px ${color}`, backgroundColor: color }); glow.classList.add('active');
            Object.assign(lbl.style, { top: bar.y + 'px', left: (bar.x + 10) + 'px', borderColor: color });
            lbl.querySelector('.lbl-txt').innerText = gapLabels[idx];
            const v = lbl.querySelector('.val'); v.innerText = idx === 0 ? 'POLE' : `+${gapDataArr[idx]}S`; v.style.color = idx === 0 ? colors.mercedes : '#fff';
            lbl.classList.add('active-side');
        }
    }
});

// 6. Distribution Chart
const distColors = [[colors.mercedes, colors.mercedes, colors.mercedes, colors.mercedes], [colors.mercedes, colors.ferrari, colors.ferrari, colors.mclaren], [colors.ferrari, colors.mclaren, colors.mclaren, colors.mclaren]];
const podiumDrs = [{ p1: 'Russell (MER)', p2: 'Antonelli (MER)', p3: 'Leclerc (FER)' }, { p1: 'Antonelli (MER)', p2: 'Leclerc (FER)', p3: 'Norris (MCL)' }, { p1: 'Antonelli (MER)', p2: 'Hamilton (FER)', p3: 'Piastri (MCL)' }, { p1: 'Antonelli (MER)', p2: 'Norris (MCL)', p3: 'Piastri (MCL)' }];
let activeDist = -1;
new Chart(document.getElementById('distributionChart'), {
    type: 'bar',
    data: { labels: ['AUS', 'CHN', 'JPN', 'MIA'], datasets: [0, 1, 2].map(i => ({ label: `P${i+1}`, data: [1, 1, 1, 1], backgroundColor: [...distColors[i]], stack: 'S0' })) },
    options: {
        responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } },
        interaction: { mode: 'index', intersect: true },
        scales: { x: { grid: { display: false } }, y: { grid: gridConfig, ticks: { display: false } } },
        onHover: (e, el, chart) => {
            const panel = document.getElementById('podium-panel');
            const reset = () => {
                if (activeDist === -1) return;
                activeDist = -1; chart.data.datasets.forEach((ds, i) => Object.assign(ds, { backgroundColor: [...distColors[i]], borderWidth: 0 }));
                chart.update(); panel.classList.remove('active');
            };
            if (!el.length) return reset();
            const idx = el[0].index;
            if (activeDist === idx) return;
            activeDist = idx;
            chart.data.datasets.forEach((ds, i) => {
                ds.backgroundColor = distColors[i].map((c, j) => j === idx ? c : hexToRgba(c, 0.2));
                ds.borderWidth = distColors[i].map((_, j) => (j === idx && i === 2) ? {top: 2, bottom:0, left:0, right:0} : 0);
                ds.borderColor = '#fff';
            });
            chart.update('none');
            const drs = podiumDrs[idx];
            ['p1', 'p2', 'p3'].forEach((p, i) => { const el = document.getElementById(`podium-${p}-dr`); el.innerText = drs[p]; el.style.color = distColors[i][idx]; });
            panel.classList.add('active');
        }
    }
});

// Scroll Reveal & Counters
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            entry.target.querySelectorAll('.counter').forEach(c => {
                if (c.classList.contains('counted')) return;
                const target = +c.dataset.target, duration = 1500, inc = target / (duration / 16);
                let curr = 0;
                const update = () => {
                    curr += inc;
                    if (curr < target) { c.innerText = Math.ceil(curr); requestAnimationFrame(update); }
                    else { c.innerText = target; c.classList.add('counted'); }
                };
                update();
            });
        }
    });
}, { threshold: 0.15 });
document.querySelectorAll('section').forEach(s => observer.observe(s));

const navToggle = document.getElementById('nav-toggle'), navLinks = document.getElementById('nav-links');
if (navToggle) navToggle.onclick = () => navLinks.classList.toggle('open');
