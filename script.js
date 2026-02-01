const noBtn = document.getElementById('no-btn');
const pleadMsg = document.getElementById('plead-message');
const messages = [
    "Really? 🥺",
    "Please? 💗",
    "Don't break my heart! 💔",
    "I'll buy you chocolates!! 🍫",
    "Are you sure? 😢",
    "Just click YES! 😠",
    "Pretty please? 🍒",
    "Last chance! ⚠️"
];
function startExperience() {
    document.getElementById('entry-screen').style.display = 'none';
    const questionContainer = document.getElementById('question-container');
    
    questionContainer.classList.remove('hidden');
    questionContainer.classList.add('flex');
    questionContainer.classList.add('fade-in');
}
function moveButton() {
    const maxX = Math.max(0, 1280 - noBtn.offsetWidth - 40);
    const maxY = Math.max(0, 720 - noBtn.offsetHeight - 40);
    const randomX = Math.max(20, Math.random() * maxX);
    const randomY = Math.max(20, Math.random() * maxY);
    noBtn.style.position = 'fixed';
    noBtn.style.left = randomX + 'px';
    noBtn.style.top = randomY + 'px';
    const randomMsg = messages[Math.floor(Math.random() * messages.length)];
    pleadMsg.textContent = randomMsg;
    pleadMsg.style.opacity = '1';
}
// Add event listeners for the "No" button
noBtn.addEventListener('mouseover', moveButton);
noBtn.addEventListener('touchstart', (e) => {
    e.preventDefault();
    moveButton();
});
noBtn.addEventListener('click', moveButton);
function acceptLove() {
    const questionContainer = document.getElementById('question-container');
    questionContainer.classList.add('hidden');
    questionContainer.classList.remove('flex');
    const successPage = document.getElementById('success-container');
    successPage.classList.remove('hidden');
    successPage.classList.add('flex');
    fireConfetti();
}
function fireConfetti() {
    const count = 200;
    const defaults = {
        origin: { y: 0.7 }
    };
    function fire(particleRatio, opts) {
        confetti(Object.assign({}, defaults, opts, {
            particleCount: Math.floor(count * particleRatio)
        }));
    }
    fire(0.25, { spread: 26, startVelocity: 55 });
    fire(0.2, { spread: 60 });
    fire(0.35, { spread: 100, decay: 0.91, scalar: 0.8 });
    fire(0.1, { spread: 120, startVelocity: 25, decay: 0.92, scalar: 1.2 });
    fire(0.1, { spread: 120, startVelocity: 45 });

    let end = Date.now() + 3000;
    let colors = ['#89023E', '#EA638C', '#FFD9DA'];
    (function frame() {
        confetti({
            particleCount: 3,
            angle: 60,
            spread: 55,
            origin: { x: 0 },
            colors: colors
        });
        confetti({
            particleCount: 3,
            angle: 120,
            spread: 55,
            origin: { x: 1 },
            colors: colors
        });
        if (Date.now() < end) {
            requestAnimationFrame(frame);
        }
    }());
}