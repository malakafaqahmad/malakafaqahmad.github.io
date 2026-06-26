// ==========================================================================
// PORTFOLIO ACTIONS & INTERACTIVITY // AF-OS OPERATING CORE
// ==========================================================================

// --- State Variables ---
let currentTheme = 'green';
let backgroundMode = 'particles'; // 'particles' or 'matrix'
let isSwarmPaused = false;
let terminalHistory = [];
try {
    const saved = localStorage.getItem('cli_history');
    if (saved) {
        terminalHistory = JSON.parse(saved);
    }
} catch (err) {}
let terminalHistoryIndex = terminalHistory.length;

// --- DOM References ---
const quantCanvas = document.getElementById('quantCanvas');
const quantCtx = quantCanvas.getContext('2d');
const pingValElement = document.getElementById('ping-val');
const consoleInput = document.getElementById('console-input');
const consoleOutput = document.getElementById('console-output');
const swarmLogs = document.getElementById('swarm-logs');

// Synapse Bridge DOM Refs
let synapseCanvas = null;
let synapseCtx = null;

// --- Global Resize Listener ---
window.addEventListener('resize', () => {
    quantCanvas.width = window.innerWidth;
    quantCanvas.height = window.innerHeight;
    initBackground();
    resizeTradingChart();
    resizeSynapseCanvas();
});

// --- Initialize OS elements ---
document.addEventListener('DOMContentLoaded', () => {
    quantCanvas.width = window.innerWidth;
    quantCanvas.height = window.innerHeight;
    
    // Background init
    initBackground();
    animateBackground();

    // Typewriter
    initTypewriter();

    // Ping update timer
    setInterval(updatePing, 3000);

    // Multi-agent logs simulator
    initSwarmLogs();

    // Live Quant Chart simulation
    initTradingChart();

    // Synapse Bridge initialization
    initSynapseBridge();

    // CLI input bindings
    if (consoleInput) {
        consoleInput.addEventListener('keydown', handleConsoleInput);
    }
});

// --- HUD Latency (Ping) Updater ---
function updatePing() {
    if (pingValElement) {
        const fakePing = Math.floor(Math.random() * 9) + 11; // 11ms to 19ms
        pingValElement.textContent = fakePing + 'ms';
    }
}

// --- Theme Switcher Logic ---
function setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    currentTheme = theme;
    
    // Update theme selector buttons active state
    document.querySelectorAll('.theme-tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    const activeBtn = document.querySelector(`.${theme}-tab-btn`);
    if (activeBtn) activeBtn.classList.add('active');

    // Sync background nodes colors
    if (backgroundMode === 'particles') {
        initBackground();
    }
}

// --- Typewriter Effect ---
const typewriterText = "> AI/ML Researcher & Builder_";
const typewriterEl = document.getElementById('typewriter');
let typewriterIdx = 0;

function initTypewriter() {
    if (!typewriterEl) return;
    typewriterEl.textContent = "";
    typewriterIdx = 0;
    typeWriterStep();
}

function typeWriterStep() {
    if (typewriterIdx < typewriterText.length) {
        typewriterEl.textContent += typewriterText.charAt(typewriterIdx);
        typewriterIdx++;
        setTimeout(typeWriterStep, 100);
    }
}

// ==========================================================================
// BACKGROUND CANVAS (Particles Constellation or Matrix Digital Rain)
// ==========================================================================

// ==========================================================================
// BACKGROUND CANVAS (7 Animated Cybernetic Modes)
// ==========================================================================

let particlesArray = [];
let matrixStreams = [];
let synapticNodes = [];
let synapticPulses = [];
let starfieldStars = [];
let shootingStars = [];
let hexGrid = [];
let hexRadius = 32;
let binaryWavePhase = 0;
let dnaPhase = 0;

const mouse = {
    x: null,
    y: null,
    radius: 120
};

window.addEventListener('mousemove', (e) => {
    mouse.x = e.x;
    mouse.y = e.y;
});

window.addEventListener('mouseout', () => {
    mouse.x = null;
    mouse.y = null;
});

// Color utility helpers
function getThemeColor() {
    if (currentTheme === 'cyan') return '#00f3ff';
    if (currentTheme === 'amber') return '#ffb000';
    return '#00ff66';
}

function hexToRgba(hex, alpha) {
    let c = hex.substring(1);
    if (c.length === 3) {
        c = c[0] + c[0] + c[1] + c[1] + c[2] + c[2];
    }
    const r = parseInt(c.substring(0, 2), 16);
    const g = parseInt(c.substring(2, 4), 16);
    const b = parseInt(c.substring(4, 6), 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

// Particle Class
class Particle {
    constructor(x, y, dx, dy, size, color) {
        this.x = x;
        this.y = y;
        this.directionX = dx;
        this.directionY = dy;
        this.size = size;
        this.color = color;
    }
    draw() {
        quantCtx.beginPath();
        quantCtx.arc(this.x, this.y, this.size, 0, Math.PI * 2, false);
        quantCtx.fillStyle = this.color;
        quantCtx.fill();
    }
    update() {
        if (this.x > quantCanvas.width || this.x < 0) this.directionX = -this.directionX;
        if (this.y > quantCanvas.height || this.y < 0) this.directionY = -this.directionY;

        if (mouse.x !== null && mouse.y !== null) {
            let dx = mouse.x - this.x;
            let dy = mouse.y - this.y;
            let distance = Math.sqrt(dx * dx + dy * dy);
            if (distance < mouse.radius) {
                const force = (mouse.radius - distance) / mouse.radius;
                this.x -= dx / distance * force * 3;
                this.y -= dy / distance * force * 3;
            }
        }

        this.x += this.directionX;
        this.y += this.directionY;
        this.draw();
    }
}

// Matrix Stream Column Class
class MatrixStream {
    constructor(x, y, speed, fontSize) {
        this.x = x;
        this.y = y;
        this.speed = speed;
        this.fontSize = fontSize;
        this.chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789$#@%&*()_+-=[]{}|;':,./<>";
    }
    draw() {
        quantCtx.font = `${this.fontSize}px monospace`;
        
        let charColor = hexToRgba(getThemeColor(), 0.8);
        let headColor = '#ffffff';

        const char = this.chars[Math.floor(Math.random() * this.chars.length)];
        
        quantCtx.fillStyle = headColor;
        quantCtx.fillText(char, this.x, this.y);

        quantCtx.fillStyle = charColor;
        quantCtx.fillText(this.chars[Math.floor(Math.random() * this.chars.length)], this.x, this.y - this.fontSize);

        this.y += this.speed;

        if (this.y > quantCanvas.height && Math.random() > 0.98) {
            this.y = 0;
        }
    }
}

// Dynamic Background Mode Changer
function changeBackgroundMode(mode) {
    backgroundMode = mode;
    const select = document.getElementById('bg-select');
    if (select) select.value = mode;
    initBackground();
}

function toggleBackgroundMode() {
    const validModes = ['particles', 'matrix', 'synapse', 'stars', 'hexgrid', 'sine-wave', 'dna'];
    let idx = validModes.indexOf(backgroundMode);
    let nextIdx = (idx + 1) % validModes.length;
    changeBackgroundMode(validModes[nextIdx]);
}

// Spawns synaptic pulse dot
function spawnPulse(fromNodeIndex) {
    if (synapticPulses.length >= 40) return;
    const node = synapticNodes[fromNodeIndex];
    if (!node || node.neighbors.length === 0) return;
    const toNodeIndex = node.neighbors[Math.floor(Math.random() * node.neighbors.length)];
    synapticPulses.push({
        from: fromNodeIndex,
        to: toNodeIndex,
        progress: 0,
        speed: Math.random() * 0.015 + 0.018
    });
}

// Draws Hexagonal Shapes
function drawHexagonPath(x, y, r) {
    quantCtx.beginPath();
    for (let i = 0; i < 6; i++) {
        let angle = (Math.PI / 3) * i + Math.PI / 6;
        quantCtx.lineTo(x + r * Math.cos(angle), y + r * Math.sin(angle));
    }
    quantCtx.closePath();
}

// Init Background Configuration Structure
function initBackground() {
    particlesArray = [];
    matrixStreams = [];
    synapticNodes = [];
    synapticPulses = [];
    starfieldStars = [];
    shootingStars = [];
    hexGrid = [];
    binaryWavePhase = 0;
    dnaPhase = 0;
    
    quantCtx.clearRect(0, 0, quantCanvas.width, quantCanvas.height);

    if (backgroundMode === 'particles') {
        const particleCount = Math.floor((quantCanvas.width * quantCanvas.height) / 12000);
        let color = getThemeColor();
        for (let i = 0; i < particleCount; i++) {
            let size = Math.random() * 2 + 1;
            let x = Math.random() * (quantCanvas.width - size * 2) + size;
            let y = Math.random() * (quantCanvas.height - size * 2) + size;
            let dx = (Math.random() * 0.8) - 0.4;
            let dy = (Math.random() * 0.8) - 0.4;
            particlesArray.push(new Particle(x, y, dx, dy, size, color));
        }
    } else if (backgroundMode === 'matrix') {
        const fontSize = 14;
        const columns = Math.floor(quantCanvas.width / fontSize);
        for (let i = 0; i < columns; i++) {
            const x = i * fontSize;
            const y = Math.random() * -quantCanvas.height;
            const speed = Math.random() * 3 + 2;
            matrixStreams.push(new MatrixStream(x, y, speed, fontSize));
        }
    } else if (backgroundMode === 'synapse') {
        const nodeCount = 50;
        // Build synapse grid
        for (let i = 0; i < nodeCount; i++) {
            synapticNodes.push({
                x: Math.random() * quantCanvas.width,
                y: Math.random() * quantCanvas.height,
                dx: (Math.random() * 0.2) - 0.1,
                dy: (Math.random() * 0.2) - 0.1,
                neighbors: []
            });
        }
        // Build connectivity graphs
        for (let i = 0; i < nodeCount; i++) {
            let targets = [];
            for (let j = 0; j < nodeCount; j++) {
                if (i === j) continue;
                let dist = Math.hypot(synapticNodes[i].x - synapticNodes[j].x, synapticNodes[i].y - synapticNodes[j].y);
                targets.push({ index: j, dist });
            }
            targets.sort((a,b) => a.dist - b.dist);
            synapticNodes[i].neighbors = [targets[0].index, targets[1].index];
        }
        // Spawns starter pulses
        for (let i = 0; i < 8; i++) {
            spawnPulse(Math.floor(Math.random() * nodeCount));
        }
    } else if (backgroundMode === 'stars') {
        const starCount = 120;
        for (let i = 0; i < starCount; i++) {
            starfieldStars.push({
                x: Math.random() * quantCanvas.width - quantCanvas.width / 2,
                y: Math.random() * quantCanvas.height - quantCanvas.height / 2,
                z: Math.random() * 1000
            });
        }
    } else if (backgroundMode === 'hexgrid') {
        const wHex = hexRadius * Math.sqrt(3);
        const hHex = hexRadius * 1.5;
        const cols = Math.floor(quantCanvas.width / wHex) + 2;
        const rows = Math.floor(quantCanvas.height / hHex) + 2;

        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                let x = c * wHex + (r % 2 === 0 ? 0 : wHex / 2);
                let y = r * hHex;
                hexGrid.push({
                    x, y,
                    activeVal: 0.03,
                    targetVal: 0.03
                });
            }
        }
    }
}

