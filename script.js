const targetDate = new Date("2027-01-01T00:00:00+07:00");

const fields = {
  days: document.getElementById("days"),
  hours: document.getElementById("hours"),
  minutes: document.getElementById("minutes"),
  seconds: document.getElementById("seconds"),
};

function pad(value, length = 2) {
  return String(value).padStart(length, "0");
}

function updateCountdown() {
  const remaining = Math.max(0, targetDate.getTime() - Date.now());

  const totalSeconds = Math.floor(remaining / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  fields.days.textContent = pad(days, 3);
  fields.hours.textContent = pad(hours);
  fields.minutes.textContent = pad(minutes);
  fields.seconds.textContent = pad(seconds);

  if (remaining === 0) {
    showMidnight();
  }
}

updateCountdown();
setInterval(updateCountdown, 1000);

const midnight = document.getElementById("midnight");
const previewButton = document.getElementById("preview-midnight");
const closeButton = document.getElementById("close-midnight");
const saveButton = document.getElementById("save-message");
const messageInput = document.getElementById("new-year-message");
let midnightShown = false;

const savedWish = localStorage.getItem("new-year-wish-2027");
if (savedWish !== null) {
  messageInput.value = savedWish;
}

function showMidnight() {
  if (midnightShown) return;
  midnightShown = true;
  midnight.classList.add("active");
  midnight.setAttribute("aria-hidden", "false");
  document.querySelector(".card").style.filter = "blur(5px)";
  startFireworks();
}

function hideMidnight() {
  midnight.classList.remove("active");
  midnight.setAttribute("aria-hidden", "true");
  document.querySelector(".card").style.filter = "";
  stopFireworks();
  if (Date.now() < targetDate.getTime()) {
    midnightShown = false;
  }
}

previewButton.addEventListener("click", showMidnight);
closeButton.addEventListener("click", hideMidnight);
saveButton.addEventListener("click", () => {
  localStorage.setItem("new-year-wish-2027", messageInput.value);
  saveButton.textContent = "Wish saved";
  setTimeout(() => {
    saveButton.textContent = "Save my wish";
  }, 1800);
});

const canvas = document.getElementById("fireworks");
const context = canvas.getContext("2d");
let particles = [];
let fireworksTimer = null;
let animationFrame = null;

function resizeCanvas() {
  const scale = window.devicePixelRatio || 1;
  canvas.width = window.innerWidth * scale;
  canvas.height = window.innerHeight * scale;
  context.setTransform(scale, 0, 0, scale, 0, 0);
}

function createBurst() {
  const x = 80 + Math.random() * (window.innerWidth - 160);
  const y = 60 + Math.random() * Math.min(window.innerHeight * 0.48, 380);
  const hue = 38 + Math.random() * 300;
  const count = 45 + Math.floor(Math.random() * 35);

  for (let i = 0; i < count; i++) {
    const angle = (Math.PI * 2 * i) / count;
    const speed = 1.8 + Math.random() * 4.2;
    particles.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      life: 70 + Math.random() * 30,
      hue,
      size: 1.5 + Math.random() * 2,
    });
  }
}

function animateFireworks() {
  context.fillStyle = "rgba(8, 11, 22, 0.16)";
  context.fillRect(0, 0, window.innerWidth, window.innerHeight);

  particles = particles.filter((particle) => particle.life > 0);
  particles.forEach((particle) => {
    particle.x += particle.vx;
    particle.y += particle.vy;
    particle.vy += 0.035;
    particle.vx *= 0.992;
    particle.life -= 1;

    context.beginPath();
    context.fillStyle = `hsla(${particle.hue}, 90%, 68%, ${Math.min(1, particle.life / 35)})`;
    context.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
    context.fill();
  });

  animationFrame = requestAnimationFrame(animateFireworks);
}

function startFireworks() {
  resizeCanvas();
  particles = [];
  context.clearRect(0, 0, canvas.width, canvas.height);
  createBurst();
  createBurst();
  animateFireworks();
  fireworksTimer = setInterval(createBurst, 650);
}

function stopFireworks() {
  clearInterval(fireworksTimer);
  cancelAnimationFrame(animationFrame);
  fireworksTimer = null;
  particles = [];
  context.clearRect(0, 0, canvas.width, canvas.height);
}

window.addEventListener("resize", () => {
  if (midnight.classList.contains("active")) resizeCanvas();
});
