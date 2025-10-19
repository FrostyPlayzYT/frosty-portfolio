// animated background (floating particles + subtle flow)
// and animated role text + copyDiscord + toast

// ---------- animated hero text ----------
const phrases = [
  "Discord Bot Developer",
  "Learning Web Development",
  "Minecraft Plugin Developer"
];
let ai = 0, ci = 0, showing = true;
const txtEl = () => document.getElementById('animated-text');

function typeLoop() {
  const el = txtEl();
  if (!el) return;
  const p = phrases[ai];
  if (showing) {
    ci++;
    el.textContent = p.slice(0, ci) + (ci % 2 ? "|" : "");
    if (ci === p.length) {
      showing = false;
      setTimeout(typeLoop, 900);
      return;
    }
    setTimeout(typeLoop, 60);
  } else {
    ci--;
    el.textContent = p.slice(0, ci) + (ci % 2 ? "|" : "");
    if (ci === 0) {
      showing = true;
      ai = (ai + 1) % phrases.length;
      setTimeout(typeLoop, 120);
      return;
    }
    setTimeout(typeLoop, 30);
  }
}
window.addEventListener('load', () => {
  setTimeout(typeLoop, 400);
  initBackground();
});

// ---------- copy Discord + toast ----------
function copyDiscord(username) {
  if (!navigator.clipboard) {
    const ta = document.createElement('textarea');
    ta.value = username;
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); } catch {}
    ta.remove();
    showToast('Copied: ' + username);
    return;
  }
  navigator.clipboard.writeText(username).then(
    () => showToast('Copied: ' + username),
    () => showToast('Could not copy')
  );
}

function showToast(msg) {
  const t = document.createElement('div');
  t.textContent = msg;
  Object.assign(t.style, {
    position: 'fixed', left: '50%', bottom: '28px', transform: 'translateX(-50%)',
    background: 'rgba(12,8,30,0.9)', color: 'white', padding: '10px 14px',
    borderRadius: '10px', boxShadow: '0 8px 30px rgba(139,92,246,0.15)', zIndex: 9999
  });
  document.body.appendChild(t);
  setTimeout(()=> t.style.opacity = '0', 1600);
  setTimeout(()=> t.remove(), 2200);
}

// ---------- background: canvas particles ----------
function initBackground() {
  const canvas = document.getElementById('bg');
  const ctx = canvas.getContext('2d');
  let W = canvas.width = innerWidth;
  let H = canvas.height = innerHeight;
  const particles = [];
  const PARTICLE_COUNT = Math.max(18, Math.floor(W * H / 90000));
  for (let i=0;i<PARTICLE_COUNT;i++){
    particles.push({
      x: Math.random()*W,
      y: Math.random()*H,
      r: 8 + Math.random()*14,
      vx: (Math.random()-0.5)*0.3,
      vy: (Math.random()-0.5)*0.3,
      phase: Math.random()*Math.PI*2
    });
  }
  function resize(){ W = canvas.width = innerWidth; H = canvas.height = innerHeight; }
  addEventListener('resize', resize);

  function draw(){
    ctx.clearRect(0,0,W,H);
    // subtle gradient overlay
    const g = ctx.createLinearGradient(0,0,W,H);
    g.addColorStop(0, 'rgba(107,33,168,0.04)');
    g.addColorStop(1, 'rgba(17,24,39,0.04)');
    ctx.fillStyle = g;
    ctx.fillRect(0,0,W,H);

    for (let p of particles){
      p.x += p.vx + Math.cos(p.phase)*0.2;
      p.y += p.vy + Math.sin(p.phase)*0.2;
      p.phase += 0.002;
      if (p.x < -50) p.x = W+50;
      if (p.x > W+50) p.x = -50;
      if (p.y < -50) p.y = H+50;
      if (p.y > H+50) p.y = -50;
      // draw glow
      const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r*3);
      grad.addColorStop(0, 'rgba(139,92,246,0.20)');
      grad.addColorStop(0.4, 'rgba(124,58,237,0.12)');
      grad.addColorStop(1, 'rgba(124,58,237,0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r*2.6, 0, Math.PI*2);
      ctx.fill();
    }
    requestAnimationFrame(draw);
  }
  draw();
}