// Connect particles for constellation
function connectParticles() {
    let maxDistance = 110;
    let opacity = 1;
    let lineColor = hexToRgba(getThemeColor(), 0.15).replace('0.15)', '');

    for (let a = 0; a < particlesArray.length; a++) {
        for (let b = a + 1; b < particlesArray.length; b++) {
            let dx = particlesArray[a].x - particlesArray[b].x;
            let dy = particlesArray[a].y - particlesArray[b].y;
            let distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < maxDistance) {
                opacity = 1 - (distance / maxDistance);
                quantCtx.strokeStyle = lineColor + opacity * 0.15 + ')';
                quantCtx.lineWidth = 1;
                quantCtx.beginPath();
                quantCtx.moveTo(particlesArray[a].x, particlesArray[a].y);
                quantCtx.lineTo(particlesArray[b].x, particlesArray[b].y);
                quantCtx.stroke();
            }
        }
    }
}

// Synapse Renderer
function drawSynapses() {
    let primaryColor = getThemeColor();
    quantCtx.clearRect(0, 0, quantCanvas.width, quantCanvas.height);
    
    quantCtx.lineWidth = 1;
    quantCtx.strokeStyle = hexToRgba(primaryColor, 0.04);
    
    for (let i = 0; i < synapticNodes.length; i++) {
        let node = synapticNodes[i];
        node.x += node.dx;
        node.y += node.dy;
        
        if (node.x < 0 || node.x > quantCanvas.width) node.dx = -node.dx;
        if (node.y < 0 || node.y > quantCanvas.height) node.dy = -node.dy;

        if (mouse.x !== null && mouse.y !== null) {
            let dx = mouse.x - node.x;
            let dy = mouse.y - node.y;
            let d = Math.hypot(dx, dy);
            if (d < mouse.radius) {
                let force = (mouse.radius - d) / mouse.radius;
                node.x -= dx / d * force * 1.5;
                node.y -= dy / d * force * 1.5;
            }
        }

        node.neighbors.forEach(nIndex => {
            let neighbor = synapticNodes[nIndex];
            quantCtx.beginPath();
            quantCtx.moveTo(node.x, node.y);
            quantCtx.lineTo(neighbor.x, neighbor.y);
            quantCtx.stroke();
        });
    }

    // Active Synaptic Signals
    for (let i = synapticPulses.length - 1; i >= 0; i--) {
        let p = synapticPulses[i];
        p.progress += p.speed;
        if (p.progress >= 1.0) {
            spawnPulse(p.to);
            if (Math.random() > 0.65) spawnPulse(p.to); // Pulse splitting chance
            synapticPulses.splice(i, 1);
            continue;
        }

        let fromNode = synapticNodes[p.from];
        let toNode = synapticNodes[p.to];
        if (fromNode && toNode) {
            let px = fromNode.x + (toNode.x - fromNode.x) * p.progress;
            let py = fromNode.y + (toNode.y - fromNode.y) * p.progress;

            quantCtx.fillStyle = '#ffffff';
            quantCtx.shadowColor = primaryColor;
            quantCtx.shadowBlur = 8;
            quantCtx.beginPath();
            quantCtx.arc(px, py, 2.5, 0, Math.PI * 2);
            quantCtx.fill();
            quantCtx.shadowBlur = 0;
        }
    }

    // Synaptic nodes
    quantCtx.fillStyle = hexToRgba(primaryColor, 0.4);
    for (let i = 0; i < synapticNodes.length; i++) {
        quantCtx.beginPath();
        quantCtx.arc(synapticNodes[i].x, synapticNodes[i].y, 2, 0, Math.PI * 2);
        quantCtx.fill();
    }
}

// Starfield Warp Renderer
function drawStarfield() {
    let primaryColor = getThemeColor();
    quantCtx.fillStyle = 'rgba(3, 4, 3, 0.2)';
    if (currentTheme === 'cyan') quantCtx.fillStyle = 'rgba(6, 2, 12, 0.2)';
    if (currentTheme === 'amber') quantCtx.fillStyle = 'rgba(8, 5, 1, 0.2)';
    quantCtx.fillRect(0, 0, quantCanvas.width, quantCanvas.height);

    const cx = quantCanvas.width / 2;
    const cy = quantCanvas.height / 2;

    for (let i = 0; i < starfieldStars.length; i++) {
        let s = starfieldStars[i];
        s.z -= 4;
        if (s.z <= 0) {
            s.z = 1000;
            s.x = Math.random() * quantCanvas.width - quantCanvas.width / 2;
            s.y = Math.random() * quantCanvas.height - quantCanvas.height / 2;
        }

        let px = (s.x / s.z) * 500 + cx;
        let py = (s.y / s.z) * 500 + cy;

        if (px < 0 || px > quantCanvas.width || py < 0 || py > quantCanvas.height) {
            s.z = 1000;
            s.x = Math.random() * quantCanvas.width - quantCanvas.width / 2;
            s.y = Math.random() * quantCanvas.height - quantCanvas.height / 2;
            continue;
        }

        let size = (1 - s.z / 1000) * 3.5;
        let alpha = (1 - s.z / 1000);
        quantCtx.fillStyle = hexToRgba('#ffffff', alpha);
        quantCtx.beginPath();
        quantCtx.arc(px, py, size, 0, Math.PI * 2);
        quantCtx.fill();
    }

    // Shooting Stars diagonals
    if (Math.random() > 0.98 && shootingStars.length < 3) {
        shootingStars.push({
            x: Math.random() * quantCanvas.width * 0.7,
            y: 0,
            dx: Math.random() * 8 + 6,
            dy: Math.random() * 8 + 6,
            len: Math.random() * 70 + 60,
            alpha: 1
        });
    }

    quantCtx.lineWidth = 2.5;
    for (let i = shootingStars.length - 1; i >= 0; i--) {
        let ss = shootingStars[i];
        ss.x += ss.dx;
        ss.y += ss.dy;
        ss.alpha -= 0.02;

        if (ss.alpha <= 0 || ss.x > quantCanvas.width || ss.y > quantCanvas.height) {
            shootingStars.splice(i, 1);
            continue;
        }

        quantCtx.strokeStyle = hexToRgba(primaryColor, ss.alpha);
        quantCtx.beginPath();
        quantCtx.moveTo(ss.x, ss.y);
        quantCtx.lineTo(ss.x - ss.dx * (ss.len/15), ss.y - ss.dy * (ss.len/15));
        quantCtx.stroke();
    }
}

