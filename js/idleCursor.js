// Depois de IDLE_MS sem mover, clicar, rolar ou teclar, o cursor faz uma de suas loucuras.
const IDLE_MS = 15000;
const CURSOR_SRC = '/cursor.svg';
const CURSOR_SIZE = 28;
const HOTSPOT = { x: 8, y: 5 };

// multiplicação: limite para não cobrir todo o conteúdo
const MULTIPLY_MAX = 140;
const MULTIPLY_INTERVAL = 45;

const ACTIVITY_EVENTS = ['mousemove', 'mousedown', 'wheel', 'scroll', 'keydown', 'touchstart'];

let idleTimer = null;
let spawnTimer = null;
let layer = null;
const pointer = { x: window.innerWidth / 2, y: window.innerHeight / 2 };

// size em px: o SVG é renderizado nesse tamanho (vetor nítido, sem escala de bitmap)
function createCursor(x, y, size = CURSOR_SIZE) {
    const k = size / CURSOR_SIZE;
    const img = document.createElement('img');
    img.src = CURSOR_SRC;
    img.alt = '';
    img.className = 'idle-cursor__item';
    img.draggable = false;
    img.style.width = `${size}px`;
    img.style.height = `${size}px`;
    img.style.left = `${x - HOTSPOT.x * k}px`;
    img.style.top = `${y - HOTSPOT.y * k}px`;
    return img;
}

function createLayer(effect) {
    const el = document.createElement('div');
    el.className = `idle-cursor idle-cursor--${effect}`;
    el.setAttribute('aria-hidden', 'true');
    document.body.appendChild(el);
    return el;
}

// 1. cursor exageradamente grande, quase do tamanho da viewport — instantâneo
function giant() {
    layer = createLayer('giant');
    document.documentElement.classList.add('idle-cursor--giant');

    const size = Math.min(window.innerWidth, window.innerHeight) * 0.92;
    layer.appendChild(createCursor(pointer.x, pointer.y, size));
}

// 2. multiplica-se loucamente pela tela, até um limite
function multiply() {
    layer = createLayer('multiply');
    let total = 0;

    spawnTimer = setInterval(() => {
        if (total >= MULTIPLY_MAX) {
            clearInterval(spawnTimer);
            spawnTimer = null;
            return;
        }
        const x = Math.random() * window.innerWidth;
        const y = Math.random() * window.innerHeight;
        layer.appendChild(createCursor(x, y));
        total++;
    }, MULTIPLY_INTERVAL);
}

const EFFECTS = { giant, multiply };

export function triggerIdle(name) {
    clear();
    const names = Object.keys(EFFECTS);
    const effect = EFFECTS[name] || EFFECTS[names[Math.floor(Math.random() * names.length)]];
    effect();
}

function clear() {
    clearInterval(spawnTimer);
    spawnTimer = null;
    document.documentElement.classList.remove('idle-cursor--giant');

    if (!layer) return;
    const leaving = layer;
    layer = null;
    leaving.classList.add('is__leaving');
    leaving.addEventListener('transitionend', () => leaving.remove(), { once: true });
    setTimeout(() => leaving.remove(), 400); // garantia caso o transitionend não dispare
}

function schedule() {
    clearTimeout(idleTimer);
    idleTimer = setTimeout(() => {
        if (document.hidden) return schedule();
        triggerIdle();
    }, IDLE_MS);
}

function onActivity(e) {
    if (e.clientX !== undefined) {
        pointer.x = e.clientX;
        pointer.y = e.clientY;
    }
    clear();
    schedule();
}

export function initIdleCursor() {
    // só em dispositivos com mouse — no toque não existe cursor
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    ACTIVITY_EVENTS.forEach(evt => window.addEventListener(evt, onActivity, { passive: true }));
    schedule();
}
