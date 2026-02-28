// --- 1. EFEK KETIK (TYPING EFFECT) ---
const nama = "Fazril Saputra";
let index = 0;

function ketikNama() {
    if (index < nama.length) {
        document.getElementById("typing-text").innerHTML += nama.charAt(index);
        index++;
        setTimeout(ketikNama, 150); // Kecepatan ketik
    }
}

// --- 2. DARK/LIGHT MODE TOGGLE ---
const tombolTema = document.getElementById('theme-toggle');

tombolTema.addEventListener('click', () => {
    document.body.classList.toggle('light-theme');
    
    if (document.body.classList.contains('light-theme')) {
        tombolTema.innerText = "Ganti Tema ☀️";
    } else {
        tombolTema.innerText = "Ganti Tema 🌙";
    }
});

// --- 3. EFEK MUNCUL SAAT SCROLL (FADE IN) ---
function handleScroll() {
    const elemenFade = document.querySelectorAll('.fade-in');
    
    elemenFade.forEach(el => {
        const posisiElemen = el.getBoundingClientRect().top;
        const layarTinggi = window.innerHeight / 1.2;
        
        if (posisiElemen < layarTinggi) {
            el.classList.add('visible');
        }
    });
}

// Jalankan fungsi saat web pertama kali dibuka
window.addEventListener('load', () => {
    ketikNama();
    handleScroll();
});

// Jalankan fungsi saat scroll
window.addEventListener('scroll', handleScroll);

// --- LOGIKA GAME TANGKAP KOTAK DENGAN HIGH SCORE ---
const target = document.getElementById('target');
const scoreEl = document.getElementById('score');
const timerEl = document.getElementById('timer');
const highScoreEl = document.getElementById('high-score');
const startBtn = document.getElementById('start-game');
const container = document.getElementById('game-container');

let score = 0;
let timeLeft = 15;
let gameActive = false;
let gameInterval;

// Load High Score dari LocalStorage
let highScore = localStorage.getItem('fazrilHighScore') || 0;
highScoreEl.innerText = highScore;

function moveTarget() {
    const maxX = container.clientWidth - 50;
    const maxY = container.clientHeight - 50;
    
    const randomX = Math.floor(Math.random() * maxX);
    const randomY = Math.floor(Math.random() * maxY);
    
    target.style.left = randomX + 'px';
    target.style.top = randomY + 'px';
}

startBtn.addEventListener('click', () => {
    // Reset Data
    score = 0;
    timeLeft = 15;
    scoreEl.innerText = score;
    timerEl.innerText = timeLeft;
    gameActive = true;
    
    startBtn.style.display = 'none';
    target.style.display = 'block';
    moveTarget();

    // Jalankan Timer
    gameInterval = setInterval(() => {
        timeLeft--;
        timerEl.innerText = timeLeft;

        if (timeLeft <= 0) {
            clearInterval(gameInterval);
            endGame();
        }
    }, 1000);
});

function endGame() {
    gameActive = false;
    target.style.display = 'none';
    startBtn.style.display = 'block';
    
    // Cek Rekor Baru
    if (score > highScore) {
        highScore = score;
        localStorage.setItem('fazrilHighScore', highScore);
        highScoreEl.innerText = highScore;
        alert("🎉 REKOR BARU! Skor kamu: " + score);
    } else {
        alert("Waktu Habis! Skor akhir: " + score);
    }
    
    startBtn.innerText = "Main Lagi";
}

target.addEventListener('mousedown', () => {
    if (gameActive) {
        score++;
        scoreEl.innerText = score;
        moveTarget();
    }
});

// --- LOGIKA CUSTOM CURSOR ---
const cursor = document.querySelector('.cursor-glow');

document.addEventListener('mousemove', (e) => {
    // Update posisi kursor berdasarkan mouse
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
});

// Efek membesar saat klik atau arahkan ke tombol/link
document.querySelectorAll('a, button, #target').forEach(link => {
    link.addEventListener('mouseenter', () => {
        cursor.style.transform = 'scale(2.5)';
        cursor.style.background = '#f0abfc'; // Berubah warna jadi pink
        cursor.style.boxShadow = '0 0 20px #f0abfc';
    });
    
    link.addEventListener('mouseleave', () => {
        cursor.style.transform = 'scale(1)';
        cursor.style.background = '#38bdf8'; // Balik ke biru
        cursor.style.boxShadow = '0 0 15px #38bdf8';
    });
});

// --- LOGIKA SCROLL PROGRESS & BACK TO TOP ---
window.onscroll = function() {
    let winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    let height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    let scrolled = (winScroll / height) * 100;
    
    // Update Progress Bar
    document.getElementById("scrollProgress").style.width = scrolled + "%";

    // Munculkan tombol Back to Top jika scroll lebih dari 300px
    const topBtn = document.getElementById("backToTop");
    if (winScroll > 300) {
        topBtn.style.display = "block";
    } else {
        topBtn.style.display = "none";
    }
};

// Fungsi saat tombol diklik
document.getElementById("backToTop").onclick = function() {
    window.scrollTo({
        top: 0,
        behavior: "smooth" // Scrollnya jadi halus
    });
};