// Hexagonal Grid Hive Renderer
function drawHexGrid() {
    let primaryColor = getThemeColor();
    quantCtx.clearRect(0, 0, quantCanvas.width, quantCanvas.height);
    
    if (Math.random() > 0.95) {
        let randCell = hexGrid[Math.floor(Math.random() * hexGrid.length)];
        if (randCell) randCell.targetVal = 0.75;
    }

    quantCtx.lineWidth = 1;
    for (let i = 0; i < hexGrid.length; i++) {
        let h = hexGrid[i];
        
        if (h.targetVal > 0.03) {
            h.targetVal -= 0.015;
        } else {
            h.targetVal = 0.03;
        }
        
        h.activeVal += (h.targetVal - h.activeVal) * 0.1;

        if (mouse.x !== null && mouse.y !== null) {
            let dist = Math.hypot(mouse.x - h.x, mouse.y - h.y);
            if (dist < mouse.radius) {
                let force = (mouse.radius - dist) / mouse.radius;
                h.activeVal = Math.max(h.activeVal, force * 0.45);
            }
        }

        quantCtx.strokeStyle = hexToRgba(primaryColor, h.activeVal);
        drawHexagonPath(h.x, h.y, hexRadius);
        quantCtx.stroke();
    }
}

// Binary Wave Ocean Renderer
function drawBinaryWave() {
    let primaryColor = getThemeColor();
    quantCtx.clearRect(0, 0, quantCanvas.width, quantCanvas.height);
    quantCtx.font = '13px monospace';
    
    binaryWavePhase += 0.015;
    const xSpacing = 45;
    const zSpacing = 38;
    const cols = Math.floor(quantCanvas.width / xSpacing) + 2;
    const rows = Math.floor(quantCanvas.height / zSpacing) + 2;

    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            let xBase = c * xSpacing;
            let yBase = r * zSpacing;
            
            let amp = 20;
            let waveVal1 = Math.sin(c * 0.18 + binaryWavePhase) * amp;
            let waveVal2 = Math.cos(r * 0.22 + binaryWavePhase) * amp;
            let yOffset = waveVal1 + waveVal2;

            let x = xBase;
            let y = yBase + yOffset;

            let op = 0.14;
            if (mouse.x !== null && mouse.y !== null) {
                let d = Math.hypot(mouse.x - x, mouse.y - y);
                if (d < mouse.radius) {
                    let force = (mouse.radius - d) / mouse.radius;
                    op += force * 0.35;
                }
            }

            let digit = ((r + c + Math.floor(binaryWavePhase * 1.5)) % 2 === 0) ? "0" : "1";
            quantCtx.fillStyle = hexToRgba(primaryColor, op);
            quantCtx.fillText(digit, x, y);
        }
    }
}

// DNA Double Helix Renderer
function drawDNAHelix() {
    let primaryColor = getThemeColor();
    quantCtx.clearRect(0, 0, quantCanvas.width, quantCanvas.height);

    dnaPhase += 0.02;
    const count = 35;
    const paddingX = 80;
    const radius = 35;
    const ySpacing = quantCanvas.height / count;

    function drawHelixSide(cx) {
        for (let i = 0; i < count; i++) {
            let y = i * ySpacing;
            let angle = (i * 0.25) + dnaPhase;
            
            let xLeft = cx + Math.sin(angle) * radius;
            let xRight = cx + Math.sin(angle + Math.PI) * radius;
            
            let zLeft = Math.cos(angle);
            let zRight = Math.cos(angle + Math.PI);
            
            let sizeLeft = (zLeft + 1.5) * 1.5;
            let sizeRight = (zRight + 1.5) * 1.5;
            
            let alphaLeft = (zLeft + 2) / 10;
            let alphaRight = (zRight + 2) / 10;

            if (i % 2 === 0) {
                quantCtx.strokeStyle = hexToRgba(primaryColor, 0.06);
                quantCtx.lineWidth = 1;
                quantCtx.beginPath();
                quantCtx.moveTo(xLeft, y);
                quantCtx.lineTo(xRight, y);
                quantCtx.stroke();
                
                let midX = (xLeft + xRight) / 2;
                let codes = ["A", "T", "C", "G"];
                let char = codes[(i + Math.floor(dnaPhase)) % 4];
                quantCtx.fillStyle = hexToRgba(primaryColor, 0.12);
                quantCtx.font = '8px monospace';
                quantCtx.fillText(char, midX - 3, y + 3);
            }

            quantCtx.fillStyle = hexToRgba(primaryColor, alphaLeft + 0.05);
            quantCtx.beginPath();
            quantCtx.arc(xLeft, y, sizeLeft, 0, Math.PI * 2);
            quantCtx.fill();

            quantCtx.fillStyle = hexToRgba(primaryColor, alphaRight + 0.05);
            quantCtx.beginPath();
            quantCtx.arc(xRight, y, sizeRight, 0, Math.PI * 2);
            quantCtx.fill();
        }
    }

    drawHelixSide(paddingX);
    drawHelixSide(quantCanvas.width - paddingX);
}

// Background Animation Orchestrator Loop
function animateBackground() {
    requestAnimationFrame(animateBackground);
    
    if (backgroundMode === 'particles') {
        quantCtx.clearRect(0, 0, quantCanvas.width, quantCanvas.height);
        for (let i = 0; i < particlesArray.length; i++) {
            particlesArray[i].update();
        }
        connectParticles();
    } else if (backgroundMode === 'matrix') {
        quantCtx.fillStyle = 'rgba(3, 4, 3, 0.08)';
        if (currentTheme === 'cyan') quantCtx.fillStyle = 'rgba(6, 2, 12, 0.08)';
        if (currentTheme === 'amber') quantCtx.fillStyle = 'rgba(8, 5, 1, 0.08)';
        quantCtx.fillRect(0, 0, quantCanvas.width, quantCanvas.height);

        for (let i = 0; i < matrixStreams.length; i++) {
            matrixStreams[i].draw();
        }
    } else if (backgroundMode === 'synapse') {
        drawSynapses();
    } else if (backgroundMode === 'stars') {
        drawStarfield();
    } else if (backgroundMode === 'hexgrid') {
        drawHexGrid();
    } else if (backgroundMode === 'sine-wave') {
        drawBinaryWave();
    } else if (backgroundMode === 'dna') {
        drawDNAHelix();
    }

    // Render synapse bridge layout
    drawSynapsesBridge();
}


// ==========================================================================
// LIVE QUANT TRADING CHART SIMULATOR (Canvas Charting API)
// ==========================================================================

const chartCanvas = document.getElementById('tradingChart');
let chartCtx = null;
let candleData = [];
const maxCandles = 24;
let currentPrice = 68245.50;
let signalInterval = null;

// Display values
const assetEl = document.getElementById('chart-asset');
const priceEl = document.getElementById('chart-price');
const signalEl = document.getElementById('chart-signal');
const probEl = document.getElementById('chart-prob');

// NEO decision engine selectors
const rlDecisionEl = document.getElementById('rl-decision');
const llmDecisionEl = document.getElementById('llm-decision');
const newsRadarFeedEl = document.getElementById('news-radar-feed');
const chkTick = document.getElementById('chk-tick');
const chkRadar = document.getElementById('chk-radar');
const chkRl = document.getElementById('chk-rl');
const chkLlm = document.getElementById('chk-llm');
const chkConsensus = document.getElementById('chk-consensus');

let evaluationTimeouts = [];

