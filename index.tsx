/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

// --- DOM Elements ---
const scoreEl = document.getElementById('score') as HTMLElement;
const gameArea = document.getElementById('game-area') as HTMLElement;

// --- Game State ---
let score = 0;
const COIN_DIAMETER = 50;
const SPAWN_INTERVAL_MS = 1000; // How often new coins appear
const COIN_LIFESPAN_MS = 2000;  // How long a coin stays on screen

/**
 * Updates the score display in the HTML.
 */
function updateScoreDisplay(): void {
    scoreEl.textContent = score.toString();
}

/**
 * Creates a single coin, adds it to the game area, and sets up its lifecycle.
 */
function createCoin(): void {
    if (!gameArea) return;

    const coin = document.createElement('div');
    coin.className = 'coin';
    coin.setAttribute('role', 'button');
    coin.setAttribute('aria-label', 'Click to collect coin');

    // Calculate maximum coordinates for coin placement
    const maxX = gameArea.clientWidth - COIN_DIAMETER;
    const maxY = gameArea.clientHeight - COIN_DIAMETER;

    // Generate random positions
    const randomX = Math.floor(Math.random() * maxX);
    const randomY = Math.floor(Math.random() * maxY);

    coin.style.left = `${randomX}px`;
    coin.style.top = `${randomY}px`;

    // --- Event Handlers ---

    // Handle coin removal if not clicked in time
    const lifespanTimeout = setTimeout(() => {
        coin.remove();
    }, COIN_LIFESPAN_MS);

    // Handle coin click
    coin.addEventListener('click', () => {
        score++;
        updateScoreDisplay();
        clearTimeout(lifespanTimeout); // Prevent removal after click
        coin.remove();
    });

    gameArea.appendChild(coin);
}

/**
 * Starts the game by initializing the score and beginning the coin spawn loop.
 */
function startGame(): void {
    score = 0;
    updateScoreDisplay();
    setInterval(createCoin, SPAWN_INTERVAL_MS);
}

// --- Game Start ---
startGame();
