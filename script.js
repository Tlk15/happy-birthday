const cover = document.getElementById('cover');
const card = document.getElementById('card');
const openBtn = document.getElementById('openBtn');
const confettiBtn = document.getElementById('confettiBtn');
const music = document.getElementById('music');

const canvas = document.getElementById('confetti');
const ctx = canvas.getContext('2d');
let particles = [];

function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resize();
window.addEventListener('resize', resize);

function launchConfetti(count = 100) {
  const colors = ['#ff4e7a', '#ffd166', '#06d6a0', '#118ab2', '#ffffff'];
  for (let i = 0; i < count; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: -10 - Math.random() * 100,
      size: 6 + Math.random() * 6,
      color: colors[Math.floor(Math.random() * colors.length)],
      speedY: 2 + Math.random() * 4,
      speedX: (Math.random() - 0.5) * 3,
      angle: Math.random() * Math.PI * 2,
    });
  }
}

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles = particles.filter((p) => p.y < canvas.height + 20);
  for (const p of particles) {
    p.y += p.speedY;
    p.x += p.speedX;
    p.angle += 0.05;
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.angle);
    ctx.fillStyle = p.color;
    ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
    ctx.restore();
  }
  requestAnimationFrame(animate);
}
animate();

openBtn.addEventListener('click', () => {
  cover.classList.add('hidden');
  card.classList.remove('hidden');
  launchConfetti(140);
  music.play().catch(() => {
    // Если music.mp3 ещё не добавлен, сайт продолжит работать без ошибки
  });
});

confettiBtn.addEventListener('click', () => launchConfetti(80));