const newsHeadlinesList = [
    "Bloomberg: Spot BTC ETFs report record $1.2B daily inflow.",
    "Reuters: Federal Reserve signals rate cuts in upcoming cycle.",
    "CoinDesk: Short liquidations surge to $120M in derivatives squeeze.",
    "SEC: Regulatory framework drafts dispatched for token custody.",
    "Cointelegraph: Bitcoin hashrate reaches historic peak of 680 EH/s.",
    "WhaleAlert: Wallets move 12,500 BTC off exchanges to cold storage.",
    "MarketWatch: Sentiment index reaches 'Extreme Greed' levels.",
    "Forbes: High-frequency algorithms increase asset allocation.",
    "DowJones: MicroStrategy acquires additional 3,000 BTC.",
    "FT: Global liquidity index registers major breakout indicators."
];

function initTradingChart() {
    if (!chartCanvas) return;
    chartCtx = chartCanvas.getContext('2d');
    resizeTradingChart();

    // Populate initial candles
    let price = currentPrice - 500;
    for (let i = 0; i < maxCandles; i++) {
        const change = (Math.random() * 200) - 90;
        const open = price;
        const close = price + change;
        const high = Math.max(open, close) + Math.random() * 50;
        const low = Math.min(open, close) - Math.random() * 50;
        candleData.push({ open, close, high, low });
        price = close;
    }
    currentPrice = price;

    // Draw Loop
    drawTradingChart();

    // Update prices & simulate new candle every 1.5 seconds
    setInterval(updateTradingCandle, 1500);
}

function resizeTradingChart() {
    if (!chartCanvas) return;
    const parent = chartCanvas.parentElement;
    chartCanvas.width = parent.clientWidth;
    chartCanvas.height = parent.clientHeight;
    drawTradingChart();
}

function drawTradingChart() {
    if (!chartCtx || !chartCanvas) return;
    const w = chartCanvas.width;
    const h = chartCanvas.height;
    chartCtx.clearRect(0, 0, w, h);

    // Grid lines
    chartCtx.strokeStyle = 'rgba(255, 255, 255, 0.03)';
    chartCtx.lineWidth = 1;
    const horizontalGrid = 5;
    for (let i = 1; i <= horizontalGrid; i++) {
        const y = (h / (horizontalGrid + 1)) * i;
        chartCtx.beginPath();
        chartCtx.moveTo(0, y);
        chartCtx.lineTo(w, y);
        chartCtx.stroke();
    }
    const verticalGrid = 8;
    for (let i = 1; i <= verticalGrid; i++) {
        const x = (w / (verticalGrid + 1)) * i;
        chartCtx.beginPath();
        chartCtx.moveTo(x, 0);
        chartCtx.lineTo(x, h);
        chartCtx.stroke();
    }

    // Min and Max prices for scaling
    let prices = [];
    candleData.forEach(c => prices.push(c.high, c.low));
    const minPrice = Math.min(...prices) - 20;
    const maxPrice = Math.max(...prices) + 20;
    const priceDiff = maxPrice - minPrice;

    // Drawing coordinates helper
    function getX(index) {
        return (w / maxCandles) * index + (w / maxCandles) / 2;
    }
    function getY(price) {
        return h - ((price - minPrice) / priceDiff) * (h - 40) - 20;
    }

    // Colors
    let greenColor = '#00ff66';
    let redColor = '#ff3b30';
    if (currentTheme === 'cyan') {
        greenColor = '#00f3ff';
        redColor = '#ff007f';
    } else if (currentTheme === 'amber') {
        greenColor = '#00ffaa';
        redColor = '#ff6000';
    }

    // Draw Moving Average Line (MA 7)
    let maPoints = [];
    for (let i = 6; i < candleData.length; i++) {
        let sum = 0;
        for (let j = 0; j < 7; j++) {
            sum += candleData[i - j].close;
        }
        maPoints.push({ x: getX(i), y: getY(sum / 7) });
    }

    if (maPoints.length > 0) {
        chartCtx.strokeStyle = 'rgba(255, 255, 255, 0.4)';
        chartCtx.lineWidth = 1.5;
        chartCtx.beginPath();
        chartCtx.moveTo(maPoints[0].x, maPoints[0].y);
        for (let i = 1; i < maPoints.length; i++) {
            chartCtx.lineTo(maPoints[i].x, maPoints[i].y);
        }
        chartCtx.stroke();
    }

    // Draw Candles
    const candleWidth = (w / maxCandles) * 0.6;
    for (let i = 0; i < candleData.length; i++) {
        const candle = candleData[i];
        const cx = getX(i);
        const yOpen = getY(candle.open);
        const yClose = getY(candle.close);
        const yHigh = getY(candle.high);
        const yLow = getY(candle.low);

        const isBullish = candle.close >= candle.open;
        const color = isBullish ? greenColor : redColor;

        // Wick
        chartCtx.strokeStyle = color;
        chartCtx.lineWidth = 1.5;
        chartCtx.beginPath();
        chartCtx.moveTo(cx, yHigh);
        chartCtx.lineTo(cx, yLow);
        chartCtx.stroke();

        // Body
        chartCtx.fillStyle = isBullish ? 'rgba(0, 0, 0, 0.8)' : color;
        if (isBullish) {
            chartCtx.strokeStyle = color;
            chartCtx.lineWidth = 1.5;
            chartCtx.fillRect(cx - candleWidth/2, Math.min(yOpen, yClose), candleWidth, Math.abs(yOpen - yClose));
            chartCtx.strokeRect(cx - candleWidth/2, Math.min(yOpen, yClose), candleWidth, Math.abs(yOpen - yClose));
        } else {
            chartCtx.fillRect(cx - candleWidth/2, Math.min(yOpen, yClose), candleWidth, Math.abs(yOpen - yClose));
        }

        // Draw buy/sell indicator marks on specific candles (simulate NEO Chart decisions)
        if (i > 10 && i % 8 === 0) {
            chartCtx.fillStyle = isBullish ? greenColor : redColor;
            chartCtx.font = '8px monospace';
            chartCtx.textAlign = 'center';
            if (isBullish) {
                // Triangle pointing up
                chartCtx.beginPath();
                chartCtx.moveTo(cx, yLow + 8);
                chartCtx.lineTo(cx - 4, yLow + 14);
                chartCtx.lineTo(cx + 4, yLow + 14);
                chartCtx.fill();
                chartCtx.fillText("BUY", cx, yLow + 22);
            } else {
                // Triangle pointing down
                chartCtx.beginPath();
                chartCtx.moveTo(cx, yHigh - 8);
                chartCtx.lineTo(cx - 4, yHigh - 14);
                chartCtx.lineTo(cx + 4, yHigh - 14);
                chartCtx.fill();
                chartCtx.fillText("SELL", cx, yHigh - 22);
            }
        }
    }
}

function updateTradingCandle() {
    if (candleData.length === 0) return;

    // Simulate price movement on the current active candle
    const lastIndex = candleData.length - 1;
    const currentCandle = candleData[lastIndex];

    const change = (Math.random() * 24) - 11;
    currentPrice = Math.max(1000, currentPrice + change);

    currentCandle.close = currentPrice;
    currentCandle.high = Math.max(currentCandle.high, currentPrice);
    currentCandle.low = Math.min(currentCandle.low, currentPrice);

    // Update HTML texts
    if (priceEl) priceEl.textContent = "$" + currentPrice.toFixed(2);

    // Create a new candle structure occasionally (push out old one)
    if (Math.random() > 0.8) {
        candleData.shift();
        const nextOpen = currentPrice;
        candleData.push({
            open: nextOpen,
            close: nextOpen,
            high: nextOpen,
            low: nextOpen
        });

        // Trigger Neo Swarm indicator signal logic
        evaluateIndicators();
    }

    drawTradingChart();
}

