// 1. Фон (MATRIX RAIN)
const canvas = document.getElementById('matrix-bg');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const chars = '01アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン{}[]()<>/\\|&$#@!%^*+=_-';
const words = ['sudo', 'root', 'access', '0x1F', 'code', 'hack', 'system', 'SELECT', 'DROP', 'NULL', 'admin', 'encrypt', 'curl', 'bash', 'ssh', 'ping', 'trace', 'whoami', 'exit'];

const fontSize = 14;
const columns = canvas.width / fontSize;
const drops = [];
for(let x = 0; x < columns; x++) { drops[x] = 1; }

function drawMatrix() {
    ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.font = fontSize + 'px "Share Tech Mono", monospace';

    for(let i = 0; i < drops.length; i++) {
        const text = Math.random() > 0.9 
            ? words[Math.floor(Math.random() * words.length)] 
            : chars[Math.floor(Math.random() * chars.length)];
        ctx.fillStyle = Math.random() > 0.95 ? '#ffffff' : 'rgba(255, 255, 255, 0.6)';
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);
        if(drops[i] * fontSize > canvas.height && Math.random() > 0.975) { drops[i] = 0; }
        drops[i]++; 
    }
}
setInterval(drawMatrix, 50);

window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

// 2. Кнопка SCAN
const scanBtn = document.getElementById('scan-btn');
const teamPanel = document.getElementById('team-panel');
scanBtn.addEventListener('click', () => {
    teamPanel.classList.add('scanning');
    setTimeout(() => { teamPanel.classList.remove('scanning'); }, 800);
});

// 3. Желе и перетаскивание
const letters = document.querySelectorAll('.drag-letter');
const dragLine = document.getElementById('drag-line');
let activeLetter = null, startX, startY;

letters.forEach(letter => {
    letter.addEventListener('pointerdown', (e) => {
        if (e.button !== 0) return; 
        activeLetter = letter;
        startX = e.clientX;
        startY = e.clientY;
        activeLetter.classList.add('pressed');
        activeLetter.setPointerCapture(e.pointerId);
        
        const rect = letter.getBoundingClientRect();
        dragLine.setAttribute('x1', rect.left + rect.width / 2);
        dragLine.setAttribute('y1', rect.top + rect.height / 2);
        dragLine.setAttribute('x2', e.clientX);
        dragLine.setAttribute('y2', e.clientY);
        dragLine.style.opacity = '1';
    });

    letter.addEventListener('pointermove', (e) => {
        if (activeLetter !== letter) return;
        const dx = e.clientX - startX;
        const dy = e.clientY - startY;
        letter.style.transform = `translate(${dx}px, ${dy}px) scale(1.2, 0.8)`;
        dragLine.setAttribute('x2', e.clientX);
        dragLine.setAttribute('y2', e.clientY);
    });

    const resetLetter = () => {
        if (activeLetter !== letter) return;
        activeLetter.classList.remove('pressed');
        letter.style.transform = ''; 
        dragLine.style.opacity = '0';
        activeLetter = null;
    };

    letter.addEventListener('pointerup', resetLetter);
    letter.addEventListener('pointercancel', resetLetter);
});