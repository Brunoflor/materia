const hero = document.getElementById("hero");
const pen = document.getElementById("pen");
const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let going = false;

// Sound of a fishing line being reeled in: reel ratchet clicks + line whoosh
function reelSound() {
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return;
  const ctx = new AC();
  const t0 = ctx.currentTime + 0.02;
  const noise = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
  const data = noise.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  const master = ctx.createGain();
  master.gain.value = 0.9;
  master.connect(ctx.destination);

  // ratchet: short clicks, slow at first then faster as the line is pulled
  const click = ctx.createBiquadFilter();
  click.type = "bandpass"; click.frequency.value = 3200; click.Q.value = 6;
  click.connect(master);
  let t = t0 + 0.12, gap = 0.05;
  while (t < t0 + 0.95) {
    const src = ctx.createBufferSource();
    src.buffer = noise;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.9, t + 0.002);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.018);
    src.connect(g).connect(click);
    src.start(t, Math.random() * 0.5, 0.03);
    t += gap;
    gap = Math.max(0.016, gap * 0.9);
  }

  // line whoosh: filtered noise sweeping up while the pen flies away
  const whoosh = ctx.createBufferSource();
  whoosh.buffer = noise; whoosh.loop = true;
  const bp = ctx.createBiquadFilter();
  bp.type = "bandpass"; bp.Q.value = 1.4;
  bp.frequency.setValueAtTime(500, t0 + 0.15);
  bp.frequency.exponentialRampToValueAtTime(2600, t0 + 0.95);
  const wg = ctx.createGain();
  wg.gain.setValueAtTime(0.0001, t0 + 0.15);
  wg.gain.exponentialRampToValueAtTime(0.35, t0 + 0.75);
  wg.gain.exponentialRampToValueAtTime(0.0001, t0 + 1.1);
  whoosh.connect(bp).connect(wg).connect(master);
  whoosh.start(t0 + 0.15);
  whoosh.stop(t0 + 1.15);

  // thin "zing" of the taut line
  const zing = ctx.createOscillator();
  zing.type = "triangle";
  zing.frequency.setValueAtTime(900, t0 + 0.2);
  zing.frequency.exponentialRampToValueAtTime(2400, t0 + 0.9);
  const zg = ctx.createGain();
  zg.gain.setValueAtTime(0.0001, t0 + 0.2);
  zg.gain.exponentialRampToValueAtTime(0.05, t0 + 0.6);
  zg.gain.exponentialRampToValueAtTime(0.0001, t0 + 1.0);
  zing.connect(zg).connect(master);
  zing.start(t0 + 0.2);
  zing.stop(t0 + 1.05);
}

// Only the quotes have the white screen with the client's name, and the voice
// that reads it (data-voice on the hero). The home goes straight to the lamp.
const intro = document.getElementById("intro");
const voice = hero.dataset.voice ? new Audio(hero.dataset.voice) : null;
if (voice) voice.preload = "auto";

hero.addEventListener("click", (e) => {
  if (going || e.metaKey || e.ctrlKey || e.shiftKey) return;
  e.preventDefault();
  going = true;
  // the recording starts with a short silence, so the name is spoken
  // just as the white screen appears
  if (voice) try { voice.currentTime = 0; voice.play().catch(() => {}); } catch (_) {}
  try { reelSound(); } catch (_) {}
  document.body.classList.add("pulling");
  if (!still) {
    pen.animate(
      [
        { transform: "translateY(0)", offset: 0, easing: "cubic-bezier(0.33, 1, 0.68, 1)" },
        { transform: "translateY(4%)", offset: 0.2, easing: "cubic-bezier(0.55, 0, 0.8, 0.2)" },
        { transform: "translateY(-120vh)", offset: 1 }
      ],
      { duration: 1000, fill: "forwards" }
    );
  }
  if (intro) setTimeout(() => { intro.hidden = false; }, still ? 300 : 900);
  setTimeout(() => {
    if (intro) try { sessionStorage.setItem("materia-intro", "1"); } catch (_) {}
    window.location.href = hero.href;
  }, intro ? 5300 : still ? 300 : 1000);
});
// coming back with the browser's back button: put the pen back
window.addEventListener("pageshow", (e) => {
  if (e.persisted) {
    going = false;
    if (intro) intro.hidden = true;
    document.body.classList.remove("pulling");
    pen.getAnimations().forEach((a) => a.cancel());
    if (voice) voice.pause();
  }
});