function evaluateIndicators() {
    if (!signalEl || !probEl) return;
    
    // Clear any pending timeouts from previous runs
    evaluationTimeouts.forEach(clearTimeout);
    evaluationTimeouts = [];

    // Reset checklist checked states and add blinking to first step
    const checkBoxes = [chkTick, chkRadar, chkRl, chkLlm, chkConsensus];
    checkBoxes.forEach(chk => {
        if (chk) {
            chk.className = "check-box";
        }
    });

    if (rlDecisionEl) rlDecisionEl.textContent = "EVALUATING...";
    if (llmDecisionEl) llmDecisionEl.textContent = "EVALUATING...";

    // Run structured multi-agent verification pipeline
    
    // Step 1: Market Tick Validation
    if (chkTick) chkTick.className = "check-box blinking";
    
    let t1 = setTimeout(() => {
        if (chkTick) {
            chkTick.className = "check-box checked";
        }
        // Move to Step 2: News Radar Scan
        if (chkRadar) chkRadar.className = "check-box blinking";
        
        let t2 = setTimeout(() => {
            if (chkRadar) {
                chkRadar.className = "check-box checked";
            }
            // Add news headline to feed
            if (newsRadarFeedEl) {
                const now = new Date();
                const timeStr = now.toTimeString().split(' ')[0];
                const rHead = newsHeadlinesList[Math.floor(Math.random() * newsHeadlinesList.length)];
                
                const line = document.createElement('p');
                line.className = "radar-line";
                line.innerHTML = `<span class="radar-time">[${timeStr}]</span> <span class="radar-alert">${rHead}</span>`;
                newsRadarFeedEl.appendChild(line);
                newsRadarFeedEl.scrollTop = newsRadarFeedEl.scrollHeight;

                // Keep log size clean
                if (newsRadarFeedEl.childElementCount > 10) {
                    newsRadarFeedEl.removeChild(newsRadarFeedEl.firstChild);
                }
            }

            // Spawn action potential synapse pulse from News Radar
            spawnSynapsePulse('radar');

            // Move to Step 3: RL Agent Decision
            if (chkRl) chkRl.className = "check-box blinking";

            // Determine randomized mock agent outputs
            const rand = Math.random();
            let rlText = "NEUTRAL (Score +0.02)";
            let llmText = "STABLE (Range Consolidation)";
            let consensusSignal = "HOLD";

            if (rand > 0.6) {
                rlText = "LONG (Score +1.48)";
                llmText = "BULLISH (Volume Velocity Breakout)";
                consensusSignal = "BUY";
            } else if (rand < 0.3) {
                rlText = "SHORT (Score -1.12)";
                llmText = "BEARISH (Support Failure Indicators)";
                consensusSignal = "SELL";
            }

            let t3 = setTimeout(() => {
                if (chkRl) {
                    chkRl.className = "check-box checked";
                }
                if (rlDecisionEl) {
                    rlDecisionEl.textContent = rlText;
                    rlDecisionEl.style.color = (consensusSignal === "BUY") ? "var(--text-main)" : 
                                               (consensusSignal === "SELL") ? "#ff3b30" : "var(--text-alt)";
                }

                // Spawn action potential synapse pulse from RL Quant Agent
                spawnSynapsePulse('rl');

                // Move to Step 4: LLM Cognitive Decision
                if (chkLlm) chkLlm.className = "check-box blinking";

                let t4 = setTimeout(() => {
                    if (chkLlm) {
                        chkLlm.className = "check-box checked";
                    }
                    if (llmDecisionEl) {
                        llmDecisionEl.textContent = llmText;
                        llmDecisionEl.style.color = (consensusSignal === "BUY") ? "var(--text-main)" : 
                                                   (consensusSignal === "SELL") ? "#ff3b30" : "var(--text-alt)";
                    }

                    // Spawn action potential synapse pulse from LLM Cognitive Agent
                    spawnSynapsePulse('llm');

                    // Move to Step 5: Swarm Consensus Lock
                    if (chkConsensus) chkConsensus.className = "check-box blinking";

                    let t5 = setTimeout(() => {
                        if (chkConsensus) {
                            chkConsensus.className = "check-box checked";
                        }
                        
                        // Locks final metrics
                        let prob = (Math.random() * 10 + 82).toFixed(1) + "%";
                        
                        signalEl.textContent = consensusSignal;
                        probEl.textContent = prob;

                        if (consensusSignal === "BUY") {
                            signalEl.style.color = "var(--text-main)";
                            triggerSwarmLog("NEO_CHART_AGENT", `Consensus Lock: BUY established at $${currentPrice.toFixed(2)} (Confidence: ${prob})`);
                        } else if (consensusSignal === "SELL") {
                            signalEl.style.color = "#ff3b30";
                            triggerSwarmLog("NEO_CHART_AGENT", `Consensus Lock: SELL established at $${currentPrice.toFixed(2)} (Confidence: ${prob})`);
                        } else {
                            signalEl.style.color = "var(--text-alt)";
                            triggerSwarmLog("NEO_CHART_AGENT", `Consensus Lock: HOLD (Neutral consolidation path)`);
                        }

                    }, 400);
                    evaluationTimeouts.push(t5);

                }, 400);
                evaluationTimeouts.push(t4);

            }, 400);
            evaluationTimeouts.push(t3);

        }, 400);
        evaluationTimeouts.push(t2);

    }, 400);
    evaluationTimeouts.push(t1);
}

// ==========================================================================
// SCROLLING SWARM LOGS SIMULATOR (Orchestrator Simulation)
// ==========================================================================

const logTemplates = [
    { agent: "SYSTEM", message: "CPU load: 14.5% // RAM Allocation: 4.8GB // Core Temp: 42C" },
    { agent: "NEO_CHART_AGENT", message: "Updating ETH/USD historical data frame. Index buffer loaded." },
    { agent: "AgentRAG", message: "Ingested query: 'Evaluate quantitative leverage constraints' // Vector similarity threshold: 0.87" },
    { agent: "AgentRAG", message: "Searching vectors in namespace: 'financial-risk-profiles'. Found 3 documents." },
    { agent: "YOLO_System", message: "Camera stream index 0 connected. Resolution 1920x1080." },
    { agent: "YOLO_System", message: "YOLO object detection: Found 28 bounding boxes // Face embeddings extracted." },
    { agent: "uAI_Care", message: "MedGemma digital twin state updated. Patient health trajectory stable." },
    { agent: "SYSTEM", message: "Cron scheduler triggered database garbage cleanup. Reclaimed 1.2MB memory." },
    { agent: "AgentRAG", message: "Hydrating session state for active conversational router context: [rag-router-4011]" },
    { agent: "SYSTEM", message: "State re-hydration complete. Latency offset 2ms. Session sync confirmed." },
    { agent: "YOLO_System", message: "Verification success: 27/28 matching records updated in SQLite database." }
];

function initSwarmLogs() {
    if (!swarmLogs) return;
    // Add initial log entries
    for (let i = 0; i < 6; i++) {
        const item = logTemplates[Math.floor(Math.random() * logTemplates.length)];
        triggerSwarmLog(item.agent, item.message);
    }
    
    // Periodically append new entries
    setInterval(() => {
        if (isSwarmPaused) return;
        const item = logTemplates[Math.floor(Math.random() * logTemplates.length)];
        triggerSwarmLog(item.agent, item.message);
    }, 2800);
}

function triggerSwarmLog(agent, msg) {
    if (!swarmLogs) return;
    
    const now = new Date();
    const timeStr = now.toTimeString().split(' ')[0];
    
    let agentClass = "log-agent-system";
    if (agent === "NEO_CHART_AGENT") agentClass = "log-agent-neo";
    if (agent === "AgentRAG") agentClass = "log-agent-rag";
    if (agent === "YOLO_System") agentClass = "log-agent-yolo";
    if (agent === "uAI_Care") agentClass = "log-agent-uai";

    const entry = document.createElement('div');
    entry.className = "log-entry";
    entry.innerHTML = `
        <span class="log-time">[${timeStr}]</span>
        <span class="log-agent ${agentClass}">[${agent}]</span>
        <span class="log-text">${msg}</span>
    `;

    swarmLogs.appendChild(entry);
    swarmLogs.scrollTop = swarmLogs.scrollHeight;

    // Prune excessive logs to keep memory low
    if (swarmLogs.childElementCount > 40) {
        swarmLogs.removeChild(swarmLogs.firstChild);
    }
}

function toggleSwarmSimulation() {
    isSwarmPaused = !isSwarmPaused;
    const btn = document.getElementById('btn-pause-swarm');
    if (btn) {
        btn.textContent = isSwarmPaused ? "RESUME" : "PAUSE";
    }
}


// ==========================================================================
// INTERACTIVE COMMAND LINE TERMINAL (CLI API)
// ==========================================================================

function focusConsoleInput() {
    if (consoleInput) consoleInput.focus();
}

