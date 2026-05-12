const canvas = document.getElementById('game-canvas');
const ctx = canvas.getContext('2d');
const scoreElement = document.getElementById('current-score');
const highScoreElement = document.getElementById('high-score');
const startScreen = document.getElementById('start-screen');
const gameOverScreen = document.getElementById('game-over-screen');
const startBtn = document.getElementById('start-btn');
const restartBtn = document.getElementById('restart-btn');
const finalScoreElement = document.getElementById('final-score');

// Game Constants
const GRID_SIZE = 20;
let CANVAS_SIZE = 400; // Will be set based on container
let tileCount = CANVAS_SIZE / GRID_SIZE;

// Game State
let snake = [];
let food = { x: 5, y: 5 };
let dx = 1;
let dy = 0;
let score = 0;
let highScore = localStorage.getItem('snake-high-score') || 0;
let gameSpeed = 100; // ms per frame
let isPaused = true;
let lastRenderTime = 0;
let foodPulse = 0; // For food animation

// Setup Canvas Size
function resizeCanvas() {
    const container = document.getElementById('game-board-wrapper');
    CANVAS_SIZE = container.clientWidth;
    canvas.width = CANVAS_SIZE;
    canvas.height = CANVAS_SIZE;
    tileCount = CANVAS_SIZE / GRID_SIZE;
}

window.addEventListener('resize', resizeCanvas);
resizeCanvas();

// Initialize Game
function initGame() {
    snake = [
        { x: 10, y: 10 },
        { x: 9, y: 10 },
        { x: 8, y: 10 }
    ];
    dx = 1;
    dy = 0;
    score = 0;
    updateScore();
    spawnFood();
    isPaused = false;
    startScreen.classList.remove('active');
    gameOverScreen.classList.remove('active');
    requestAnimationFrame(main);
}

function updateScore() {
    scoreElement.textContent = score.toString().padStart(3, '0');
    highScoreElement.textContent = highScore.toString().padStart(3, '0');
}

function spawnFood() {
    food.x = Math.floor(Math.random() * (tileCount - 1));
    food.y = Math.floor(Math.random() * (tileCount - 1));
    
    // Ensure food doesn't spawn on snake
    snake.forEach(part => {
        if (part.x === food.x && part.y === food.y) spawnFood();
    });
}

// Game Loop
function main(currentTime) {
    if (isPaused) return;

    window.requestAnimationFrame(main);

    const secondsSinceLastRender = (currentTime - lastRenderTime);
    if (secondsSinceLastRender < gameSpeed) return;

    lastRenderTime = currentTime;

    update();
    draw();
}

function update() {
    // Create new head
    const head = { x: snake[0].x + dx, y: snake[0].y + dy };

    // Collision Detection: Walls
    if (head.x < 0 || head.x >= tileCount || head.y < 0 || head.y >= tileCount) {
        gameOver();
        return;
    }

    // Collision Detection: Self
    for (let i = 0; i < snake.length; i++) {
        if (snake[i].x === head.x && snake[i].y === head.y) {
            gameOver();
            return;
        }
    }

    snake.unshift(head);

    // Collision Detection: Food
    if (head.x === food.x && head.y === food.y) {
        score += 10;
        if (score > highScore) {
            highScore = score;
            localStorage.setItem('snake-high-score', highScore);
        }
        updateScore();
        spawnFood();
        // Increase speed slightly
        if (gameSpeed > 60) gameSpeed -= 2;
    } else {
        snake.pop();
    }
    
    // Update animation states
    foodPulse += 0.2;
}

function draw() {
    // Clear Canvas
    ctx.fillStyle = '#050110';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw Grid Lines (Subtle)
    ctx.strokeStyle = 'rgba(5, 217, 232, 0.03)';
    ctx.lineWidth = 0.5;
    for (let i = 0; i < tileCount; i++) {
        ctx.beginPath();
        ctx.moveTo(i * GRID_SIZE, 0);
        ctx.lineTo(i * GRID_SIZE, canvas.height);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(0, i * GRID_SIZE);
        ctx.lineTo(canvas.width, i * GRID_SIZE);
        ctx.stroke();
    }

    // Draw Food with Pulse Glow
    const pulseScale = Math.sin(foodPulse) * 4;
    ctx.shadowBlur = 15 + pulseScale;
    ctx.shadowColor = '#ff003c';
    ctx.fillStyle = '#ff003c';
    
    // Rounded square for food
    const fX = food.x * GRID_SIZE + 4;
    const fY = food.y * GRID_SIZE + 4;
    const fS = GRID_SIZE - 8;
    ctx.beginPath();
    ctx.roundRect(fX - pulseScale/2, fY - pulseScale/2, fS + pulseScale, fS + pulseScale, 4);
    ctx.fill();

    // Draw Snake with Gradient & Glow
    snake.forEach((part, index) => {
        const isHead = index === 0;
        const color = isHead ? '#00ff41' : `rgba(0, 255, 65, ${1 - index / snake.length * 0.7})`;
        
        ctx.shadowBlur = isHead ? 25 : 10;
        ctx.shadowColor = '#00ff41';
        ctx.fillStyle = color;
        
        const padding = isHead ? 1 : 2;
        const size = GRID_SIZE - padding * 2;
        const x = part.x * GRID_SIZE + padding;
        const y = part.y * GRID_SIZE + padding;
        
        ctx.beginPath();
        ctx.roundRect(x, y, size, size, isHead ? 6 : 4);
        ctx.fill();
        
        // Add a "core" glow to head
        if (isHead) {
            ctx.fillStyle = '#fff';
            ctx.beginPath();
            ctx.roundRect(x + size/3, y + size/3, size/3, size/3, 2);
            ctx.fill();
        }
    });
    
    // Reset shadow
    ctx.shadowBlur = 0;
}

function gameOver() {
    isPaused = true;
    finalScoreElement.textContent = score;
    gameOverScreen.classList.add('active');
    gameSpeed = 100;
}

// Input Handling
window.addEventListener('keydown', e => {
    switch (e.key) {
        case 'ArrowUp':
        case 'w':
        case 'W':
            if (dy !== 1) { dx = 0; dy = -1; }
            break;
        case 'ArrowDown':
        case 's':
        case 'S':
            if (dy !== -1) { dx = 0; dy = 1; }
            break;
        case 'ArrowLeft':
        case 'a':
        case 'A':
            if (dx !== 1) { dx = -1; dy = 0; }
            break;
        case 'ArrowRight':
        case 'd':
        case 'D':
            if (dx !== -1) { dx = 1; dy = 0; }
            break;
    }
});

startBtn.addEventListener('click', initGame);
restartBtn.addEventListener('click', initGame);

// Initial draw
highScoreElement.textContent = highScore.toString().padStart(3, '0');
draw();
