(() => {
  const root = document.documentElement;
  const progress = document.querySelector('.reading-progress');
  const updateProgress = () => {
    if (!progress) return;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = (max > 0 ? Math.min(100, window.scrollY / max * 100) : 0) + '%';
  };
  window.addEventListener('scroll', updateProgress, { passive: true });
  updateProgress();

  const revealNodes = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealNodes.forEach(node => observer.observe(node));
  } else revealNodes.forEach(node => node.classList.add('is-visible'));

  document.querySelectorAll('.glass-nav,.portrait-glass,.button,.icon-button').forEach(surface => {
    surface.addEventListener('pointermove', event => {
      if (event.pointerType !== 'mouse') return;
      const rect = surface.getBoundingClientRect();
      surface.style.setProperty('--shine-x', (event.clientX - rect.left) + 'px');
      surface.style.setProperty('--shine-y', (event.clientY - rect.top) + 'px');
    });
  });

  document.querySelectorAll('.research-card').forEach(card => {
    card.addEventListener('pointermove', event => {
      if (event.pointerType !== 'mouse') return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--px', (event.clientX - rect.left) + 'px');
      card.style.setProperty('--py', (event.clientY - rect.top) + 'px');
    });
  });

  const canvas = document.getElementById('ambient-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let width = 0, height = 0, dpr = 1, frame = 0, last = 0, time = 0;
  const ripples = [];
  const resize = () => {
    dpr = Math.min(window.devicePixelRatio || 1, 1.6);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    draw();
  };
  // Cache the resolved RGB instead of measuring CSS on every animation frame.
  let base;
  const updateColor = () => {
    const accent = getComputedStyle(root).getPropertyValue('--accent').trim();
    const rgb = /^#([0-9a-f]{6})$/i.test(accent) ? accent.slice(1).match(/../g).map(x => parseInt(x,16)) : [49,94,124];
    base = rgb.join(',');
  };
  updateColor();
  window.addEventListener('ly-appearance', () => { updateColor(); draw(); });
  const draw = () => {
    ctx.clearRect(0, 0, width, height);
    const dark = root.dataset.theme === 'dark';

    for (let band = 0; band < 4; band++) {
      ctx.beginPath();
      const y0 = height * (0.17 + band * 0.19);
      for (let x = -20; x <= width + 20; x += 12) {
        const y = y0 + Math.sin(x * 0.0027 + time * 0.00022 + band * 1.2) * (15 + band * 4)
          + Math.sin(x * 0.0011 - time * 0.00014 + band) * 11;
        if (x === -20) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = 'rgba(' + base + ',' + (dark ? 0.055 : 0.075) + ')';
      ctx.lineWidth = band === 0 ? 1.5 : 1;
      ctx.stroke();
    }
    for (let i = 0; i < 18; i++) {
      const x = (i * 173 + time * (0.008 + (i % 3) * 0.003)) % (width + 40) - 20;
      const y = height * (0.1 + ((i * 37) % 79) / 100) + Math.sin(time * 0.0006 + i) * 10;
      const radius = 1 + (i % 3) * 0.7;
      ctx.beginPath(); ctx.arc(x, y, radius, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(' + base + ',' + (dark ? 0.19 : 0.22) + ')'; ctx.fill();
    }
    for (let i = ripples.length - 1; i >= 0; i--) {
      const r = ripples[i]; r.radius += 1.2; r.alpha *= 0.972;
      ctx.beginPath(); ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(' + base + ',' + r.alpha + ')'; ctx.lineWidth = 1; ctx.stroke();
      if (r.alpha < 0.025 || r.radius > 150) ripples.splice(i, 1);
    }
  };
  const animate = now => {
    if (document.hidden) { frame = requestAnimationFrame(animate); return; }
    if (now - last > 40) { time += now - (last || now); last = now; draw(); }
    frame = requestAnimationFrame(animate);
  };
  canvas.addEventListener('pointerdown', event => {
    if (reduced.matches || event.button !== 0 || event.target.closest('a,button')) return;
    if (ripples.length > 5) ripples.shift();
    ripples.push({ x: event.clientX, y: event.clientY, radius: 2, alpha: 0.22 });
  }, { passive: true });
  window.addEventListener('resize', resize, { passive: true });
  document.addEventListener('visibilitychange', () => { if (!document.hidden && !reduced.matches) { last = 0; } });
  reduced.addEventListener && reduced.addEventListener('change', () => { cancelAnimationFrame(frame); if (reduced.matches) draw(); else frame = requestAnimationFrame(animate); });
  resize();
  if (!reduced.matches) frame = requestAnimationFrame(animate);
})();