function handleConsoleInput(e) {
    if (e.key === 'Enter') {
        const command = consoleInput.value.trim();
        if (command) {
            executeCommand(command);
            terminalHistory.push(command);
            try {
                localStorage.setItem('cli_history', JSON.stringify(terminalHistory));
            } catch (err) {}
            terminalHistoryIndex = terminalHistory.length;
            consoleInput.value = '';
        }
    } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (terminalHistoryIndex > 0) {
            terminalHistoryIndex--;
            consoleInput.value = terminalHistory[terminalHistoryIndex];
        }
    } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (terminalHistoryIndex < terminalHistory.length - 1) {
            terminalHistoryIndex++;
            consoleInput.value = terminalHistory[terminalHistoryIndex];
        } else {
            terminalHistoryIndex = terminalHistory.length;
            consoleInput.value = '';
        }
    } else if (e.key === 'Tab') {
        e.preventDefault();
        const value = consoleInput.value;
        const parts = value.split(/\s+/);
        const cmd = parts[0].toLowerCase();
        
        const commandsList = ['help', 'commands', 'about', 'cat', 'ls', 'projects', 'run', 'skills', 'theme', 'bg', 'matrix', 'ping', 'contact', 'clear'];
        const slugsList = ['neo-chart', 'agent-rag', 'yolo-attendance', 'uai-care'];
        const themesList = ['green', 'cyan', 'amber'];
        const bgModesList = ['particles', 'matrix', 'synapse', 'stars', 'hexgrid', 'sine-wave', 'dna'];

        if (parts.length === 1) {
            // Autocomplete command
            const matches = commandsList.filter(c => c.startsWith(cmd));
            if (matches.length === 1) {
                consoleInput.value = matches[0] + ' ';
            } else if (matches.length > 1) {
                appendLine(`<span class="console-prompt">guest@afaq-ahmad:~$</span> ${value}`);
                appendLine(`Suggestions: <span class="text-glow">${matches.join(', ')}</span>`);
                consoleInput.value = value;
            }
        } else if (parts.length === 2) {
            const arg = parts[1].toLowerCase();
            let matches = [];
            
            if (cmd === 'run') {
                matches = slugsList.filter(s => s.startsWith(arg));
            } else if (cmd === 'theme') {
                matches = themesList.filter(t => t.startsWith(arg));
            } else if (cmd === 'bg') {
                matches = bgModesList.filter(b => b.startsWith(arg));
            } else if (cmd === 'cat' && 'about.txt'.startsWith(arg)) {
                matches = ['about.txt'];
            }

            if (matches.length === 1) {
                consoleInput.value = `${parts[0]} ${matches[0]}`;
            } else if (matches.length > 1) {
                appendLine(`<span class="console-prompt">guest@afaq-ahmad:~$</span> ${value}`);
                appendLine(`Suggestions: <span class="text-glow">${matches.join(', ')}</span>`);
                consoleInput.value = value;
            }
        }
    }
}

// Commands executor
function executeCommand(inputStr) {
    appendLine(`<span class="console-prompt">guest@afaq-ahmad:~$</span> ${inputStr}`);

    const parts = inputStr.split(/\s+/);
    const cmd = parts[0].toLowerCase();
    const args = parts.slice(1);

    switch (cmd) {
        case 'help':
        case 'commands':
            printHelp();
            break;
        case 'about':
        case 'cat':
            if (cmd === 'cat' && args.length > 0 && args[0] === 'about.txt') {
                printAbout();
            } else if (cmd === 'about') {
                printAbout();
            } else {
                appendLine(`cat: ${args[0] || 'missing operand'}: No such file. Try 'cat about.txt'`);
            }
            break;
        case 'ls':
            printLs(args[0]);
            break;
        case 'projects':
            appendLine("Directives matching: NEO Chart, AgentRAG, YOLO Attendance System, uAI Care.");
            appendLine("Execute simulation run using command: <span class='cmd-highlight'>run [project-slug]</span>");
            appendLine("Example: <span class='cmd-highlight'>run neo-chart</span>");
            break;
        case 'run':
            if (args.length === 0) {
                appendLine("Error: Please provide project slug. Usage: run [neo-chart | agent-rag | yolo-attendance | uai-care]");
            } else {
                triggerCLISimulation(args[0]);
            }
            break;
        case 'skills':
            printSkills(args.includes('--bars'));
            break;
        case 'clear':
            if (consoleOutput) consoleOutput.innerHTML = '';
            break;
        case 'theme':
            if (args.length === 0) {
                appendLine(`Current theme: ${currentTheme}. Options: green, cyan, amber.`);
            } else {
                const requestedTheme = args[0].toLowerCase();
                if (['green', 'cyan', 'amber'].includes(requestedTheme)) {
                    setTheme(requestedTheme);
                    appendLine(`Theme updated successfully to: ${requestedTheme}`);
                } else {
                    appendLine(`Unknown theme configuration: '${args[0]}'. Choose from: green, cyan, amber.`);
                }
            }
            break;
        case 'bg':
        case 'background':
            if (args.length === 0) {
                appendLine(`Current background: ${backgroundMode.toUpperCase()}. Options: particles, matrix, synapse, stars, hexgrid, sine-wave, dna.`);
            } else {
                const requestedBg = args[0].toLowerCase();
                const validBgs = ['particles', 'matrix', 'synapse', 'stars', 'hexgrid', 'sine-wave', 'dna'];
                if (validBgs.includes(requestedBg)) {
                    changeBackgroundMode(requestedBg);
                    appendLine(`Background updated successfully to: ${requestedBg.toUpperCase()}`);
                } else {
                    appendLine(`Unknown background: '${args[0]}'. Choose from: particles, matrix, synapse, stars, hexgrid, sine-wave, dna.`);
                }
            }
            break;
        case 'matrix':
            toggleBackgroundMode();
            appendLine(`Background cycled to: ${backgroundMode.toUpperCase()}`);
            break;
        case 'ping':
            appendLine(`Response code 200 OK from local node. Latency: ${pingValElement ? pingValElement.textContent : '12ms'}`);
            break;
        case 'contact':
            appendLine("Mail dispatcher triggered. Please complete SENDER details inside SMTP secure widget form below.");
            window.location.href = "#contact";
            break;
        default:
            appendLine(`AF-OS: command not found: ${cmd}. Type <span class="cmd-highlight">help</span> for authorized parameters.`);
    }

    // Scroll to bottom
    const consoleBody = document.querySelector('.console-body');
    if (consoleBody) {
        consoleBody.scrollTop = consoleBody.scrollHeight;
    }
}

function appendLine(htmlContent) {
    if (!consoleOutput) return;
    const line = document.createElement('p');
    line.innerHTML = htmlContent;
    consoleOutput.appendChild(line);
}

function printHelp() {
    appendLine(`
        <span class="cmd-highlight">help / commands</span>      Show this instruction dashboard.<br>
        <span class="cmd-highlight">cat about.txt</span>         Print details of systems architect profile.<br>
        <span class="cmd-highlight">ls / projects</span>        Explore project directory components.<br>
        <span class="cmd-highlight">run [project]</span>        Run an interactive simulation log for a specific project.<br>
                                    Slugs: <span class="text-glow">neo-chart, agent-rag, yolo-attendance, uai-care</span><br>
        <span class="cmd-highlight">skills [--bars]</span>       Draw cognitive assets graph (use --bars for terminal art).<br>
        <span class="cmd-highlight">theme [name]</span>         Reconfigure matrix colors (green, cyan, amber).<br>
        <span class="cmd-highlight">bg [mode]</span>            Select background mode.<br>
                                    Modes: <span class="text-glow">particles, matrix, synapse, stars, hexgrid, sine-wave, dna</span><br>
        <span class="cmd-highlight">matrix</span>               Cycle falling matrix backgrounds.<br>
        <span class="cmd-highlight">ping</span>                 Measure node network response rate.<br>
        <span class="cmd-highlight">contact</span>              Jump directly to dispatch mailer panel.<br>
        <span class="cmd-highlight">clear</span>                Wipe console log records.
    `);
}

function printAbout() {
    appendLine(`
        <span class="text-glow">--- USER PROFILE CONTEXT ---</span><br>
        NAME: Afaq Ahmad<br>
        SPECIALIZATION: AI/ML Engineering & High-Performance Computing (HPC)<br>
        BIO: I build quantitative systems, multi-agent orchestrators, and system-level architectures.<br>
             My work focuses on optimizing GPGPU CUDA kernels, maintaining persistent agent states,<br>
             and crafting industrial knowledge indices with complex RAG structures.<br>
        LOC: Islamabad / Remote<br>
        ----------------------------
    `);
}

function printLs(arg) {
    appendLine("total 4");
    appendLine("-rw-r--r--   1 guest  users   512 Jun 25 21:26 about.txt");
    appendLine("drwxr-xr-x   4 guest  users  4096 Jun 25 21:26 <span class='text-glow'>projects/</span>");
    appendLine("-rwxr-xr-x   1 guest  users  2048 Jun 25 21:26 matrix_script.sh");
}

