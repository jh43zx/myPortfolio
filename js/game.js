const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const bg = new Image();
bg.src = "assets/background.png";

const playerImg = new Image();
playerImg.src = "assets/player.png";

const obstacleImg = new Image();
obstacleImg.src = "assets/obstacle.png";

let player = {
    x: 350,
    y: 500,
    width: 50,
    height: 50,
    speed: 5,
    hp: 3
};

let obstacles = [];
let keys = {};
let gameTime = 0;
let gameOver = false;
let spawnRate = 100;

const bgm = document.getElementById("bgm");
const gameoverSound = document.getElementById("gameoverSound");

document.addEventListener("keydown", e => keys[e.key] = true);
document.addEventListener("keyup", e => keys[e.key] = false);

function spawnObstacle() {
    obstacles.push({
        x: Math.random() * 750,
        y: -50,
        size: 40,
        speed: 2 + gameTime * 0.05
    });
}

function update() {
    if (gameOver) return;

    gameTime += 0.016;
    document.getElementById("time").innerText = Math.floor(gameTime);

    if (Math.random() * spawnRate < 1) spawnObstacle();

    spawnRate = Math.max(20, 100 - gameTime);

    if (keys["ArrowLeft"]) player.x -= player.speed;
    if (keys["ArrowRight"]) player.x += player.speed;

    obstacles.forEach((obs, index) => {
        obs.y += obs.speed;

        if (
            obs.x < player.x + player.width &&
            obs.x + obs.size > player.x &&
            obs.y < player.y + player.height &&
            obs.y + obs.size > player.y
        ) {
            obstacles.splice(index, 1);
            player.hp--;
            document.getElementById("hp").innerText = player.hp;

            if (player.hp <= 0) {
                endGame();
            }
        }
    });
}

function draw() {
    ctx.drawImage(bg, 0, 0, 800, 600);

    ctx.drawImage(playerImg, player.x, player.y, player.width, player.height);

    obstacles.forEach(obs => {
        ctx.drawImage(obstacleImg, obs.x, obs.y, obs.size, obs.size);
    });
}

function gameLoop() {
    ctx.clearRect(0, 0, 800, 600);
    update();
    draw();
    requestAnimationFrame(gameLoop);
}

function endGame() {
    gameOver = true;
    bgm.pause();
    gameoverSound.play();
    document.getElementById("gameOverScreen").classList.remove("hidden");
}

function restartGame() {
    location.reload();
}

bg.onload = () => {
    bgm.play();
    gameLoop();
};