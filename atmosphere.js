const canvas = document.querySelector('canvas');
const context = canvas.getContext('2d');
const { width, height } = canvas;
const frame = context.createImageData(width, height);
const pixels = frame.data;
const { sin, cos, exp } = Math;

// Each ray brightens near the lower edge and fades into violet at altitude.
function curtain(t, layer) {
  for (let x = 0; x < width; x++) {
    const u = x / width;
    const phase = 12 * u + 0.32 * t + layer * 3;
    const fold = sin(phase) + 0.34 * sin(phase * 2.2 + t * 0.19);
    const base = 75 + layer * 28 + 26 * sin(u * 7 - t * 0.18 + layer) + 12 * fold;
    const ray = x + 6 * sin(phase + 0.3 * t) + t * 2;
    const texture = 0.75 + 0.13 * cos(ray * 0.69) + 0.1 * sin(ray * 1.87) + 0.08 * cos(ray * 2.43);
    const strength = texture * (0.74 + 0.24 * sin(phase * 1.4 + t * 0.3)) * (layer ? 0.7 : 1);
    const length = 35 + 18 * sin(phase * 0.7) + 10 * texture;
    const hue = 0.5 + 0.5 * cos(phase * 0.6 + t * 0.12);
    for (let y = 0; y < Math.min(128, base + 16); y++) {
      const altitude = base - y;
      const fade = Math.min(1, (128 - y) / 24) * Math.min(1, y / 16);
      const light = strength * fade * exp(-Math.abs(altitude) / (altitude < 0 ? 3 : length));
      const green = light * exp(-Math.max(0, altitude) / 25);
      const violet = Math.max(0, light - green);
      const i = 4 * (y * width + x);
      pixels[i + 3] = 255;
      pixels[i] += 52 * green + 117 * violet;
      pixels[i + 1] += 240 * green + 64 * violet;
      pixels[i + 2] += (134 + 99 * hue) * green + 206 * violet;
    }
    // Broken reflections on the open water between the trees and the fire.
    if (x > 177 && x < 322) {
      for (let y = 188; y < 207; y++) {
        const ripple = sin(y * 73 + x * 0.16 + t) + sin(y * 11 - t * 1.2);
        const glow = Math.max(0, ripple) * strength * (207 - y) * Math.min(1, (x - 177) / 26, (322 - x) / 32);
        const i = 4 * (y * width + x);
        pixels[i + 3] = 255;
        pixels[i + 1] += glow * 3;
        pixels[i + 2] += glow * 2;
      }
    }
  }
}

// Clouds, birds and reflections share the landscape's 480 × 260 pixel grid.
function daylight(t) {
  context.clearRect(0, 0, width, height);
  context.fillStyle = '#eafaff36';
  for (let i = 0; i < 4; i++) {
    const x = Math.floor((i * 134 + t * (1.4 + i / 4)) % 536) - 54;
    const y = [72, 49, 89, 57][i];
    context.fillRect(x, y, 54, 1);
    context.fillRect(x + 8, y - 2, 33, 2);
    context.fillRect(x + 16, y - 4, 17, 2);
    context.fillRect(x + 30, y + 3, 28, 1);
  }

  context.fillStyle = '#182940';
  for (let i = 0; i < 5; i++) {
    const x = Math.floor(470 - (t * 9 + 65) % 330 + i * 10);
    const y = Math.round(66 + 10 * sin(t * 0.23) + [0, -4, 6, -8, 11][i]);
    const wing = Math.round(2 * sin(t * 5 + i * 2));
    for (let dx = -3; dx <= 3; dx++) {
      context.fillRect(x + dx, y + Math.round(wing * Math.abs(dx) / 3), 1, 1);
    }
  }

  context.fillStyle = '#c1f5fc';
  for (let i = 0; i < 32; i++) {
    context.globalAlpha = 0.7 * Math.max(0, sin(i * 13 + t * 2.5));
    context.fillRect(293 + (i * 17) % 48, 189 + (i * 7) % 14, 1 + i % 5, 1);
  }
  context.globalAlpha = 1;
}

function draw(seconds) {
  const scene = document.documentElement.dataset.scene || 'night';
  if (scene !== 'night') {
    daylight(seconds);
    return;
  }
  pixels.fill(0);
  curtain(seconds, 0);
  curtain(seconds, 1);

  context.putImageData(frame, 0, 0);
}

const toggle = document.querySelector('#motion');
const motion = matchMedia('(prefers-reduced-motion: reduce)');
let playing = !motion.matches;
let elapsed = 0;
let animationTimer;
let inView = true;

function update() {
  clearInterval(animationTimer);
  document.documentElement.toggleAttribute('data-paused', !playing);
  const action = playing ? 'Pause' : 'Play';
  if (toggle.querySelector('svg')) {
    toggle.title = action + ' animation';
    toggle.setAttribute('aria-label', toggle.title);
  } else {
    toggle.textContent = action + ' lights';
  }
  if (playing && inView && !document.hidden) {
    let last = performance.now();
    animationTimer = setInterval(() => {
      const now = performance.now();
      elapsed += (now - last) / 1000;
      last = now;
      draw(elapsed);
    }, 1000 / 20);
  }
}

toggle.addEventListener('click', () => {
  playing = !playing;
  update();
});
motion.addEventListener('change', () => {
  playing = !motion.matches;
  update();
});
if ('IntersectionObserver' in window) {
  new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    update();
  }).observe(canvas);
}
document.addEventListener('visibilitychange', update);
document.addEventListener('scenechange', () => draw(elapsed));
draw(0);
update();
toggle.hidden = false;
