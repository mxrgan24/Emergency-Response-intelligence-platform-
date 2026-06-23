// ============================================================
//  SENTINEL · Emergency Response Intelligence Platform
//  Modular JavaScript – Production Simulation
// ============================================================
(function() {
    'use strict';

    // ---------- STATE ----------
    const state = {
        incidents: [
            { id: 'INC-101', type: 'Fire', status: 'En Route', severity: 8, location: 'Industrial Zone', time: '2min ago' },
            { id: 'INC-102', type: 'Medical', status: 'On Scene', severity: 9, location: 'Downtown', time: '8min ago' },
            { id: 'INC-103', type: 'Flood', status: 'Assigned', severity: 7, location: 'Riverbank', time: '22min ago' },
            { id: 'INC-104', type: 'Security', status: 'New', severity: 6, location: 'Metro', time: '41min ago' },
        ],
        resources: { ambulances: 4, fireTrucks: 2, helicopters: 1, shelters: 3 },
        deployed: 5,
        totalIncidents: 4,
    };

    // DOM refs
    const totalIncidentsEl = document.getElementById('totalIncidents');
    const severityIndexEl = document.getElementById('severityIndex');
    const resourcesAvailableEl = document.getElementById('resourcesAvailable');
    const resourcesDeployedEl = document.getElementById('resourcesDeployed');
    const incidentFeed = document.getElementById('incidentFeed');
    const aiMessage = document.getElementById('aiMessage');

    // ---------- RENDER STATS ----------
    function renderStats() {
        totalIncidentsEl.textContent = state.totalIncidents;
        const avgSeverity = state.incidents.reduce((acc, i) => acc + i.severity, 0) / (state.incidents.length || 1);
        severityIndexEl.textContent = avgSeverity.toFixed(1);
        resourcesAvailableEl.textContent = state.resources.ambulances + state.resources.fireTrucks + state.resources.helicopters;
        resourcesDeployedEl.textContent = state.deployed;
    }

    // ---------- RENDER FEED ----------
    function renderFeed() {
        incidentFeed.innerHTML = state.incidents.map(inc => `
            <div class="feed-item">
                <span><span class="badge-ai" style="background:rgba(0,212,255,0.15);">${inc.type}</span> ${inc.location}</span>
                <span class="feed-time">${inc.time}</span>
            </div>
        `).join('');
    }

    // ---------- AI SIMULATION ----------
    function runAI() {
        const msgs = [
            '✅ Pattern analysis: 3 high-severity incidents detected. Recommend dispatch to Industrial Zone.',
            '⚠️ Resource prediction: Ambulance shortage in sector 4 within 20min.',
            '🧠 Incident summary: Multi-vehicle collision, 2 critical. Fire team en route.',
            '📊 Response delay risk: 12% due to traffic on I-95. Alternate route suggested.',
        ];
        const idx = Math.floor(Math.random() * msgs.length);
        aiMessage.innerHTML = `<i class="fas fa-robot" style="color:var(--secondary);"></i> ${msgs[idx]}`;
        // update severity index dynamically
        state.incidents.forEach((inc) => {
            inc.severity = Math.min(10, inc.severity + (Math.random() > 0.7 ? 1 : -1));
            if (inc.severity < 3) inc.severity = 3;
        });
        renderStats();
    }

    // ---------- AI RECOMMEND ----------
    function recommendDispatch() {
        const recommendations = [
            '🚒 Dispatch Fire Team to Industrial Zone (ETA 3min)',
            '🚑 Medical Team to Downtown (ETA 2min)',
            '🚔 Police Unit to Metro Station (ETA 5min)',
            '🆘 Volunteer support requested for Riverbank',
        ];
        aiMessage.innerHTML = `<i class="fas fa-list-check" style="color:var(--secondary);"></i> ${recommendations[Math.floor(Math.random() * recommendations.length)]}`;
    }

    // ---------- CHART (analytics) ----------
    let incidentChart = null;

    function initChart() {
        const ctx = document.getElementById('incidentChart').getContext('2d');
        if (incidentChart) incidentChart.destroy();
        incidentChart = new Chart(ctx, {
            type: 'line',
            data: {
                labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
                datasets: [{
                    label: 'Incidents',
                    data: [4, 7, 5, 9, 12, 8, 6],
                    borderColor: '#00d4ff',
                    backgroundColor: 'rgba(0,212,255,0.1)',
                    tension: 0.3,
                    fill: true,
                    pointBackgroundColor: '#00d4ff'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: {
                    y: { beginAtZero: true, grid: { color: 'rgba(255,255,255,0.05)' } },
                    x: { grid: { display: false } }
                }
            }
        });
    }

    // ---------- THEME TOGGLE ----------
    let darkMode = true;

    function toggleTheme() {
        darkMode = !darkMode;
        const bg = darkMode ? '#0a0e1a' : '#f0f4ff';
        const text = darkMode ? '#f0f4ff' : '#0a0e1a';
        document.body.style.background = bg;
        document.body.style.color = text;
        document.querySelectorAll('.glass').forEach(el => {
            el.style.background = darkMode ? 'rgba(255,255,255,0.08)' : 'rgba(255,255,255,0.7)';
            el.style.borderColor = darkMode ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.1)';
        });
    }

    // ---------- LOGOUT ----------
    function logout() {
        if (confirm('Logout from SENTINEL?')) {
            alert('Session ended. (simulated)');
            window.location.reload();
        }
    }

    // ---------- SIMULATE REAL-TIME UPDATES ----------
    function simulateUpdates() {
        const types = ['Fire', 'Medical', 'Flood', 'Security', 'Road Accident'];
        const locs = ['East Side', 'West End', 'Central', 'Airport', 'Harbor'];
        if (Math.random() > 0.6) {
            state.incidents.unshift({
                id: `INC-${Date.now().toString().slice(-4)}`,
                type: types[Math.floor(Math.random() * types.length)],
                status: ['New', 'Assigned'][Math.floor(Math.random() * 2)],
                severity: Math.floor(Math.random() * 5) + 4,
                location: locs[Math.floor(Math.random() * locs.length)],
                time: 'Just now'
            });
            state.totalIncidents = state.incidents.length;
            state.deployed = Math.min(15, state.deployed + 1);
            renderFeed();
            renderStats();
            // update chart
            if (incidentChart) {
                const data = incidentChart.data.datasets[0].data;
                data.push(data[data.length - 1] + (Math.random() > 0.5 ? 1 : -1));
                data.shift();
                incidentChart.update();
            }
        }
    }

    // ---------- INIT ----------
    function init() {
        renderStats();
        renderFeed();
        initChart();
        runAI();

        // event listeners
        document.getElementById('aiAnalyzeBtn').addEventListener('click', runAI);
        document.getElementById('aiRecommendBtn').addEventListener('click', recommendDispatch);
        document.getElementById('themeToggle').addEventListener('click', toggleTheme);
        document.getElementById('darkModeToggle').addEventListener('click', toggleTheme);
        document.getElementById('logoutBtn').addEventListener('click', logout);

        // simulate real-time
        setInterval(simulateUpdates, 8000);
        setInterval(() => {
            if (Math.random() > 0.7) runAI();
        }, 12000);
    }

    // start on DOM ready
    document.addEventListener('DOMContentLoaded', init);
})();