function printSkills(useBars) {
    if (useBars) {
        appendLine("Drawing Ascii cognitive assets bar charts:");
        appendLine("LLMs & Agents    [====================] 95%");
        appendLine("AgentRAG         [==================  ] 90%");
        appendLine("CUDA C & GPGPU   [=================   ] 85%");
        appendLine("Quant Analysis   [==================  ] 88%");
        appendLine("Linux Core Sys   [==================  ] 90%");
        appendLine("Python/C/MedGemma    [====================] 95%");
    } else {
        appendLine("Cognitive stack list: LLMs, Agentic RAG, CUDA C, OpenMP, Quantitative Analytics, Linux Systems, MedGemma, PyTorch, PySpark.");
        appendLine("Hint: Run command <span class='cmd-highlight'>skills --bars</span> to print terminal bar graph representation.");
    }
}

// ==========================================================================
// PROJECTS SIMULATION ENGINE OVERLAY
// ==========================================================================

const simulationLogs = {
    'neo-chart': [
        "Initializing NeoChart Multi-Agent swarm model parameters...",
        "Connecting to Binance Websocket pipeline for ticker BTCUSDT...",
        "Evaluating moving averages crossover criteria [MA-7 vs MA-25]...",
        "Analyzing reddit/twitter market sentiment vectors for cryptocurrency namespace...",
        "Positive sentiment score index: +0.74 (Strong Bullish Momentum)",
        "Computing optimal risk parameters... Max leverage: 3x.",
        "ORDER DESPATCHED: BUY 0.24 BTC at $68,240 // Confidence level: 91.2%",
        "Simulation successfully finalized."
    ],
    'agent-rag': [
        "Loading chunk data indices from enterprise Slack exports...",
        "Embedding chunk datasets with neural model: text-embedding-3-small...",
        "Upserting embeddings into Pinecone indexing tables... Size: 14,202 nodes.",
        "Compiling conversational graph router utilizing LangGraph runtime...",
        "Query payload: 'Examine clinical OS latency criteria.'",
        "Semantic matching score: 0.945 (Source document: system_constraints.pdf)",
        "Augmenting context parameters. Generating verified output matrix...",
        "SUCCESS: Dispatching reply. Token latency: 142ms."
    ],
    'yolo-attendance': [
        "Initializing YOLO attendance tracking pipeline...",
        "Loading YOLOv8 object detection weights... Done.",
        "Detecting student presence bounding boxes from class camera stream...",
        " -> Detected 32 classroom nodes // Extracting facial ROIs...",
        "Extracting face embeddings using FaceNet backbone...",
        "Matching embeddings against registered database records...",
        " -> 30/32 matched successfully (Confidence threshold > 0.85)",
        " -> 2 unmatched/absent nodes logged for manual review",
        "Writing attendance logs to local SQLite database... Done.",
        "Classroom tracking active. System code 200 SUCCESS."
    ],
    'uai-care': [
        "Initializing uAI Care pipeline utilizing MedGemma clinical-grade models...",
        "Phase 1-4 Clinical Interview: Synthesizing patient history, symptoms, and vitals...",
        "Multi-Modal Ingestion: Parsing chest X-ray image (PNG) and blood panel lab report (PDF)...",
        "Extracting clinical data: Patient shows borderline iron deficiency, chest X-ray normal.",
        "Generating evidence-based differential diagnoses. Confidence score: 0.94",
        "Predictive Digital Twin: Simulating health trajectories over 7, 30, and 90-day horizons...",
        "Personalized Care Planning: Generating custom diet and exercise prescriptions. Contraindications checked.",
        "Safety-First Orchestration: Double-checking proposed medicine list against patient EHR...",
        "EHR Interaction Alert: No active contraindications. Prescription safety level: 100% verified.",
        "uAI Care persistent Digital Twin State saved. Status: STABLE."
    ]
};

// Start card simulation overlay
function runProjectSimulation(projSlug) {
    const card = document.getElementById(`project-${projSlug}`);
    if (!card) return;

    // Check if overlay is already active
    if (card.querySelector('.simulation-overlay')) return;

    // Create simulation screen elements
    const overlay = document.createElement('div');
    overlay.className = "simulation-overlay";
    overlay.innerHTML = `
        <button class="sim-close-btn" onclick="closeProjectSimulation(event, '${projSlug}')">CLOSE TERMINAL</button>
        <div class="sim-output" style="flex-grow:1; overflow-y:auto; line-height:1.4;">
            <p style="color:var(--text-alt); font-weight:bold;">$ python simulation.py --target ${projSlug}</p>
        </div>
    `;

    card.appendChild(overlay);

    // Dynamic typing output
    const outputEl = overlay.querySelector('.sim-output');
    const logs = simulationLogs[projSlug] || ["Initiating dummy system simulation...", "Done."];
    let logIdx = 0;

    function typeLog() {
        if (logIdx < logs.length) {
            const p = document.createElement('p');
            p.textContent = `> ${logs[logIdx]}`;
            outputEl.appendChild(p);
            outputEl.scrollTop = outputEl.scrollHeight;
            logIdx++;
            setTimeout(typeLog, 500 + Math.random() * 600);
        }
    }
    setTimeout(typeLog, 400);
}

function closeProjectSimulation(e, projSlug) {
    e.stopPropagation();
    const card = document.getElementById(`project-${projSlug}`);
    if (card) {
        const overlay = card.querySelector('.simulation-overlay');
        if (overlay) card.removeChild(overlay);
    }
}

// Trigger simulation from CLI terminal directly
function triggerCLISimulation(projSlug) {
    const validSlugs = ['neo-chart', 'agent-rag', 'yolo-attendance', 'uai-care'];
    if (!validSlugs.includes(projSlug)) {
        appendLine(`Error: Project '${projSlug}' is not in active portfolio registry.`);
        return;
    }

    appendLine(`Deploying virtual overlay simulation for: ${projSlug}...`);
    
    // Auto scroll down to projects section and trigger the visual simulator
    window.location.href = `#project-${projSlug}`;
    setTimeout(() => {
        runProjectSimulation(projSlug);
    }, 400);
}


// ==========================================================================
// SMTP DISPATCH MAILER SECURE WIDGET SYSTEM
// ==========================================================================

function handleMailerSubmit(e) {
    e.preventDefault();

    const name = document.getElementById('contact-name').value;
    const email = document.getElementById('contact-email').value;
    const message = document.getElementById('contact-message').value;
    const honey = document.getElementById('contact-honey') ? document.getElementById('contact-honey').value : "";
    const consoleLog = document.getElementById('smtp-log');

    if (!consoleLog) return;

    // Reset console log
    consoleLog.innerHTML = "";

    // Bot honeypot check
    if (honey) {
        const p = document.createElement('p');
        p.className = "console-warn";
        p.textContent = "[SPAM DETECTED] Connection terminated silently.";
        consoleLog.appendChild(p);
        return;
    }
    
    // Disable inputs & submit button to mimic process lock
    const form = document.getElementById('contact-form');
    const formElements = form.querySelectorAll('input, textarea, button');
    formElements.forEach(el => el.disabled = true);

    const logs = [
        { type: 'info', text: "SYS_STATUS: Connecting to afaq-ahmad SMTP node..." },
        { type: 'info', text: `SYS_STATUS: Resolving SSL handshake with mailer DNS...` },
        { type: 'info', text: `SYS_STATUS: Establishing connection for sender: ${email}` },
        { type: 'info', text: "SYS_STATUS: Negotiating AES-256 secure encryption parameters... Done." },
        { type: 'info', text: "SYS_STATUS: Enqueueing transmission packet metadata payload..." },
        { type: 'warn', text: "SYS_WARNING: Scanning transmission payload for malicious script vectors..." },
        { type: 'info', text: "SYS_STATUS: Integrity scan verified. Content clean." },
        { type: 'info', text: "SYS_STATUS: Injecting mail packet to SMTP relay route..." },
        { type: 'info', text: "SYS_STATUS: Transmitting payload securely to FormSubmit..." }
    ];

    let logIdx = 0;

    function typeMailerLog() {
        if (logIdx < logs.length) {
            const p = document.createElement('p');
            const data = logs[logIdx];
            
            if (data.type === 'success') p.className = "console-success";
            else if (data.type === 'warn') p.className = "console-warn";
            else if (data.type === 'info') p.className = "console-info";

            p.textContent = data.text;
            consoleLog.appendChild(p);
            consoleLog.scrollTop = consoleLog.scrollHeight;
            logIdx++;
            setTimeout(typeMailerLog, 300 + Math.random() * 300);
        } else {
            // Perform actual email transmission via FormSubmit
            fetch("https://formsubmit.co/ajax/malakafaqahmad@gmail.com", {
                method: "POST",
                headers: { 
                    "Content-Type": "application/json",
                    "Accept": "application/json"
                },
                body: JSON.stringify({
                    name: name,
                    email: email,
                    message: message,
                    _subject: `[Portfolio Connection] Message from ${name}`
                })
            })
            .then(response => response.json())
            .then(data => {
                const p = document.createElement('p');
                p.className = "console-success";
                p.textContent = "[SUCCESS] Transaction complete (Code 250 OK). Message dispatched successfully.";
                consoleLog.appendChild(p);
                consoleLog.scrollTop = consoleLog.scrollHeight;
                
                // Unlock form and clear inputs
                formElements.forEach(el => el.disabled = false);
                form.reset();
            })
            .catch(error => {
                const p = document.createElement('p');
                p.className = "console-warn";
                p.innerHTML = `[ERROR] Network dispatch failed. <a href="mailto:malakafaqahmad@gmail.com?subject=Portfolio%20Connection&body=${encodeURIComponent(message)}" style="color:var(--text-alt); text-decoration:underline; font-weight:bold;">Click here to send direct via Email app</a>.`;
                consoleLog.appendChild(p);
                consoleLog.scrollTop = consoleLog.scrollHeight;
                
                formElements.forEach(el => el.disabled = false);
            });
        }
    }

    typeMailerLog();
}

