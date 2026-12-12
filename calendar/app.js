document.addEventListener('DOMContentLoaded', () => {
    const calendarGrid = document.getElementById('calendar-grid');
    const template = document.getElementById('race-card-template');
    const filterBtns = document.querySelectorAll('.filter-btn');

    let allMeetings = [];

    // Function to format date range
    const formatDateRange = (startDateStr, endDateStr) => {
        const start = new Date(startDateStr);
        const end = new Date(endDateStr);
        const month = start.toLocaleString('default', { month: 'short' });

        let days;
        if (start.getMonth() === end.getMonth()) {
            days = `${start.getDate()}-${end.getDate()}`;
        } else {
            days = `${start.getDate()} - ${end.getDate()} ${end.toLocaleString('default', { month: 'short' })}`;
        }

        return { month, days };
    };

    const delay = ms => new Promise(res => setTimeout(res, ms));

    const fetchWinner = async (race) => {
        if (race.winnerData) return;
        if (race.meeting_name.includes('Testing')) {
            race.winnerData = { name: "N/A", team: "Testing Session", headshot_url: "" };
            return;
        }

        try {

            const sessionsRes = await fetch(`https://api.openf1.org/v1/sessions?meeting_key=${race.meeting_key}`);
            if (!sessionsRes.ok) throw new Error("Sessions fetch failed");
            const sessions = await sessionsRes.json();

            if (!Array.isArray(sessions)) throw new Error("Sessions response invalid");

            const raceSession = sessions.find(s => s.session_name === 'Race' || s.session_type === 'Race');
            if (!raceSession) throw new Error("No race session found");


            const resultRes = await fetch(`https://api.openf1.org/v1/session_result?session_key=${raceSession.session_key}&position=1`);
            if (!resultRes.ok) throw new Error("Session result fetch failed");
            const results = await resultRes.json();

            if (!Array.isArray(results) || !results.length) throw new Error("No results found");
            const winnerResult = results[0];


            const driverRes = await fetch(`https://api.openf1.org/v1/drivers?session_key=${raceSession.session_key}&driver_number=${winnerResult.driver_number}`);
            if (!driverRes.ok) throw new Error("Driver fetch failed");
            const drivers = await driverRes.json();

            if (!Array.isArray(drivers) || !drivers.length) throw new Error("No driver found");
            const driverInfo = drivers[0];

            race.winnerData = {
                name: driverInfo.full_name || `${driverInfo.first_name} ${driverInfo.last_name}`,
                team: driverInfo.team_name,
                headshot_url: driverInfo.headshot_url
            };
        } catch (err) {
            console.error("Failed to fetch winner for", race.meeting_name, err);
            race.winnerData = { name: "Result unavailable", team: "", headshot_url: "" };
        }
    };

    const fetchMeetings = async () => {
        try {
            const response = await fetch('https://api.openf1.org/v1/meetings?year=2026');
            let data = await response.json();

            // Current date to determine status
            const currentDate = new Date();

            // Sort by start date to inherently order by completed, ongoing, future
            data.sort((a, b) => new Date(a.date_start) - new Date(b.date_start));

            data.forEach(race => {
                const startDate = new Date(race.date_start);
                const endDate = new Date(race.date_end);

                if (race.is_cancelled) {
                    race.status = "cancelled";
                } else if (currentDate > endDate) {
                    race.status = "past";
                } else if (currentDate >= startDate && currentDate <= endDate) {
                    race.status = "ongoing";
                } else {
                    race.status = "future";
                }
            });

            allMeetings = data;

            const pastRaces = allMeetings.filter(r => r.status === 'past');
            for (const race of pastRaces) {
                await fetchWinner(race);
            }

            const loadingScreen = document.getElementById('loading-screen');
            if (loadingScreen) {
                loadingScreen.classList.add('hidden');
                setTimeout(() => loadingScreen.remove(), 500);
            }

            renderRaces('all');
        } catch (error) {
            console.error("Error fetching meetings:", error);
            const loadingScreen = document.getElementById('loading-screen');
            if (loadingScreen) {
                loadingScreen.remove();
            }
            calendarGrid.innerHTML = '<p style="text-align:center;width:100%;">Failed to load calendar data.</p>';
        }
    };

    // Render races
    const renderRaces = (filterStatus = 'all') => {
        calendarGrid.innerHTML = ''; // Clear current

        const filteredRaces = allMeetings.filter(race => {
            if (filterStatus === 'all') return true;
            return race.status === filterStatus;
        });

        filteredRaces.forEach(race => {
            const clone = template.content.cloneNode(true);
            const card = clone.querySelector('.race-card');

            // Set basic info
            card.classList.add(`status-${race.status}`);

            let displayStatus = race.status;
            if (race.status === 'past') displayStatus = 'completed';
            clone.querySelector('.status-badge').textContent = displayStatus;

            // Set date
            const { month, days } = formatDateRange(race.date_start, race.date_end);
            clone.querySelector('.month').textContent = month;
            clone.querySelector('.days').textContent = days;

            // Set race info
            clone.querySelector('.country').textContent = race.country_name;
            clone.querySelector('.race-name').textContent = race.meeting_name;
            clone.querySelector('.circuit-name').textContent = race.circuit_short_name || race.location;

            // Set footer image
            const img = clone.querySelector('.circuit-image');
            let imageSrc = race.circuit_image;

            // Fix broken image URLs for Monaco, Barcelona, and Hungary
            if (race.meeting_name.includes('Monaco')) {
                imageSrc = 'https://media.formula1.com/content/dam/fom-website/2018-redesign-assets/Track%20icons%204x3/Monaco.png';
            } else if (race.meeting_name.includes('Barcelona') || race.circuit_short_name === 'Catalunya') {
                imageSrc = 'https://media.formula1.com/content/dam/fom-website/2018-redesign-assets/Track%20icons%204x3/Spain.png';
            } else if (race.meeting_name.includes('Hungarian') || race.circuit_short_name === 'Hungaroring') {
                imageSrc = 'https://media.formula1.com/content/dam/fom-website/2018-redesign-assets/Track%20icons%204x3/Hungary.png';
            }

            if (imageSrc) {
                img.src = imageSrc;
            } else {
                img.style.display = 'none';
            }

            if (race.status === 'past') {
                const winnerInfoEl = clone.querySelector('.winner-info');
                winnerInfoEl.style.display = 'flex';

                const winnerData = race.winnerData || { name: "Result unavailable", team: "", headshot_url: "" };

                winnerInfoEl.querySelector('.winner-name').textContent = winnerData.name;
                winnerInfoEl.querySelector('.winner-team').textContent = winnerData.team;
                if (winnerData.headshot_url) {
                    const wImg = winnerInfoEl.querySelector('.winner-headshot');
                    wImg.src = winnerData.headshot_url;
                    wImg.style.display = 'block';
                } else {
                    winnerInfoEl.querySelector('.winner-headshot').style.display = 'none';
                }
            }

            calendarGrid.appendChild(clone);
        });
    };

    // Setup filters
    filterBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            // Update active class
            filterBtns.forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');

            // Filter
            const filter = e.target.getAttribute('data-filter');
            renderRaces(filter);
        });
    });

    fetchMeetings();
});



