// --- Находим все экраны ---
const screen1 = document.getElementById('screen1');
const screen2 = document.getElementById('screen2');
const screen3 = document.getElementById('screen3');
const screen_challenge_clicker = document.getElementById('screen_challenge_clicker');
const imageBox = document.querySelector('.image-box');

// --- Находим все кнопки и элементы ---
const nextBtn = document.getElementById('nextBtn');
const openBtn = document.getElementById('openBtn');
const noBtn = document.getElementById('noBtn');
const startOverBtn = document.getElementById('startOverBtn');

// Элементы кликера
const clickerBtn = document.getElementById('clickerBtn');
const clickCountSpan = document.getElementById('clickCount');
const clickTimerSpan = document.getElementById('clickTimer');
const clickerResult = document.getElementById('clickerResult');

// --- ГЛОБАЛЬНЫЕ ПЕРЕМЕННЫЕ ---
let clickerInterval;

// --- ФУНКЦИИ УПРАВЛЕНИЯ ---

function changeBackground(screenId) {
    let imageUrl = '';
    if (screenId === 'screen1' || screenId === 'screen2') {
        imageUrl = "url('success.gif')"; 
    } else if (screenId === 'screen3') {
        imageUrl = "url('success.gif')"; 
    } else if (screenId === 'screen_challenge_clicker') {
        imageUrl = "url('screamer.gif')";
    }
    document.body.style.backgroundImage = imageUrl;
}

function showScreen(screenToShow) {
    // Сначала прячем все экраны и убираем класс сдвига
    document.querySelectorAll('.screen').forEach(s => {
        s.classList.remove('active');
        s.classList.remove('content-shifted-down');
    });

    // Показываем нужный экран
    screenToShow.classList.add('active');
    changeBackground(screenToShow.id);

    // ИЗМЕНЕНО: Полностью новая логика для картинок и сдвига
    if (screenToShow.id === 'screen3') {
        // Если это финальный экран - показываем картинки и сдвигаем контент
        imageBox.style.display = 'flex';
        screenToShow.classList.add('content-shifted-down');
    } else {
        // На всех остальных экранах - скрываем картинки
        imageBox.style.display = 'none';
    }

    if (screenToShow.id === 'screen_challenge_clicker') {
        clearInterval(clickerInterval);
        startClickerChallenge();
    }
}

// --- ЛОГИКА ИСПЫТАНИЯ "КЛИКЕР" ---

function startClickerChallenge() {
    let clicks = 0;
    let timeLeft = 10;
    clickCountSpan.textContent = clicks;
    clickTimerSpan.textContent = timeLeft;
    clickerResult.textContent = "";
    
    const newClickerBtn = clickerBtn.cloneNode(true);
    clickerBtn.parentNode.replaceChild(newClickerBtn, clickerBtn);
    newClickerBtn.disabled = false;

    const clickHandler = () => {
        clicks++;
        clickCountSpan.textContent = clicks;
    };
    newClickerBtn.addEventListener('click', clickHandler);

    clickerInterval = setInterval(() => {
        timeLeft--;
        clickTimerSpan.textContent = timeLeft;
        if (timeLeft <= 0) {
            clearInterval(clickerInterval);
            newClickerBtn.disabled = true;

            if (clicks >= 50) {
                clickerResult.textContent = "Получилось! Ты можешь попробовать снова.";
                setTimeout(() => showScreen(screen2), 2000);
            } else {
                clickerResult.textContent = `Неудача! (${clicks} из 50). Попробуй еще раз.`;
                setTimeout(() => startClickerChallenge(), 2000);
            }
        }
    }, 1000);
}


// --- НАЗНАЧЕНИЕ ДЕЙСТВИЙ КНОПКАМ ---
nextBtn.addEventListener('click', () => showScreen(screen2));
openBtn.addEventListener('click', () => showScreen(screen3));
noBtn.addEventListener('click', () => showScreen(screen_challenge_clicker));
startOverBtn.addEventListener('click', () => showScreen(screen1));

// --- НАЧАЛЬНАЯ ЗАГРУЗКА ---
changeBackground('screen1');