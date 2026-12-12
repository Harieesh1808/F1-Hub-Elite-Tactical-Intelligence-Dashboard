document.addEventListener('DOMContentLoaded', () => {
    const tracks = window.tracksData || [];

    // Loading Screen Logic
    const loadingScreen = document.getElementById('loading-screen');
    const loaderBar = document.querySelector('.loader-bar');
    const loaderPercentage = document.querySelector('.loader-percentage');

    let progress = 0;
    const loadingInterval = setInterval(() => {
        progress += Math.random() * 12;
        if (progress > 100) progress = 100;

        if (loaderBar && loaderPercentage) {
            loaderBar.style.width = `${progress}%`;
            loaderPercentage.textContent = `${Math.floor(progress)}%`;
        }

        if (progress === 100) {
            clearInterval(loadingInterval);
            setTimeout(() => {
                if (loadingScreen) loadingScreen.classList.add('hidden');

                // Add a subtle animation to map pins entering
                const pins = document.querySelectorAll('.circuit-pin');
                pins.forEach((pin, i) => {
                    pin.style.opacity = '0';
                    pin.style.transform = 'scale(0)';
                    setTimeout(() => {
                        pin.style.transition = 'all 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
                        pin.style.opacity = '1';
                        pin.style.transform = 'scale(1)';
                    }, 100 + i * 20); // staggered entrance
                });

            }, 500);
        }
    }, 120);

    // Navbar scroll effect
    const navbar = document.getElementById('global-navbar');
    if (navbar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
    }

    // Populate Map Pins
    const mapSvg = document.getElementById('world-map-svg');

    // Map dimensions matching the SVG
    const mapW = 1000;
    const mapH = 400;
    const minLon = -180, maxLon = 180;
    const minLat = -60, maxLat = 85;

    // First pass: project to True Locations
    const points = tracks.map((track, index) => {
        const x = ((track.centerLng - minLon) / (maxLon - minLon)) * mapW;
        const y = ((maxLat - track.centerLat) / (maxLat - minLat)) * mapH;
        return { index, track, trueX: x, trueY: y, x, y };
    });

    // Simple Collision Avoidance
    const minRadius = 14;
    for (let iter = 0; iter < 100; iter++) {
        for (let i = 0; i < points.length; i++) {
            for (let j = i + 1; j < points.length; j++) {
                const dx = points[i].x - points[j].x;
                const dy = points[i].y - points[j].y;
                const dist = Math.hypot(dx, dy);

                if (dist < minRadius && dist > 0) {
                    const push = (minRadius - dist) / 2;
                    const angle = Math.atan2(dy, dx);
                    points[i].x += Math.cos(angle) * push;
                    points[i].y += Math.sin(angle) * push;
                    points[j].x -= Math.cos(angle) * push;
                    points[j].y -= Math.sin(angle) * push;
                }
            }
        }
    }

    // Generate Pins
    points.forEach(p => {
        // Draw leader line if moved significantly
        const movedDist = Math.hypot(p.x - p.trueX, p.y - p.trueY);
        if (movedDist > 1) {
            const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
            line.setAttribute('class', 'leader-line');
            line.setAttribute('x1', p.trueX);
            line.setAttribute('y1', p.trueY);
            line.setAttribute('x2', p.x);
            line.setAttribute('y2', p.y);
            mapSvg.appendChild(line);

            const dot = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
            dot.setAttribute('class', 'origin-dot');
            dot.setAttribute('cx', p.trueX);
            dot.setAttribute('cy', p.trueY);
            dot.setAttribute('r', '1.5');
            mapSvg.appendChild(dot);
        }

        const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        circle.setAttribute('class', 'circuit-pin');
        circle.setAttribute('cx', p.x);
        circle.setAttribute('cy', p.y);
        circle.setAttribute('r', '6');
        circle.dataset.index = p.index;

        mapSvg.appendChild(circle);
    });

    // Map pin interactions
    const pins = document.querySelectorAll('.circuit-pin');
    const trackPanel = document.getElementById('track-panel');
    const trackName = document.getElementById('track-name');
    const trackRecord = document.getElementById('track-record');
    const trackLaps = document.getElementById('track-laps');
    const trackCorners = document.getElementById('track-corners');
    const trackWatermark = document.getElementById('track-watermark');
    const trackSvgContainer = document.getElementById('track-svg-container');
    const trackWinner = document.getElementById('track-winner');
    const trackTeam = document.getElementById('track-team');
    const trackFastestLap = document.getElementById('track-fastest-lap');
    const trackFastestLapTime = document.getElementById('track-fastest-lap-time');

    const tooltip = document.getElementById('pin-tooltip');
    const tooltipTitle = document.getElementById('tooltip-title');
    const tooltipRecord = document.getElementById('tooltip-record');
    const tooltipSvg = document.getElementById('tooltip-svg-container');

    // We update the labels to match the new dynamic data meaning
    document.querySelector('.stat-label').textContent = 'LENGTH';
    document.querySelectorAll('.stat-label')[1].textContent = 'YEAR OPENED';
    document.querySelectorAll('.stat-label')[2].textContent = 'ALTITUDE (M)';

    pins.forEach(pin => {
        pin.addEventListener('mouseenter', () => {
            const index = pin.dataset.index;
            const data = tracks[index];
            if (data) {
                tooltipTitle.textContent = data.watermark;
                tooltipRecord.textContent = `LENGTH: ${data.record}`;
                tooltipSvg.innerHTML = `<svg viewBox="0 0 800 600"><path class="tooltip-path" d="${data.svgPath}" /></svg>`;

                const rect = pin.getBoundingClientRect();
                tooltip.style.left = `${rect.left + rect.width / 2}px`;
                tooltip.style.top = `${rect.top}px`;

                tooltip.classList.add('visible');
            }
        });

        pin.addEventListener('mouseleave', () => {
            tooltip.classList.remove('visible');
        });

        pin.addEventListener('click', () => {
            // Remove active class from all pins
            pins.forEach(p => p.classList.remove('active'));
            pin.classList.add('active');

            const index = pin.dataset.index;
            const data = tracks[index];

            if (data) {
                // Update DOM
                trackName.textContent = data.name;
                trackRecord.textContent = data.record;

                trackLaps.dataset.target = data.laps;
                trackLaps.textContent = "0"; // Reset for animation

                trackCorners.dataset.target = data.corners;
                trackCorners.textContent = "0"; // Reset for animation

                trackWinner.textContent = data.winner;
                trackTeam.textContent = data.team;
                trackFastestLap.textContent = data.fastestLap;
                trackFastestLapTime.textContent = data.fastestLapTime;

                trackWatermark.textContent = data.watermark;

                // Construct the SVG inner content
                trackSvgContainer.innerHTML = `
                    <svg viewBox="0 0 800 600" class="track-outline">
                        <path class="track-path" d="${data.svgPath}" />
                    </svg>
                `;

                // Scroll to panel
                trackPanel.scrollIntoView({ behavior: 'smooth' });

                // Trigger intersection observer again
                trackPanel.classList.remove('visible');
                setTimeout(() => trackPanel.classList.add('visible'), 50);
            }
        });
    });

    // Intersection Observer for scroll animations (fade in + count up)
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');

                // Trigger count up for numbers
                const counters = entry.target.querySelectorAll('.count-up');
                counters.forEach(counter => {
                    const target = parseFloat(counter.dataset.target);
                    // If target is NaN, just set it directly
                    if (isNaN(target)) {
                        counter.textContent = counter.dataset.target;
                        return;
                    }

                    const duration = 1500; // ms
                    const stepTime = 20; // 50fps

                    let current = 0;
                    // start near the target if it's a year to make the animation nicer
                    if (target > 1800 && target <= 2100) {
                        current = target - 50;
                    }

                    const steps = duration / stepTime;
                    const increment = (target - current) / steps;

                    if (counter.dataset.timerId) clearInterval(parseInt(counter.dataset.timerId));

                    const timer = setInterval(() => {
                        current += increment;
                        if (current >= target) {
                            counter.textContent = target;
                            clearInterval(timer);
                        } else {
                            counter.textContent = Math.floor(current);
                        }
                    }, stepTime);
                    counter.dataset.timerId = timer;
                });
            }
        });
    }, { threshold: 0.3 });

    observer.observe(trackPanel);

    // Initialize first track data
    if (pins.length > 0) {
        pins[0].click();
    }
});