// Modal open/close actions
function closeModal() {
    const modal = document.getElementById('cli-modal');
    if (modal) modal.classList.add('hidden');
}

// ==========================================================================
// SYNAPSE BRIDGE CANVAS SYSTEM (Quant Chart & Decision Engine Connection)
// ==========================================================================

let rlPos = { x: 0, y: 0 };
let llmPos = { x: 0, y: 0 };
let radarPos = { x: 0, y: 0 };
let signalPos = { x: 0, y: 0 };
let hubPos = { x: 0, y: 0 };

let synapsePulsesList = [];
let centralHubFlash = 0;

function initSynapseBridge() {
    synapseCanvas = document.getElementById('synapseBridgeCanvas');
    if (!synapseCanvas) return;
    synapseCtx = synapseCanvas.getContext('2d');
    resizeSynapseCanvas();
}

function resizeSynapseCanvas() {
    if (!synapseCanvas) return;
    const container = synapseCanvas.parentElement;
    synapseCanvas.width = container.clientWidth;
    synapseCanvas.height = container.clientHeight;
    updateSynapseCoordinates();
}

function updateSynapseCoordinates() {
    if (!synapseCanvas) return;
    
    const container = synapseCanvas.parentElement;
    if (synapseCanvas.width !== container.clientWidth || synapseCanvas.height !== container.clientHeight) {
        synapseCanvas.width = container.clientWidth;
        synapseCanvas.height = container.clientHeight;
    }

    const cRect = synapseCanvas.getBoundingClientRect();

    function getCenter(el) {
        if (!el) return { x: 0, y: 0 };
        const r = el.getBoundingClientRect();
        return {
            x: (r.left + r.right) / 2 - cRect.left,
            y: (r.top + r.bottom) / 2 - cRect.top
        };
    }

    rlPos = getCenter(rlDecisionEl);
    llmPos = getCenter(llmDecisionEl);
    radarPos = getCenter(newsRadarFeedEl);
    signalPos = getCenter(signalEl);

    // Midpoint between Left stats Signal box and Right agent decisions column
    hubPos = {
        x: (signalPos.x + rlPos.x) / 2,
        y: (rlPos.y + llmPos.y + radarPos.y) / 3
    };
}

function spawnSynapsePulse(fromKey) {
    let start = { x: 0, y: 0 };
    let end = hubPos;
    
    if (fromKey === 'rl') start = rlPos;
    else if (fromKey === 'llm') start = llmPos;
    else if (fromKey === 'radar') start = radarPos;
    else if (fromKey === 'hub') {
        start = hubPos;
        end = signalPos;
    }

    synapsePulsesList.push({
        startX: start.x,
        startY: start.y,
        endX: end.x,
        endY: end.y,
        progress: 0,
        speed: (fromKey === 'hub') ? 0.05 : 0.03, // final pulse travels faster
        isFinal: (fromKey === 'hub')
    });
}

function triggerSignalElFlash() {
    if (!signalEl) return;
    signalEl.style.textShadow = "0 0 25px #ffffff, 0 0 10px var(--text-main)";
    signalEl.style.transform = "scale(1.2)";
    signalEl.style.transition = "transform 0.1s ease, text-shadow 0.1s ease";
    
    setTimeout(() => {
        signalEl.style.textShadow = "";
        signalEl.style.transform = "scale(1.0)";
    }, 450);
}

function drawSynapsesBridge() {
    if (!synapseCanvas || !synapseCtx) return;
    updateSynapseCoordinates();

    synapseCtx.clearRect(0, 0, synapseCanvas.width, synapseCanvas.height);

    let primaryColor = getThemeColor();
    let accentColor = (currentTheme === 'green') ? '#00e5ff' : 
                      (currentTheme === 'cyan') ? '#ff007f' : '#00ffaa';

    // Draw static connection pathways
    synapseCtx.lineWidth = 1.5;
    synapseCtx.strokeStyle = hexToRgba(primaryColor, 0.08);
    
    // Curvy pathways from decisions to the central hub
    const sources = [rlPos, llmPos, radarPos];
    sources.forEach(src => {
        synapseCtx.beginPath();
        synapseCtx.moveTo(src.x, src.y);
        synapseCtx.bezierCurveTo(
            (src.x + hubPos.x) / 2, src.y,
            (src.x + hubPos.x) / 2, hubPos.y,
            hubPos.x, hubPos.y
        );
        synapseCtx.stroke();
    });

    // Curvy pathway from hub to final signal output box
    synapseCtx.strokeStyle = hexToRgba(accentColor, 0.12);
    synapseCtx.beginPath();
    synapseCtx.moveTo(hubPos.x, hubPos.y);
    synapseCtx.bezierCurveTo(
        (hubPos.x + signalPos.x) / 2, hubPos.y,
        (hubPos.x + signalPos.x) / 2, signalPos.y,
        signalPos.x, signalPos.y
    );
    synapseCtx.stroke();

    // Central Neuron Hub updates & drawing
    if (centralHubFlash > 0.02) {
        centralHubFlash -= 0.015;
    } else {
        centralHubFlash = 0;
    }

    // Hub glow
    synapseCtx.fillStyle = hexToRgba(primaryColor, 0.3 + centralHubFlash * 0.7);
    synapseCtx.shadowColor = primaryColor;
    synapseCtx.shadowBlur = 4 + centralHubFlash * 15;
    synapseCtx.beginPath();
    synapseCtx.arc(hubPos.x, hubPos.y, 4.5 + centralHubFlash * 4, 0, Math.PI * 2);
    synapseCtx.fill();
    synapseCtx.shadowBlur = 0; // reset

    // Draw active traveling pulses
    for (let i = synapsePulsesList.length - 1; i >= 0; i--) {
        let p = synapsePulsesList[i];
        p.progress += p.speed;
        
        if (p.progress >= 1.0) {
            if (!p.isFinal) {
                // Spark node collision triggers flash & final command fire
                centralHubFlash = 1.0;
                spawnSynapsePulse('hub');
            } else {
                // Sparks final box lock blinks
                triggerSignalElFlash();
            }
            synapsePulsesList.splice(i, 1);
            continue;
        }

        // Cubic bezier coordinates interpolation
        let t = p.progress;
        let cx1 = (p.startX + p.endX) / 2;
        let cy1 = p.startY;
        let cx2 = (p.startX + p.endX) / 2;
        let cy2 = p.endY;

        let px = Math.pow(1-t, 3)*p.startX + 3*Math.pow(1-t, 2)*t*cx1 + 3*(1-t)*Math.pow(t, 2)*cx2 + Math.pow(t, 3)*p.endX;
        let py = Math.pow(1-t, 3)*p.startY + 3*Math.pow(1-t, 2)*t*cy1 + 3*(1-t)*Math.pow(t, 2)*cy2 + Math.pow(t, 3)*p.endY;

        // Glowing pulse particle
        synapseCtx.fillStyle = p.isFinal ? '#ffffff' : primaryColor;
        synapseCtx.shadowColor = p.isFinal ? accentColor : primaryColor;
        synapseCtx.shadowBlur = 10;
        synapseCtx.beginPath();
        synapseCtx.arc(px, py, p.isFinal ? 3.5 : 2.5, 0, Math.PI * 2);
        synapseCtx.fill();
        synapseCtx.shadowBlur = 0;
    }
}