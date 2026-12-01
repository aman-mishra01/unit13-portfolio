/* about.js — stars + digital-rain */
(() => {
  /* --- pixel stars --- */
  const cvs = document.getElementById('stars'), ctx = cvs.getContext('2d');
  let W, H, DPR;
  function size() {
    DPR = window.devicePixelRatio || 1; W = innerWidth; H = innerHeight;
    cvs.width = W * DPR; cvs.height = H * DPR; ctx.scale(DPR, DPR);
  }
  addEventListener('resize', size); size();
  const stars = [...Array(120)].map(() => ({
    x: Math.random() * W,
    y: Math.random() * H, s: Math.random() * 2 + 1, a: Math.random() * 0.6 + 0.3
  }));
  function starLoop() {
    ctx.clearRect(0, 0, W, H);
    for (const st of stars) {
      ctx.fillStyle = `rgba(0,255,255,${st.a})`;
      ctx.fillRect(st.x, st.y, st.s, st.s);
    }
    requestAnimationFrame(starLoop);
  } starLoop();

  /* --- digital rain particles (tiny cyan dots dropping) --- */
  const dropCanvas = document.getElementById('rain');
  const rctx = dropCanvas.getContext('2d');
  let dW, dH;
  function rsize() {
    dW = innerWidth; dH = innerHeight;
    dropCanvas.width = dW; dropCanvas.height = dH;
  }
  addEventListener('resize', rsize); rsize();
  const drops = [...Array(150)].map(() => [
    Math.random() * dW, Math.random() * dH, Math.random() * 1 + 0.3]);
  function rainLoop() {
    rctx.clearRect(0, 0, dW, dH);
    for (const d of drops) {
      rctx.fillStyle = 'rgba(0,255,255,.4)';
      rctx.fillRect(d[0], d[1], 1, d[2] * 8);
      d[1] = (d[1] + d[2] * 6) % dH;
    }
    requestAnimationFrame(rainLoop);
  } rainLoop();
})();

// about-audio.js
(() => {
  const audio = document.getElementById('bgSong');
  let armOnce = true;                 // fire only the first time

  function unlock() {
    if (!armOnce) return;
    armOnce = false;

    audio.volume = 0.35;                  // subtle
    audio.play().catch(() => { });         // ignore auto-play errors

    // loop seamlessly
    audio.addEventListener('ended', () => (audio.currentTime = 0));

    removeEventListener('pointerdown', unlock);
    removeEventListener('keydown', unlock);
  }

  // first click / tap OR key-press starts playback
  addEventListener('pointerdown', unlock, { once: true });
  addEventListener('keydown', unlock, { once: true });
})();

