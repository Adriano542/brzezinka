// 1. OBRACANIE KARTY NBA
const nbaCard = document.getElementById('nbaCard');
nbaCard.addEventListener('click', () => {
    nbaCard.classList.toggle('flipped');
});

// 2. ASTRA CAR AUDIO (PLAYLISTA + PRZYCISK DO YOUTUBE)
const trackButtons = document.querySelectorAll('.track-btn');
const trackTitle = document.getElementById('trackTitle');
const ytLink = document.getElementById('ytLink');

trackButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        trackButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        trackTitle.textContent = btn.dataset.title;
        ytLink.href = btn.dataset.yt;
    });
});

// 3. GENERATOR WRÓŻB NA 2027
const fortunes = [
    "🚗 Zero mandatów i zawsze wolne miejsce parkingowe dla Opelka",
    "🏀 W 2027 Twoja skuteczność rzutów za 3 punkty przebije rekordy NBA",
    "🐱 Spotkasz na swojej drodze wyjątkowo przyjaznego kota, który da się pogłaskać",
    "📝 Na maturze trafisz dokładnie na temat, który przejrzałaś „tak tylko na wszelki wypadek” dzień wcześniej o 23:00.",
    "🔥 Wrócisz z Łódź Summer Festival z głosem zdartym tak, że przez dwa dni Astra będzie głośniejsza od Ciebie.",
    "💜💛 Lakersi zdobędą mistrzostwo, a Ty zgarniesz najlepszy koszykarski merch",
    "⛽ Paliwo do Astry będzie magicznie wolniej schodzić."
];

const fortuneBtn = document.getElementById('fortuneBtn');
const fortuneResult = document.getElementById('fortuneResult');

fortuneBtn.addEventListener('click', () => {
    const randomIndex = Math.floor(Math.random() * fortunes.length);
    fortuneResult.textContent = fortunes[randomIndex];
});

// 4. MINI-GIERKA: KOCI RZUT DO KOSZA
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const scoreEl = document.getElementById('score');
const wishMessage = document.getElementById('wishMessage');

// Zdjęcie kota nad koszem (podmień nazwę pliku na właściwą)
const hoopCatImg = new Image();
hoopCatImg.src = 'klusek.jpg';
let hoopCatLoaded = false;

hoopCatImg.onload = () => {
    hoopCatLoaded = true;
};

let score = 0;

// Kosz (rusza się na boki)
const hoop = {
    x: 135,
    y: 80,
    width: 80,
    height: 10,
    speed: 2.2,
    dir: 1
};

// Piłka
const ball = {
    x: canvas.width / 2,
    y: 340,
    radius: 18,
    vy: 0,
    isShooting: false
};

function resetBall() {
    ball.x = canvas.width / 2;
    ball.y = 340;
    ball.vy = 0;
    ball.isShooting = false;
}

function shootBall() {
    if (!ball.isShooting) {
        ball.isShooting = true;
        ball.vy = -11;
    }
}

canvas.addEventListener('click', shootBall);
window.addEventListener('keydown', (e) => {
    if (e.code === 'Space' && document.activeElement === document.body) {
        e.preventDefault();
        shootBall();
    }
});

function drawCatAboveHoop(x, y, size = 40) {
    if (!hoopCatLoaded) {
        ctx.font = '28px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('🐱', x, y + 10);
        return;
    }

    const radius = size / 2;

    ctx.save();
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.clip();
    ctx.drawImage(hoopCatImg, x - radius, y - radius, size, size);
    ctx.restore();

    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.lineWidth = 2;
    ctx.strokeStyle = '#FDB927';
    ctx.stroke();
}

function update() {
    hoop.x += hoop.speed * hoop.dir;
    if (hoop.x + hoop.width > canvas.width - 20 || hoop.x < 20) {
        hoop.dir *= -1;
    }

    if (ball.isShooting) {
        ball.y += ball.vy;
        ball.vy += 0.25;

        if (
            ball.vy > 0 &&
            ball.y >= hoop.y - 5 &&
            ball.y <= hoop.y + 15 &&
            ball.x > hoop.x &&
            ball.x < hoop.x + hoop.width
        ) {
            score++;
            scoreEl.textContent = score;
            if (score >= 1) {
                wishMessage.classList.remove('hidden');
            }
            resetBall();
        }

        if (ball.y > canvas.height + 30) {
            resetBall();
        }
    }
}

function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Tablica
    ctx.fillStyle = 'rgba(255, 255, 255, 0.15)';
    ctx.fillRect(hoop.x - 10, hoop.y - 45, hoop.width + 20, 50);
    ctx.strokeStyle = '#FDB927';
    ctx.lineWidth = 2;
    ctx.strokeRect(hoop.x - 10, hoop.y - 45, hoop.width + 20, 50);

    // Zdjęcie kota nad koszem
    drawCatAboveHoop(hoop.x + hoop.width / 2, hoop.y - 66, 40);

    // Siatka
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.5)';
    ctx.beginPath();
    ctx.moveTo(hoop.x + 5, hoop.y + 5);
    ctx.lineTo(hoop.x + 15, hoop.y + 40);
    ctx.lineTo(hoop.x + hoop.width - 15, hoop.y + 40);
    ctx.lineTo(hoop.x + hoop.width - 5, hoop.y + 5);
    ctx.stroke();

    // Obręcz
    ctx.fillStyle = '#ff6b00';
    ctx.fillRect(hoop.x, hoop.y, hoop.width, hoop.height);

    // Piłka
    ctx.font = '34px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('🏀', ball.x, ball.y + 12);
}

function gameLoop() {
    update();
    draw();
    requestAnimationFrame(gameLoop);
}

gameLoop();