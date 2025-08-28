// Fundo estrelado interativo
const canvas = document.createElement("canvas");
canvas.id = "starfield";
document.body.prepend(canvas);

const ctx = canvas.getContext("2d");
let stars = [];
let mouse = { x: null, y: null };

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener("resize", resizeCanvas);

// Criar estrelas
function createStars(count) {
  stars = [];
  for (let i = 0; i < count; i++) {
    stars.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      radius: Math.random() * 2,
      alpha: Math.random(),
      dx: (Math.random() - 0.5) * 0.2,
      dy: (Math.random() - 0.5) * 0.2
    });
  }
}
createStars(250);

// Animação
function animateStars() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  stars.forEach(star => {
    // efeito brilho
    star.alpha += (Math.random() - 0.5) * 0.05;
    if (star.alpha < 0.1) star.alpha = 0.1;
    if (star.alpha > 1) star.alpha = 1;

    ctx.beginPath();
    ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255, 255, 255, ${star.alpha})`;
    ctx.fill();

    // movimento leve
    star.x += star.dx;
    star.y += star.dy;

    if (star.x < 0 || star.x > canvas.width) star.x = Math.random() * canvas.width;
    if (star.y < 0 || star.y > canvas.height) star.y = Math.random() * canvas.height;

    // linhas de luz até o mouse
    if (mouse.x && mouse.y) {
      let dx = star.x - mouse.x;
      let dy = star.y - mouse.y;
      let dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 120) {
        ctx.beginPath();
        ctx.moveTo(star.x, star.y);
        ctx.lineTo(mouse.x, mouse.y);
        ctx.strokeStyle = `rgba(255, 221, 0, ${1 - dist / 120})`;
        ctx.stroke();
      }
    }
  });
  requestAnimationFrame(animateStars);
}
animateStars();

// Mouse interação
window.addEventListener("mousemove", e => {
  mouse.x = e.clientX;
  mouse.y = e.clientY;
});
window.addEventListener("mouseout", () => {
  mouse.x = null;
  mouse.y = null;
});

// Animação suave nos títulos
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("h1, h2").forEach((el, i) => {
    el.style.opacity = 0;
    setTimeout(() => {
      el.style.transition = "opacity 2s";
      el.style.opacity = 1;
    }, i * 500);
  });
});
