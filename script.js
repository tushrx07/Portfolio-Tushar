(function () {
  'use strict';

  var CONFIG = {
    email: 'tushrrxx@gmail.com',
    phoneDisplay: '+91 81123 60944',
    whatsappNumber: '918112360944',
    githubUser: 'tushrx07',
    resumePath: 'assets/Tushar_Singh_Resume.pdf',
    formspreeEndpoint: '' // optional: add your Formspree endpoint URL to submit inline
  };

  var reduced = document.documentElement.classList.contains('reduced-motion');
  var isFinePointer = window.matchMedia('(pointer: fine)').matches;

  function buildWhatsAppUrl(message) {
    var base = 'https://wa.' + 'me/' + CONFIG.whatsappNumber;
    var text = message || 'Hi Tushar, I saw your portfolio and would love to connect.';
    return base + '?text=' + encodeURIComponent(text);
  }

  /* audio sfx */
  var soundEnabled = false;
  var audioCtx = null;
  var soundBtn = document.getElementById('soundToggle');
  var mobileSoundBtn = document.getElementById('mobileSoundToggle');

  function playTone(freq, duration, type, vol) {
    if (!soundEnabled) return;
    try {
      if (!audioCtx) {
        var AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return;
        audioCtx = new AC();
      }
      if (audioCtx.state === 'suspended') audioCtx.resume();
      var osc = audioCtx.createOscillator();
      var gain = audioCtx.createGain();
      osc.type = type || 'sine';
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(freq * 0.72, audioCtx.currentTime + (duration || 0.06));
      gain.gain.setValueAtTime(vol || 0.04, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + (duration || 0.06));
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + (duration || 0.06));
    } catch (e) {}
  }

  function sfxClick() { playTone(520, 0.045, 'triangle', 0.035); }
  function sfxChime() { playTone(660, 0.09, 'sine', 0.04); setTimeout(function () { playTone(880, 0.11, 'sine', 0.03); }, 55); }
  function sfxPulse() { playTone(210, 0.14, 'sine', 0.05); }

  function toggleSoundEffects() {
    soundEnabled = !soundEnabled;
    if (soundBtn) {
      soundBtn.classList.toggle('is-on', soundEnabled);
      soundBtn.setAttribute('aria-pressed', String(soundEnabled));
    }
    if (mobileSoundBtn) {
      mobileSoundBtn.classList.toggle('is-on', soundEnabled);
      mobileSoundBtn.setAttribute('aria-pressed', String(soundEnabled));
      mobileSoundBtn.textContent = soundEnabled ? 'SFX: On' : 'SFX: Off';
    }
    if (soundEnabled) { sfxChime(); showToast('Tactile SFX enabled'); }
    else showToast('Tactile SFX muted');
  }

  if (soundBtn) soundBtn.addEventListener('click', toggleSoundEffects);
  if (mobileSoundBtn) mobileSoundBtn.addEventListener('click', toggleSoundEffects);

  /* toast */
  var toastEl = document.getElementById('toast');
  var toastTimer = null;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('is-open');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('is-open'); }, 2200);
  }

  /* preloader */
  var preloader = document.getElementById('preloader');
  var preloaderCount = document.getElementById('preloaderCount');
  var preloaderFill = document.getElementById('preloaderFill');

  function finishPreloader() {
    if (!preloader) { document.body.classList.add('is-ready'); return; }
    preloader.classList.add('is-done');
    document.body.classList.add('is-ready');
    setTimeout(function () { if (preloader && preloader.parentNode) preloader.remove(); }, 950);
  }

  if (preloader && !reduced) {
    var bootStart = performance.now();
    (function stepBoot(now) {
      var prog = Math.min(100, Math.round(((now - bootStart) / 650) * 100));
      if (preloaderCount) preloaderCount.textContent = String(prog).padStart(3, '0');
      if (preloaderFill) preloaderFill.style.transform = 'scaleX(' + (prog / 100) + ')';
      if (prog < 100) requestAnimationFrame(stepBoot);
      else setTimeout(finishPreloader, 100);
    })(bootStart);
  } else {
    finishPreloader();
  }

  /* 5-theme palette definitions */
  var THEME_ORDER = ['stone', 'carbon', 'midnight', 'forest', 'sand'];
  var THEME_PALETTES = {
    stone: {
      label: 'Stone Paper', bg: '#ECEAE2',
      ink: '#121210', accent: '#E63B1F', muted: '#6C685E',
      dot: 'rgba(18, 18, 16, 0.19)', line: 'rgba(18, 18, 16, 0.055)', wire: 'rgba(18, 18, 16, 0.09)',
      wave: 'rgba(18, 18, 16, 0.075)', waveAccent: 'rgba(230, 59, 31, 0.28)'
    },
    carbon: {
      label: 'Dark Carbon', bg: '#0E0E0D',
      ink: '#F2EFE9', accent: '#FF4D2E', muted: '#8C877D',
      dot: 'rgba(242, 239, 233, 0.22)', line: 'rgba(242, 239, 233, 0.055)', wire: 'rgba(242, 239, 233, 0.09)',
      wave: 'rgba(242, 239, 233, 0.075)', waveAccent: 'rgba(255, 77, 46, 0.34)'
    },
    midnight: {
      label: 'Midnight Slate', bg: '#0B1220',
      ink: '#ECF2FA', accent: '#3B82F6', muted: '#7C92B3',
      dot: 'rgba(236, 242, 250, 0.22)', line: 'rgba(236, 242, 250, 0.06)', wire: 'rgba(236, 242, 250, 0.1)',
      wave: 'rgba(236, 242, 250, 0.08)', waveAccent: 'rgba(59, 130, 246, 0.38)'
    },
    forest: {
      label: 'Forest Pine', bg: '#0D1713',
      ink: '#EBF2EC', accent: '#D99B26', muted: '#7E9A8B',
      dot: 'rgba(235, 242, 236, 0.22)', line: 'rgba(235, 242, 236, 0.06)', wire: 'rgba(235, 242, 236, 0.1)',
      wave: 'rgba(235, 242, 236, 0.08)', waveAccent: 'rgba(217, 155, 38, 0.38)'
    },
    sand: {
      label: 'Warm Sand', bg: '#F2E7DC',
      ink: '#221814', accent: '#C2410C', muted: '#826A5E',
      dot: 'rgba(34, 24, 20, 0.2)', line: 'rgba(34, 24, 20, 0.06)', wire: 'rgba(34, 24, 20, 0.1)',
      wave: 'rgba(34, 24, 20, 0.08)', waveAccent: 'rgba(194, 65, 12, 0.32)'
    }
  };

  function getThemePalette() {
    var cur = document.documentElement.getAttribute('data-theme') || 'stone';
    return THEME_PALETTES[cur] || THEME_PALETTES.stone;
  }

  /* geometric particle burst */
  var fxCanvas = document.getElementById('fxCanvas');
  var fxParticles = [];
  var fxRunning = false;

  function triggerBurst(x, y, count) {
    if (!fxCanvas || !fxCanvas.getContext || reduced) return;
    var pal = getThemePalette();
    var palette = [pal.accent, pal.ink, pal.muted];
    var n = count || 28;
    for (var i = 0; i < n; i++) {
      var angle = (Math.PI * 2 * i) / n + (Math.random() - 0.5) * 0.45;
      var speed = 2.5 + Math.random() * 6.5;
      fxParticles.push({
        x: x, y: y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 1.5,
        size: 3 + Math.random() * 5,
        rot: Math.random() * Math.PI,
        vrot: (Math.random() - 0.5) * 0.25,
        life: 1,
        shape: i % 3,
        color: palette[i % palette.length]
      });
    }
    if (!fxRunning) runFxLoop();
  }

  function runFxLoop() {
    fxRunning = true;
    var ctx = fxCanvas.getContext('2d');
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    fxCanvas.width = Math.floor(window.innerWidth * dpr);
    fxCanvas.height = Math.floor(window.innerHeight * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    (function frame() {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      for (var i = fxParticles.length - 1; i >= 0; i--) {
        var p = fxParticles[i];
        p.x += p.vx; p.y += p.vy; p.vy += 0.16; p.vx *= 0.985;
        p.rot += p.vrot; p.life -= 0.022;
        if (p.life <= 0) { fxParticles.splice(i, 1); continue; }
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.globalAlpha = Math.max(0, p.life);
        ctx.fillStyle = p.color;
        ctx.strokeStyle = p.color;
        if (p.shape === 0) {
          ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
        } else if (p.shape === 1) {
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.moveTo(-p.size / 2, 0); ctx.lineTo(p.size / 2, 0);
          ctx.moveTo(0, -p.size / 2); ctx.lineTo(0, p.size / 2);
          ctx.stroke();
        } else {
          ctx.beginPath();
          ctx.arc(0, 0, p.size * 0.42, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }
      if (fxParticles.length > 0) requestAnimationFrame(frame);
      else fxRunning = false;
    })();
  }

  /* 5-theme switcher */
  var themeWipe = document.getElementById('themeWipe');
  var themeSwatches = Array.prototype.slice.call(document.querySelectorAll('[data-set-theme]'));

  function syncThemeSwatches(activeName) {
    themeSwatches.forEach(function (btn) {
      var isMatch = btn.getAttribute('data-set-theme') === activeName;
      btn.classList.toggle('is-active', isMatch);
      btn.setAttribute('aria-pressed', String(isMatch));
    });
  }

  function applyTheme(next, silent) {
    var chosen = THEME_PALETTES[next] ? next : 'stone';
    document.documentElement.setAttribute('data-theme', chosen);
    var metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme && THEME_PALETTES[chosen].bg) {
      metaTheme.setAttribute('content', THEME_PALETTES[chosen].bg);
    }
    try { localStorage.setItem('ts-theme', chosen); } catch (e) {}
    syncThemeSwatches(chosen);
    if (!silent) showToast(THEME_PALETTES[chosen].label + ' theme');
  }

  function setTheme(next, ev) {
    var cur = document.documentElement.getAttribute('data-theme') || 'stone';
    if (next === cur) return;
    var x = window.innerWidth - 72, y = 34;
    if (ev && typeof ev.clientX === 'number' && ev.clientX > 0) {
      x = ev.clientX; y = ev.clientY;
    }
    document.documentElement.style.setProperty('--tx', x + 'px');
    document.documentElement.style.setProperty('--ty', y + 'px');
    sfxChime();

    if (!reduced && document.startViewTransition) {
      document.startViewTransition(function () { applyTheme(next); });
    } else {
      if (themeWipe && !reduced) {
        themeWipe.classList.remove('is-running');
        void themeWipe.offsetWidth;
        themeWipe.classList.add('is-running');
      }
      applyTheme(next);
    }
  }

  function toggleTheme(ev) {
    var cur = document.documentElement.getAttribute('data-theme') || 'stone';
    var idx = THEME_ORDER.indexOf(cur);
    var next = THEME_ORDER[(idx + 1) % THEME_ORDER.length];
    setTheme(next, ev);
  }

  themeSwatches.forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      setTheme(btn.getAttribute('data-set-theme'), e);
    });
  });
  syncThemeSwatches(document.documentElement.getAttribute('data-theme') || 'stone');

  /* live clock */
  var clockEl = document.getElementById('liveClock');
  function updateClock() {
    if (!clockEl) return;
    try {
      var fmt = new Intl.DateTimeFormat('en-IN', {
        timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false
      });
      clockEl.textContent = fmt.format(new Date()) + ' IST';
    } catch (e) {
      clockEl.textContent = new Date().toTimeString().slice(0, 8) + ' IST';
    }
  }
  updateClock();
  setInterval(updateClock, 1000);

  /* hero split text */
  var charIndex = 0;
  document.querySelectorAll('[data-split]').forEach(function (line) {
    var nodes = Array.prototype.slice.call(line.childNodes);
    line.textContent = '';
    nodes.forEach(function (node) {
      if (node.nodeType === 3) {
        node.textContent.split('').forEach(function (ch) {
          var wrap = document.createElement('span');
          wrap.className = 'char-wrap';
          wrap.style.setProperty('--ci', charIndex++);
          var inner = document.createElement('span');
          inner.className = 'char-inner';
          inner.textContent = ch === ' ' ? '\u00A0' : ch;
          wrap.appendChild(inner);
          line.appendChild(wrap);
        });
      } else {
        var wrapEl = document.createElement('span');
        wrapEl.className = 'char-wrap';
        wrapEl.style.setProperty('--ci', charIndex++);
        var innerEl = document.createElement('span');
        innerEl.className = 'char-inner';
        innerEl.appendChild(node.cloneNode(true));
        wrapEl.appendChild(innerEl);
        line.appendChild(wrapEl);
      }
    });
  });

  /* text scramble */
  var glyphs = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/#*';
  function scrambleElement(el) {
    if (reduced || !el) return;
    var original = el.dataset.origText || el.textContent;
    el.dataset.origText = original;
    var iter = 0;
    clearInterval(el._scrTimer);
    el._scrTimer = setInterval(function () {
      el.textContent = original.split('').map(function (ch, idx) {
        if (ch === ' ' || ch === '/' || ch === '.' || ch === '@') return ch;
        if (idx < iter) return original[idx];
        return glyphs[Math.floor(Math.random() * glyphs.length)];
      }).join('');
      iter += 0.65;
      if (iter >= original.length) {
        clearInterval(el._scrTimer);
        el.textContent = original;
      }
    }, 24);
  }
  document.querySelectorAll('[data-scramble-hover]').forEach(function (el) {
    el.addEventListener('mouseenter', function () { scrambleElement(el); });
  });

  /* hero spring-grid canvas */
  var canvas = document.getElementById('heroCanvas');
  var coordsEl = document.getElementById('cursorCoords');
  var fieldMode = 'repel';
  var ripples = [];

  document.querySelectorAll('[data-field-mode]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      sfxClick();
      fieldMode = btn.getAttribute('data-field-mode');
      document.querySelectorAll('[data-field-mode]').forEach(function (b) {
        b.classList.toggle('is-active', b === btn);
      });
      showToast('Field physics: ' + fieldMode.toUpperCase());
    });
  });

  if (canvas && canvas.getContext) {
    var ctx = canvas.getContext('2d');
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var width = 0, height = 0, cols = 0, rows = 0, spacing = 44;
    var points = [];
    var pointer = { x: -9999, y: -9999, active: false };

    function buildGrid() {
      var rect = canvas.getBoundingClientRect();
      width = rect.width; height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      spacing = width < 640 ? 48 : 42;
      cols = Math.ceil(width / spacing) + 1;
      rows = Math.ceil(height / spacing) + 1;
      points = [];
      for (var r = 0; r < rows; r++) {
        for (var c = 0; c < cols; c++) {
          var ox = c * spacing, oy = r * spacing;
          points.push({ ox: ox, oy: oy, x: ox, y: oy, vx: 0, vy: 0 });
        }
      }
    }

    buildGrid();
    var resizeTimer = null;
    window.addEventListener('resize', function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(buildGrid, 150);
    });

    var heroSec = document.getElementById('hero');
    heroSec.addEventListener('pointermove', function (e) {
      var rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
      if (coordsEl) {
        coordsEl.textContent = 'X:' + String(Math.max(0, Math.round(pointer.x))).padStart(3, '0') +
          ' Y:' + String(Math.max(0, Math.round(pointer.y))).padStart(3, '0');
      }
    }, { passive: true });
    heroSec.addEventListener('pointerleave', function () { pointer.active = false; });
    heroSec.addEventListener('click', function (e) {
      if (e.target.closest('a, button')) return;
      sfxPulse();
      var rect = canvas.getBoundingClientRect();
      ripples.push({ x: e.clientX - rect.left, y: e.clientY - rect.top, r: 0, maxR: 380, strength: 24 });
    });

    var tick = 0;
    function renderCanvas() {
      tick += 0.025;
      ctx.clearRect(0, 0, width, height);
      var pal = getThemePalette();
      var dotColor = pal.dot;
      var accentColor = pal.accent;
      var lineColor = pal.line;

      for (var ri = ripples.length - 1; ri >= 0; ri--) {
        ripples[ri].r += 8.8;
        ripples[ri].strength *= 0.94;
        if (ripples[ri].r > ripples[ri].maxR) ripples.splice(ri, 1);
      }

      for (var i = 0; i < points.length; i++) {
        var p = points[i], tx = p.ox, ty = p.oy;
        if (!reduced && fieldMode === 'wave') {
          ty += Math.sin(p.ox * 0.014 + tick * 1.4) * 9 + Math.cos(p.oy * 0.016 + tick) * 6;
        }
        if (!reduced && pointer.active) {
          var dx = p.ox - pointer.x, dy = p.oy - pointer.y, dist = Math.hypot(dx, dy);
          if (dist < 175 && dist > 0.01) {
            var force = (1 - dist / 175);
            var mag = force * force * (fieldMode === 'attract' ? -34 : 38);
            tx += (dx / dist) * mag;
            ty += (dy / dist) * mag;
          }
        }
        for (var j = 0; j < ripples.length; j++) {
          var rp = ripples[j], rdx = p.ox - rp.x, rdy = p.oy - rp.y, rdist = Math.hypot(rdx, rdy);
          var band = Math.abs(rdist - rp.r);
          if (band < 48 && rdist > 0.01) {
            var push = (1 - band / 48) * rp.strength;
            tx += (rdx / rdist) * push;
            ty += (rdy / rdist) * push;
          }
        }
        p.vx += (tx - p.x) * 0.14; p.vy += (ty - p.y) * 0.14;
        p.vx *= 0.78; p.vy *= 0.78;
        p.x += p.vx; p.y += p.vy;
      }

      ctx.beginPath();
      ctx.strokeStyle = lineColor;
      ctx.lineWidth = 1;
      for (var r = 0; r < rows; r++) {
        for (var c = 0; c < cols; c++) {
          var idx = r * cols + c, pt = points[idx];
          if (c < cols - 1) { ctx.moveTo(pt.x, pt.y); ctx.lineTo(points[idx + 1].x, points[idx + 1].y); }
          if (r < rows - 1) { ctx.moveTo(pt.x, pt.y); ctx.lineTo(points[idx + cols].x, points[idx + cols].y); }
        }
      }
      ctx.stroke();

      for (var k = 0; k < points.length; k++) {
        var n = points[k], disp = Math.hypot(n.x - n.ox, n.y - n.oy);
        ctx.beginPath();
        ctx.fillStyle = disp > 6 ? accentColor : dotColor;
        ctx.arc(n.x, n.y, disp > 4 ? Math.min(3.2, 1.3 + disp * 0.07) : 1.25, 0, Math.PI * 2);
        ctx.fill();
      }

      ripples.forEach(function (rp) {
        ctx.beginPath();
        ctx.strokeStyle = accentColor;
        ctx.globalAlpha = Math.max(0, 1 - rp.r / rp.maxR) * 0.45;
        ctx.lineWidth = 1.5;
        ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
        ctx.stroke();
        ctx.globalAlpha = 1;
      });

      if (!reduced) requestAnimationFrame(renderCanvas);
    }
    renderCanvas();
  }

  /* 3d skill sphere */
  var sphereCanvas = document.getElementById('skillSphere');
  var sphereStage = document.getElementById('sphereStage');
  var sphereTitle = document.getElementById('sphereNodeTitle');
  var sphereDesc = document.getElementById('sphereNodeDesc');

  if (sphereCanvas && sphereCanvas.getContext) {
    var sCtx = sphereCanvas.getContext('2d');
    var sDpr = Math.min(window.devicePixelRatio || 1, 2);
    var sw = 400, sh = 360;
    var skillItems = [
      { name: 'React.js', note: 'Component architecture, hooks, state management, and dynamic routing.' },
      { name: 'Node.js', note: 'Non-blocking event-driven JavaScript runtime for scalable APIs.' },
      { name: 'Express.js', note: 'Modular routing, middleware pipelines, and clean error handling.' },
      { name: 'MongoDB', note: 'Flexible document database modeling for real-world MERN apps.' },
      { name: 'Socket.IO', note: 'Low-latency bidirectional WebSockets for real-time chat rooms.' },
      { name: 'JWT', note: 'Stateless session tokens and protected route authorization.' },
      { name: 'Bcrypt', note: 'Salted password hashing for secure user credentials.' },
      { name: 'Mongoose', note: 'Schema validation, indexing, and expressive MongoDB queries.' },
      { name: 'JavaScript', note: 'ES6+, async/await, DOM APIs, and interactive UI engineering.' },
      { name: 'Tailwind CSS', note: 'Rapid, consistent utility-first responsive design systems.' },
      { name: 'REST APIs', note: 'Predictable resource endpoints, status codes, and JSON contracts.' },
      { name: 'Cloudinary', note: 'Cloud media uploads, image optimization, and CDN delivery.' },
      { name: 'Nodemailer', note: 'Automated transactional email notifications and alerts.' },
      { name: 'Vercel', note: 'Zero-downtime frontend & serverless production deployments.' },
      { name: 'HTML5', note: 'Semantic, accessible document structure and web standards.' },
      { name: 'CSS3', note: 'Grid, Flexbox, fluid typography, and GPU-accelerated motion.' },
      { name: 'Git & GitHub', note: 'Branching, pull requests, and Agile team workflows.' },
      { name: 'Postman', note: 'API testing, collections, and authentication debugging.' }
    ];

    var nodes3D = skillItems.map(function (item, idx) {
      var n = skillItems.length;
      var phi = Math.acos(1 - (2 * (idx + 0.5)) / n);
      var theta = Math.PI * (1 + Math.sqrt(5)) * idx;
      return { name: item.name, note: item.note, x: Math.cos(theta) * Math.sin(phi), y: Math.sin(theta) * Math.sin(phi), z: Math.cos(phi), sx: 0, sy: 0, scale: 1 };
    });

    var rotX = 0.2, rotY = 0.4, velX = 0.0022, velY = 0.0048;
    var dragging = false, lastPX = 0, lastPY = 0, selectedNode = null;

    function resizeSphere() {
      var rect = sphereStage.getBoundingClientRect();
      sw = Math.max(260, rect.width); sh = Math.max(300, rect.height);
      sphereCanvas.width = Math.floor(sw * sDpr);
      sphereCanvas.height = Math.floor(sh * sDpr);
      sCtx.setTransform(sDpr, 0, 0, sDpr, 0, 0);
    }
    resizeSphere();
    window.addEventListener('resize', resizeSphere);

    sphereStage.addEventListener('pointerdown', function (e) { dragging = true; lastPX = e.clientX; lastPY = e.clientY; });
    window.addEventListener('pointermove', function (e) {
      if (!dragging) return;
      velY = (e.clientX - lastPX) * 0.0065;
      velX = -(e.clientY - lastPY) * 0.0065;
      lastPX = e.clientX; lastPY = e.clientY;
      rotY += velY; rotX += velX;
    }, { passive: true });
    window.addEventListener('pointerup', function () { dragging = false; });

    sphereStage.addEventListener('click', function (e) {
      var rect = sphereCanvas.getBoundingClientRect();
      var cx = e.clientX - rect.left, cy = e.clientY - rect.top;
      var hit = null, best = 38;
      nodes3D.forEach(function (nd) {
        var d = Math.hypot(nd.sx - cx, nd.sy - cy);
        if (d < best) { best = d; hit = nd; }
      });
      if (hit) {
        selectedNode = hit; sfxClick();
        if (sphereTitle) sphereTitle.textContent = hit.name;
        if (sphereDesc) sphereDesc.textContent = hit.note;
        triggerBurst(e.clientX, e.clientY, 16);
      }
    });

    function drawSphere() {
      sCtx.clearRect(0, 0, sw, sh);
      if (!dragging && !reduced) {
        rotX += velX; rotY += velY;
        velX = velX * 0.96 + 0.0018 * 0.04;
        velY = velY * 0.96 + 0.0046 * 0.04;
      }
      var radius = Math.min(sw, sh) * 0.36, cx = sw / 2, cy = sh / 2;
      var cosX = Math.cos(rotX), sinX = Math.sin(rotX), cosY = Math.cos(rotY), sinY = Math.sin(rotY);
      var pal = getThemePalette();
      var ink = pal.ink, accent = pal.accent;
      var wireCol = pal.wire;

      var projected = nodes3D.map(function (nd) {
        var x1 = nd.x * cosY - nd.z * sinY;
        var z1 = nd.x * sinY + nd.z * cosY;
        var y2 = nd.y * cosX - z1 * sinX;
        var z2 = nd.y * sinX + z1 * cosX;
        var persp = 320 / (320 - z2 * radius);
        nd.sx = cx + x1 * radius * persp;
        nd.sy = cy + y2 * radius * persp;
        nd.scale = persp;
        return { node: nd, x: x1, y: y2, z: z2 };
      });

      sCtx.strokeStyle = wireCol;
      sCtx.lineWidth = 1;
      sCtx.beginPath();
      for (var i = 0; i < projected.length; i++) {
        for (var j = i + 1; j < projected.length; j++) {
          var a = projected[i], b = projected[j];
          if (Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z) < 0.85) {
            sCtx.moveTo(a.node.sx, a.node.sy);
            sCtx.lineTo(b.node.sx, b.node.sy);
          }
        }
      }
      sCtx.stroke();

      projected.sort(function (a, b) { return a.z - b.z; });
      projected.forEach(function (item) {
        var nd = item.node, isSel = selectedNode === nd;
        var depthAlpha = Math.max(0.22, Math.min(1, (item.z + 1.2) / 2.1));
        sCtx.save();
        sCtx.globalAlpha = isSel ? 1 : depthAlpha;
        sCtx.beginPath();
        sCtx.fillStyle = isSel || item.z > 0.55 ? accent : ink;
        sCtx.arc(nd.sx, nd.sy, (isSel ? 5.2 : 3.2) * nd.scale, 0, Math.PI * 2);
        sCtx.fill();
        sCtx.font = (isSel ? '600 ' : '500 ') + Math.round(11 * nd.scale) + 'px "JetBrains Mono", monospace';
        sCtx.fillStyle = isSel ? accent : ink;
        sCtx.textAlign = 'center';
        sCtx.fillText(nd.name, nd.sx, nd.sy - 8 * nd.scale);
        sCtx.restore();
      });

      if (!reduced) requestAnimationFrame(drawSphere);
    }
    drawSphere();
  }

  /* cursor, magnetics & spotlight tilt */
  var ring = document.getElementById('cursorRing');
  var dot = document.getElementById('cursorDot');
  var ringLabel = document.getElementById('cursorLabel');

  if (isFinePointer && !reduced && ring && dot) {
    var mouse = { x: -100, y: -100 }, ringPos = { x: -100, y: -100 }, cursorStarted = false;
    window.addEventListener('pointermove', function (e) {
      if (e.pointerType === 'touch') return;
      if (!cursorStarted) { cursorStarted = true; document.body.classList.add('custom-cursor'); }
      mouse.x = e.clientX; mouse.y = e.clientY;
      dot.style.transform = 'translate3d(' + mouse.x + 'px,' + mouse.y + 'px,0) translate(-50%,-50%)';
    }, { passive: true });

    (function cursorLoop() {
      ringPos.x += (mouse.x - ringPos.x) * 0.16;
      ringPos.y += (mouse.y - ringPos.y) * 0.16;
      ring.style.transform = 'translate3d(' + ringPos.x + 'px,' + ringPos.y + 'px,0) translate(-50%,-50%)';
      requestAnimationFrame(cursorLoop);
    })();

    document.addEventListener('pointerover', function (e) {
      var target = e.target.closest('[data-cursor], a, button');
      if (!target) return;
      var label = target.getAttribute('data-cursor');
      if (label) { ringLabel.textContent = label; ring.classList.add('is-active'); ring.classList.remove('is-small'); }
      else ring.classList.add('is-small');
    });
    document.addEventListener('pointerout', function (e) {
      if (!e.target.closest('[data-cursor], a, button')) return;
      ring.classList.remove('is-active', 'is-small');
    });

    document.querySelectorAll('.magnetic').forEach(function (el) {
      el.addEventListener('pointermove', function (e) {
        var r = el.getBoundingClientRect();
        el.style.transform = 'translate3d(' + ((e.clientX - r.left - r.width / 2) * 0.22) + 'px,' + ((e.clientY - r.top - r.height / 2) * 0.28) + 'px,0)';
      });
      el.addEventListener('pointerleave', function () { el.style.transform = ''; });
    });

    document.querySelectorAll('[data-spotlight]').forEach(function (card) {
      card.addEventListener('pointermove', function (e) {
        var r = card.getBoundingClientRect();
        var x = e.clientX - r.left, y = e.clientY - r.top;
        card.style.setProperty('--mx', x + 'px');
        card.style.setProperty('--my', y + 'px');
        if (card.hasAttribute('data-tilt')) {
          var rx = ((y / r.height) - 0.5) * -4.2;
          var ry = ((x / r.width) - 0.5) * 4.2;
          card.style.transform = 'perspective(1100px) rotateX(' + rx.toFixed(2) + 'deg) rotateY(' + ry.toFixed(2) + 'deg)';
        }
      });
      card.addEventListener('pointerleave', function () {
        if (card.hasAttribute('data-tilt')) card.style.transform = '';
      });
    });
  }

  /* marquee & seal rotation */
  var track = document.getElementById('marqueeTrack');
  var sealSvg = document.getElementById('sealSvg');
  if (!reduced) {
    var firstGroup = track ? track.querySelector('.marquee-group') : null;
    if (track && firstGroup) {
      track.appendChild(firstGroup.cloneNode(true));
      track.appendChild(firstGroup.cloneNode(true));
    }
    var offset = 0, velocity = 0, lastScroll = window.scrollY, sealAngle = 0;
    (function motionLoop() {
      var curY = window.scrollY, delta = curY - lastScroll;
      lastScroll = curY;
      velocity += (delta - velocity) * 0.1;
      if (track && firstGroup) {
        offset -= 0.55 + velocity * 0.45;
        var gw = firstGroup.offsetWidth || 1000;
        if (offset <= -gw) offset += gw;
        if (offset > 0) offset -= gw;
        track.style.transform = 'translate3d(' + offset + 'px,0,0)';
      }
      if (sealSvg) {
        sealAngle = (sealAngle + 0.25 + Math.abs(velocity) * 0.25) % 360;
        sealSvg.style.transform = 'rotate(' + sealAngle.toFixed(2) + 'deg)';
      }
      requestAnimationFrame(motionLoop);
    })();
  }

  /* scroll progress, nav & reveals */
  var scrollBar = document.getElementById('scrollBar');
  var siteHeader = document.getElementById('siteHeader');
  var rail = document.getElementById('sectionRail');
  var railLinks = Array.prototype.slice.call(document.querySelectorAll('[data-rail]'));
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('[data-nav]'));
  var sectionEls = ['hero', 'about', 'stack', 'work', 'background', 'contact'].map(function (id) { return document.getElementById(id); });

  function onScroll() {
    var maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    var pct = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
    if (scrollBar) scrollBar.style.transform = 'scaleX(' + pct + ')';
    if (siteHeader) siteHeader.classList.toggle('is-stuck', window.scrollY > 24);
    if (rail) rail.classList.toggle('is-visible', window.scrollY > window.innerHeight * 0.55);

    var probe = window.scrollY + window.innerHeight * 0.38, activeId = 'hero';
    sectionEls.forEach(function (sec) { if (sec && sec.offsetTop <= probe) activeId = sec.id; });
    railLinks.forEach(function (a) { a.classList.toggle('is-active', a.getAttribute('data-rail') === activeId); });
    navLinks.forEach(function (a) { a.classList.toggle('is-active', a.getAttribute('data-nav') === activeId); });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  function animateCount(el) {
    if (el.dataset.done) return;
    el.dataset.done = '1';
    var target = parseInt(el.getAttribute('data-count'), 10);
    if (reduced) { el.textContent = target + '+'; return; }
    var start = 0;
    (function step() {
      start += Math.max(1, Math.ceil((target - start) * 0.18));
      el.textContent = start >= target ? target + '+' : start;
      if (start < target) requestAnimationFrame(step);
    })();
  }

  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
    }, { threshold: 0.12 });
    document.querySelectorAll('.reveal').forEach(function (el) { io.observe(el); });

    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { animateCount(e.target); cio.unobserve(e.target); } });
    }, { threshold: 0.4 });
    document.querySelectorAll('[data-count]').forEach(function (el) { cio.observe(el); });

    var sio = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { scrambleElement(e.target); sio.unobserve(e.target); } });
    }, { threshold: 0.5 });
    document.querySelectorAll('[data-scramble]').forEach(function (el) { sio.observe(el); });
  } else {
    document.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('is-in'); });
    document.querySelectorAll('[data-count]').forEach(animateCount);
  }

  /* mobile menu */
  var mobileBtn = document.getElementById('mobileMenuBtn');
  var mobileDrawer = document.getElementById('mobileDrawer');
  var mobileBackdrop = document.getElementById('mobileDrawerBackdrop');
  var mobileResumeBtn = document.getElementById('mobileResumeBtn');
  var mobileWaBtn = document.getElementById('mobileWaBtn');

  function setMobileMenu(open) {
    if (!mobileBtn || !mobileDrawer) return;
    mobileBtn.setAttribute('aria-expanded', String(open));
    mobileDrawer.hidden = !open;
    if (mobileBackdrop) mobileBackdrop.hidden = !open;
    if (siteHeader) siteHeader.classList.toggle('menu-open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  }

  if (mobileBtn && mobileDrawer) {
    mobileBtn.addEventListener('click', function () { sfxClick(); setMobileMenu(mobileDrawer.hidden); });
    if (mobileBackdrop) mobileBackdrop.addEventListener('click', function () { setMobileMenu(false); });
    mobileDrawer.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { setMobileMenu(false); });
    });
    if (mobileResumeBtn) {
      mobileResumeBtn.addEventListener('click', function () { setMobileMenu(false); openResume(); });
    }
    if (mobileWaBtn) {
      mobileWaBtn.addEventListener('click', function () {
        sfxChime();
        setMobileMenu(false);
        window.open(buildWhatsAppUrl(), '_blank', 'noopener');
      });
    }
    window.addEventListener('resize', function () {
      if (window.innerWidth > 1040 && !mobileDrawer.hidden) setMobileMenu(false);
    });
  }

  /* resume drawer */
  var resumeBackdrop = document.getElementById('resumeBackdrop');
  var openResumeBtn = document.getElementById('openResumeBtn');
  var closeResumeBtn = document.getElementById('closeResumeBtn');

  function openResume() {
    if (!resumeBackdrop) return;
    sfxClick();
    resumeBackdrop.hidden = false;
    document.body.style.overflow = 'hidden';
  }
  function closeResume() {
    if (!resumeBackdrop) return;
    resumeBackdrop.hidden = true;
    document.body.style.overflow = '';
  }
  if (openResumeBtn) openResumeBtn.addEventListener('click', openResume);
  if (closeResumeBtn) closeResumeBtn.addEventListener('click', closeResume);
  if (resumeBackdrop) {
    resumeBackdrop.addEventListener('click', function (e) { if (e.target === resumeBackdrop) closeResume(); });
  }

  /* case study drawer */
  var caseStudies = {
    social: {
      tag: '01 · CASE STUDY · FULL-STACK MERN',
      title: 'Social Media Application',
      overview: 'A full-stack social platform built on MongoDB, Mongoose, Express.js, React.js, and Node.js with low-latency real-time chat, cloud media uploads, and automated email notifications.',
      highlights: [
        'Bidirectional real-time messaging rooms built with Socket.IO for instant delivery and typing presence.',
        'Secure authentication and protected routes using JSON Web Tokens (JWT) and salted Bcrypt password hashing.',
        'Cloudinary pipeline for user-generated image uploads, transformations, and CDN delivery.',
        'Automated transactional email alerts powered by Nodemailer.',
        'RESTful APIs connecting the Express backend to a responsive React interface.'
      ],
      schema: '// Mongoose Message & User Schema\nMessageSchema = {\n  roomId: ObjectId,\n  sender: { type: ObjectId, ref: "User" },\n  text: String,\n  mediaUrl: String, // Cloudinary CDN\n  createdAt: Date\n};'
    },
    weather: {
      tag: '02 · CASE STUDY · REST API & ASYNC JS',
      title: 'Weather Application',
      overview: 'A fast, zero-reload weather dashboard consuming the OpenWeatherMap REST API via asynchronous JavaScript and dynamic DOM updates across desktop and mobile.',
      highlights: [
        'Real-time city weather lookup using Fetch API and async/await with clean error handling.',
        'Displays live temperature, wind speed, humidity, and sunrise/sunset timestamps without page reloads.',
        'Responsive CSS architecture adapting cleanly from mobile screens to wide desktops.',
        'Unit switching (°C / °F) and visual condition state transitions.'
      ],
      schema: '// Async OpenWeatherMap Fetch\nasync function fetchWeather(city) {\n  const res = await fetch(`/api/weather?q=${encodeURIComponent(city)}`);\n  if (!res.ok) throw new Error("City not found");\n  return res.json(); // temp, wind, sunrise, sunset\n}'
    },
    recipe: {
      tag: '03 · CASE STUDY · MERN CRUD + AUTH',
      title: 'Recipe Management App',
      overview: 'A full-stack recipe platform where users register, authenticate securely, browse recipes via dynamic client-side routing, and persist personal favorites in MongoDB.',
      highlights: [
        'Structured client-server architecture with React.js, Node.js, Express.js, MongoDB, and Mongoose.',
        'User authentication and route authorization using JWT and Bcrypt.',
        'Persistent user-specific favorites saved and retrieved through RESTful MongoDB endpoints.',
        'Dynamic client-side routing for dedicated individual recipe detail pages.'
      ],
      schema: '// Express Protected Favorites Endpoint\nrouter.post("/recipes/:id/favorite", verifyJWT, async (req, res) => {\n  const user = await User.findByIdAndUpdate(\n    req.user.id,\n    { $addToSet: { favorites: req.params.id } },\n    { new: true }\n  );\n  res.json({ favorites: user.favorites });\n});'
    }
  };

  var caseBackdrop = document.getElementById('caseBackdrop');
  var caseTag = document.getElementById('caseTag');
  var caseTitle = document.getElementById('caseTitle');
  var caseBody = document.getElementById('caseBody');
  var closeCaseBtn = document.getElementById('closeCaseBtn');

  function openCase(key) {
    var cs = caseStudies[key];
    if (!cs || !caseBackdrop) return;
    sfxClick();
    caseTag.textContent = cs.tag;
    caseTitle.textContent = cs.title;
    caseBody.innerHTML =
      '<div class="cs-block"><h4>Overview</h4><p>' + cs.overview + '</p></div>' +
      '<div class="cs-block"><h4>Key Engineering Highlights</h4><ul class="cs-list">' +
      cs.highlights.map(function (h) { return '<li>' + h + '</li>'; }).join('') +
      '</ul></div>' +
      '<div class="cs-block"><h4>Architecture Snippet</h4><pre class="cs-code">' + cs.schema + '</pre></div>' +
      '<div class="form-actions"><a class="btn btn-primary" href="https://github.com/tushrx07" target="_blank" rel="noopener">Explore Code on GitHub ↗</a></div>';
    caseBackdrop.hidden = false;
    document.body.style.overflow = 'hidden';
  }
  function closeCase() {
    if (!caseBackdrop) return;
    caseBackdrop.hidden = true;
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-case]').forEach(function (btn) {
    btn.addEventListener('click', function () { openCase(btn.getAttribute('data-case')); });
  });
  if (closeCaseBtn) closeCaseBtn.addEventListener('click', closeCase);
  if (caseBackdrop) {
    caseBackdrop.addEventListener('click', function (e) { if (e.target === caseBackdrop) closeCase(); });
  }

  /* terminal */
  var termOutput = document.getElementById('terminalOutput');
  var termForm = document.getElementById('terminalForm');
  var termInput = document.getElementById('terminalInput');

  var termCommands = {
    help: 'Commands:\n  whoami     — developer profile\n  stack      — core MERN technologies\n  projects   — featured builds\n  resume     — open resume PDF viewer\n  whatsapp   — open direct WhatsApp chat\n  contact    — email, phone, GitHub, LinkedIn\n  theme      — toggle light/dark blueprint\n  burst      — trigger particle burst\n  clear      — reset terminal',
    whoami: 'Tushar Singh · Full-Stack MERN Developer\nLocation : Lucknow, Uttar Pradesh, India\nFocus    : Scalable REST APIs, Socket.IO real-time apps & clean React UIs\nStatus   : Open to full-stack & frontend roles',
    stack: 'Frontend : React.js, JavaScript (ES6+), HTML5, CSS3, Tailwind CSS, Bootstrap\nBackend  : Node.js, Express.js, MongoDB, Mongoose, Socket.IO, JWT, Bcrypt\nCloud    : Vercel, Cloudinary, Nodemailer, Postman, Git & GitHub',
    projects: '01. Social Media App      — MERN + Socket.IO + JWT + Cloudinary\n02. Weather Application   — Async JS + OpenWeatherMap REST API\n03. Recipe Management App — MERN + Mongoose + Persistent Favorites',
    contact: 'Email    : tushrrxx@gmail.com\nWhatsApp : +91 81123 60944\nGitHub   : github.com/tushrx07\nLinkedIn : linkedin.com/in/tushar-singh-lucknow'
  };

  function printTerminal(cmd, response, cls) {
    if (!termOutput) return;
    var cmdLine = document.createElement('div');
    cmdLine.className = 't-line t-cmd';
    cmdLine.textContent = '$ ' + cmd;
    termOutput.appendChild(cmdLine);
    if (response) {
      var outLine = document.createElement('div');
      outLine.className = 't-line ' + (cls || 't-muted');
      outLine.textContent = response;
      termOutput.appendChild(outLine);
    }
    termOutput.scrollTop = termOutput.scrollHeight;
  }

  function runTerminalCommand(raw) {
    var cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    sfxClick();
    if (cmd === 'clear') {
      termOutput.innerHTML = '<div class="t-line t-muted">Terminal cleared. Type <span class="t-accent">help</span> for commands.</div>';
      return;
    }
    if (cmd === 'theme') { toggleTheme(); printTerminal(cmd, 'Switched color theme.', 't-ok'); return; }
    if (cmd === 'resume') { openResume(); printTerminal(cmd, 'Opening Tushar_Singh_Resume.pdf...', 't-ok'); return; }
    if (cmd === 'whatsapp') {
      window.open(buildWhatsAppUrl(), '_blank', 'noopener');
      printTerminal(cmd, 'Launching WhatsApp chat (+91 81123 60944)...', 't-ok');
      return;
    }
    if (cmd === 'burst') {
      triggerBurst(window.innerWidth / 2, window.innerHeight / 2, 42);
      sfxChime();
      printTerminal(cmd, 'Physics burst fired.', 't-ok');
      return;
    }
    if (termCommands[cmd]) printTerminal(cmd, termCommands[cmd], 't-ok');
    else printTerminal(cmd, 'Unknown command: "' + cmd + '". Type help to see options.', 't-accent');
  }

  if (termForm && termInput) {
    termForm.addEventListener('submit', function (e) { e.preventDefault(); runTerminalCommand(termInput.value); termInput.value = ''; });
    document.querySelectorAll('[data-cmd]').forEach(function (btn) {
      btn.addEventListener('click', function () { runTerminalCommand(btn.getAttribute('data-cmd')); });
    });
    runTerminalCommand('whoami');
  }

  /* architecture flow simulator */
  var flows = {
    auth: {
      status: '200 OK · 18ms · JWT Signed', secTitle: 'JWT + Bcrypt', secSub: 'Compare Hash & Sign', dataTitle: 'MongoDB', dataSub: 'users.findOne()',
      code: '// Express Auth Controller\nconst user = await User.findOne({ email });\nconst valid = await bcrypt.compare(password, user.hash);\nconst token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "7d" });\nres.status(200).json({ ok: true, token });'
    },
    socket: {
      status: '101 SWITCHING · 12ms · Bidirectional WS', secTitle: 'Socket.IO', secSub: 'Room Broadcast', dataTitle: 'MongoDB', dataSub: 'messages.insertOne()',
      code: '// Real-Time Socket.IO Channel\nsocket.on("message:send", async ({ roomId, text }) => {\n  const msg = await Message.create({ roomId, sender: socket.userId, text });\n  io.to(roomId).emit("message:new", msg);\n});'
    },
    recipe: {
      status: '200 OK · 24ms · Cached JSON', secTitle: 'Auth Guard', secSub: 'Verify Bearer Token', dataTitle: 'Mongoose', dataSub: 'Recipe.find({ savedBy })',
      code: '// Protected Recipe Route\nrouter.get("/saved", verifyJWT, async (req, res) => {\n  const favorites = await Recipe.find({ savedBy: req.user.id }).lean();\n  res.json({ count: favorites.length, data: favorites });\n});'
    },
    upload: {
      status: '201 CREATED · 142ms · CDN URL Ready', secTitle: 'Cloudinary', secSub: 'Optimize & Store Media', dataTitle: 'Nodemailer', dataSub: 'Send Alert + Save URL',
      code: '// Media Upload + Notification\nconst media = await cloudinary.uploader.upload(req.file.path, { folder: "posts" });\nawait Post.create({ author: req.user.id, imageUrl: media.secure_url });\nawait mailer.sendMail({ to: followerEmail, subject: "New post live" });'
    }
  };

  var archNodes = document.querySelectorAll('.arch-node');
  var archWires = document.querySelectorAll('.arch-wire');
  var archStatus = document.getElementById('archStatus');
  var archCode = document.getElementById('archCode');
  var currentFlowKey = 'auth', flowTimers = [];

  function runFlow(key, withSound) {
    currentFlowKey = key;
    var f = flows[key];
    if (!f) return;
    flowTimers.forEach(clearTimeout);
    flowTimers = [];
    document.getElementById('nodeSecurityTitle').textContent = f.secTitle;
    document.getElementById('nodeSecuritySub').textContent = f.secSub;
    document.getElementById('nodeDataTitle').textContent = f.dataTitle;
    document.getElementById('nodeDataSub').textContent = f.dataSub;
    archStatus.textContent = f.status;
    archCode.textContent = f.code;

    archNodes.forEach(function (n) { n.classList.remove('is-lit'); });
    archWires.forEach(function (w) { w.classList.remove('is-firing'); });

    var stepDelay = reduced ? 0 : 210;
    archNodes.forEach(function (node, idx) {
      flowTimers.push(setTimeout(function () {
        node.classList.add('is-lit');
        if (withSound) playTone(380 + idx * 110, 0.05, 'sine', 0.03);
        if (archWires[idx]) archWires[idx].classList.add('is-firing');
      }, idx * stepDelay));
    });
  }

  document.querySelectorAll('[data-flow]').forEach(function (tab) {
    tab.addEventListener('click', function () {
      document.querySelectorAll('[data-flow]').forEach(function (t) {
        t.classList.toggle('is-active', t === tab);
        t.setAttribute('aria-selected', String(t === tab));
      });
      runFlow(tab.getAttribute('data-flow'), true);
    });
  });
  var replayBtn = document.getElementById('archReplay');
  if (replayBtn) replayBtn.addEventListener('click', function () { runFlow(currentFlowKey, true); });
  runFlow('auth', false);

  var skillReadoutText = document.getElementById('skillReadoutText');
  document.querySelectorAll('.skill-pill').forEach(function (pill) {
    function inspect(fromClick) {
      if (fromClick) sfxClick();
      document.querySelectorAll('.skill-pill').forEach(function (p) { p.classList.remove('is-selected'); });
      pill.classList.add('is-selected');
      if (skillReadoutText) skillReadoutText.textContent = pill.getAttribute('data-skill') + ' — ' + pill.getAttribute('data-note');
    }
    pill.addEventListener('mouseenter', function () { inspect(false); });
    pill.addEventListener('click', function () { inspect(true); });
  });

  /* demo 01: socket.io chat */
  var chatFeed = document.getElementById('chatFeed');
  var chatForm = document.getElementById('chatForm');
  var chatInput = document.getElementById('chatInput');
  var chatTyping = document.getElementById('chatTyping');
  var chatPing = document.getElementById('chatPing');
  var activeRoom = 'mern';

  var roomHistory = {
    mern: [
      { who: 'Tushar', me: false, text: 'Socket.IO room connected! Try sending a message below.' },
      { who: 'System', me: false, text: 'JWT verified · Cloudinary & Nodemailer hooks active.' }
    ],
    general: [{ who: 'Tushar', me: false, text: 'Hey! Ask me about my MERN stack or availability.' }],
    lucknow: [{ who: 'Tushar', me: false, text: 'Shipping clean code from Lucknow, India.' }]
  };

  function renderChat() {
    if (!chatFeed) return;
    chatFeed.innerHTML = '';
    roomHistory[activeRoom].forEach(function (m) {
      var div = document.createElement('div');
      div.className = 'chat-msg' + (m.me ? ' is-me' : '');
      var meta = document.createElement('span');
      meta.className = 'chat-msg-meta';
      meta.textContent = m.who;
      div.appendChild(meta);
      div.appendChild(document.createTextNode(m.text));
      chatFeed.appendChild(div);
    });
    chatFeed.scrollTop = chatFeed.scrollHeight;
  }

  function getBotReply(msg) {
    var lower = msg.toLowerCase();
    if (/hire|job|role|work|intern/.test(lower)) return 'I am open to Full-Stack & Frontend roles! Reach me on WhatsApp or at tushrrxx@gmail.com.';
    if (/stack|mern|react|node|mongo/.test(lower)) return 'Built with React, Node.js, Express, MongoDB, Socket.IO & JWT auth.';
    if (/hi|hello|hey/.test(lower)) return 'Hey there! Thanks for testing the live Socket.IO demo.';
    return 'Received via WebSocket in #' + activeRoom + '! Latency stayed under 18ms.';
  }

  document.querySelectorAll('[data-room]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      sfxClick();
      activeRoom = btn.getAttribute('data-room');
      document.querySelectorAll('[data-room]').forEach(function (b) { b.classList.toggle('is-active', b === btn); });
      renderChat();
    });
  });

  if (chatForm && chatInput) {
    chatForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var txt = chatInput.value.trim();
      if (!txt) return;
      sfxClick();
      roomHistory[activeRoom].push({ who: 'You', me: true, text: txt });
      chatInput.value = '';
      renderChat();
      if (chatPing) chatPing.textContent = (11 + Math.floor(Math.random() * 8)) + 'ms · connected';
      if (chatTyping) chatTyping.hidden = false;
      setTimeout(function () {
        if (chatTyping) chatTyping.hidden = true;
        sfxChime();
        roomHistory[activeRoom].push({ who: 'Tushar', me: false, text: getBotReply(txt) });
        renderChat();
      }, 750);
    });
    renderChat();
  }

  /* demo 02: weather widget */
  var weatherData = {
    lucknow:   { name: 'Lucknow',   c: 24, cond: 'clear',  label: 'Clear Sky',    wind: '11 km/h', hum: '42%', rise: '06:48 AM', set: '05:19 PM' },
    mumbai:    { name: 'Mumbai',    c: 29, cond: 'rain',   label: 'Coastal Rain', wind: '22 km/h', hum: '81%', rise: '07:03 AM', set: '06:04 PM' },
    bengaluru: { name: 'Bengaluru', c: 22, cond: 'cloudy', label: 'Partly Cloudy',wind: '15 km/h', hum: '64%', rise: '06:34 AM', set: '05:56 PM' },
    tokyo:     { name: 'Tokyo',     c: 11, cond: 'night',  label: 'Crisp Night',  wind: '14 km/h', hum: '51%', rise: '06:42 AM', set: '04:29 PM' }
  };
  var activeCity = 'lucknow', useFahrenheit = false;
  var weatherApp = document.getElementById('weatherApp');

  function renderWeather() {
    var d = weatherData[activeCity];
    if (!d || !weatherApp) return;
    weatherApp.setAttribute('data-cond', d.cond);
    document.getElementById('wTemp').textContent = useFahrenheit ? Math.round(d.c * 9 / 5 + 32) + '°F' : d.c + '°C';
    document.getElementById('wCond').textContent = d.label + ' · ' + d.name;
    document.getElementById('wWind').textContent = d.wind;
    document.getElementById('wHumidity').textContent = d.hum;
    document.getElementById('wSunrise').textContent = d.rise;
    document.getElementById('wSunset').textContent = d.set;
  }

  document.querySelectorAll('[data-city]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      sfxClick();
      activeCity = btn.getAttribute('data-city');
      document.querySelectorAll('[data-city]').forEach(function (b) { b.classList.toggle('is-active', b === btn); });
      renderWeather();
    });
  });
  var unitBtn = document.getElementById('unitToggle');
  if (unitBtn) unitBtn.addEventListener('click', function () { sfxClick(); useFahrenheit = !useFahrenheit; renderWeather(); });
  renderWeather();

  /* demo 03: recipe explorer */
  var recipes = [
    { id: 'r1', name: 'Lucknowi Paneer Tikka Bowl', time: 20, quick: true, steps: 'Marinate paneer in hung curd, Kashmiri chili & garam masala. Sear on high heat for 8 mins and serve over saffron rice.' },
    { id: 'r2', name: 'Garlic Chili Ramen', time: 15, quick: true, steps: 'Simmer toasted garlic, soy, chili oil & veg broth for 10 mins. Drop in springy noodles and top with scallions.' },
    { id: 'r3', name: 'Slow-Simmered Dal Makhani', time: 45, quick: false, steps: 'Simmer black lentils with crushed tomatoes, ginger, butter, and warm spices until velvety.' }
  ];
  var savedSet = new Set(['r1']);
  try {
    var stored = JSON.parse(localStorage.getItem('ts-recipes') || 'null');
    if (Array.isArray(stored)) savedSet = new Set(stored);
  } catch (e) {}

  var activeFilter = 'all', openRecipeId = 'r1';
  var recipeListEl = document.getElementById('recipeList');
  var savedCountEl = document.getElementById('savedCount');

  function persistRecipes() {
    try { localStorage.setItem('ts-recipes', JSON.stringify(Array.from(savedSet))); } catch (e) {}
  }

  function renderRecipes() {
    if (!recipeListEl) return;
    if (savedCountEl) savedCountEl.textContent = savedSet.size + ' saved';
    var filtered = recipes.filter(function (r) {
      if (activeFilter === 'quick') return r.quick;
      if (activeFilter === 'saved') return savedSet.has(r.id);
      return true;
    });
    recipeListEl.innerHTML = '';
    if (!filtered.length) {
      recipeListEl.innerHTML = '<div class="recipe-empty">No saved recipes yet — star one to bookmark it.</div>';
      return;
    }
    filtered.forEach(function (r) {
      var isSaved = savedSet.has(r.id);
      var card = document.createElement('div');
      card.className = 'recipe-card';
      card.innerHTML =
        '<div class="recipe-top">' +
          '<button type="button" class="recipe-name-btn" data-expand="' + r.id + '">' +
            '<strong>' + r.name + '</strong>' +
            '<span>' + r.time + ' min · Click to ' + (openRecipeId === r.id ? 'hide' : 'view') + ' steps</span>' +
          '</button>' +
          '<button type="button" class="fav-btn' + (isSaved ? ' is-saved' : '') + '" data-fav="' + r.id + '" aria-label="Save recipe">' + (isSaved ? '★' : '☆') + '</button>' +
        '</div>' +
        (openRecipeId === r.id ? '<div class="recipe-steps">' + r.steps + '</div>' : '');
      recipeListEl.appendChild(card);
    });

    recipeListEl.querySelectorAll('[data-expand]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        sfxClick();
        var id = btn.getAttribute('data-expand');
        openRecipeId = openRecipeId === id ? null : id;
        renderRecipes();
      });
    });
    recipeListEl.querySelectorAll('[data-fav]').forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        sfxChime();
        var id = btn.getAttribute('data-fav');
        if (savedSet.has(id)) savedSet.delete(id);
        else { savedSet.add(id); triggerBurst(e.clientX, e.clientY, 14); }
        persistRecipes();
        renderRecipes();
      });
    });
  }

  document.querySelectorAll('[data-filter]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      sfxClick();
      activeFilter = btn.getAttribute('data-filter');
      document.querySelectorAll('[data-filter]').forEach(function (b) { b.classList.toggle('is-active', b === btn); });
      renderRecipes();
    });
  });
  renderRecipes();

  /* contact finale topographic ribbon canvas */
  var contactCanvas = document.getElementById('contactCanvas');
  var contactSec = document.getElementById('contact');
  if (contactCanvas && contactCanvas.getContext && contactSec) {
    var cCtx = contactCanvas.getContext('2d');
    var cDpr = Math.min(window.devicePixelRatio || 1, 2);
    var cw = 800, ch = 600, cTick = 0;
    var cPtr = { x: -9999, y: -9999, active: false };

    function resizeContactCanvas() {
      var rect = contactSec.getBoundingClientRect();
      cw = Math.max(300, rect.width);
      ch = Math.max(400, rect.height);
      contactCanvas.width = Math.floor(cw * cDpr);
      contactCanvas.height = Math.floor(ch * cDpr);
      cCtx.setTransform(cDpr, 0, 0, cDpr, 0, 0);
    }
    resizeContactCanvas();
    window.addEventListener('resize', resizeContactCanvas);

    contactSec.addEventListener('pointermove', function (e) {
      var rect = contactCanvas.getBoundingClientRect();
      cPtr.x = e.clientX - rect.left;
      cPtr.y = e.clientY - rect.top;
      cPtr.active = true;
    }, { passive: true });
    contactSec.addEventListener('pointerleave', function () { cPtr.active = false; });

    function renderContactWaves() {
      cTick += 0.012;
      cCtx.clearRect(0, 0, cw, ch);
      var pal = getThemePalette();
      var ribbonCount = 9;
      for (var i = 0; i < ribbonCount; i++) {
        var baseY = ch * (0.16 + (i / (ribbonCount - 1)) * 0.72);
        var isAccentRibbon = i === 4;
        cCtx.beginPath();
        cCtx.lineWidth = isAccentRibbon ? 1.5 : 1;
        cCtx.strokeStyle = isAccentRibbon ? pal.waveAccent : pal.wave;

        for (var x = 0; x <= cw + 24; x += 24) {
          var wave = Math.sin(x * 0.0048 + cTick + i * 0.65) * 18 + Math.cos(x * 0.009 - cTick * 0.8 + i) * 8;
          var y = baseY + wave;
          if (!reduced && cPtr.active) {
            var d = Math.hypot(x - cPtr.x, y - cPtr.y);
            if (d < 220) {
              var pull = (1 - d / 220);
              y += (cPtr.y - y) * pull * pull * 0.36;
            }
          }
          if (x === 0) cCtx.moveTo(x, y);
          else cCtx.lineTo(x, y);
        }
        cCtx.stroke();
      }
      if (!reduced) requestAnimationFrame(renderContactWaves);
    }
    renderContactWaves();
  }

  /* whatsapp & contact form */
  var waDirectBtn = document.getElementById('waDirectBtn');
  var waCardLink = document.getElementById('waCardLink');
  if (waDirectBtn) {
    waDirectBtn.addEventListener('click', function () {
      sfxChime();
      window.open(buildWhatsAppUrl(), '_blank', 'noopener');
    });
  }
  if (waCardLink) {
    waCardLink.href = buildWhatsAppUrl();
    waCardLink.target = '_blank';
    waCardLink.rel = 'noopener';
  }

  var contactForm = document.getElementById('contactForm');
  var cfWhatsappBtn = document.getElementById('cfWhatsappBtn');

  if (cfWhatsappBtn) {
    cfWhatsappBtn.addEventListener('click', function () {
      var name = (document.getElementById('cfName').value || '').trim();
      var msg = (document.getElementById('cfMessage').value || '').trim();
      var composed = msg
        ? 'Hi Tushar' + (name ? ', I am ' + name : '') + '. ' + msg
        : 'Hi Tushar, I saw your portfolio and would love to connect.';
      sfxChime();
      window.open(buildWhatsAppUrl(composed), '_blank', 'noopener');
    });
  }

  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = (document.getElementById('cfName').value || '').trim();
      var email = (document.getElementById('cfEmail').value || '').trim();
      var msg = (document.getElementById('cfMessage').value || '').trim();

      if (CONFIG.formspreeEndpoint) {
        fetch(CONFIG.formspreeEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ name: name, email: email, message: msg })
        }).then(function (r) {
          if (!r.ok) throw new Error();
          sfxChime();
          triggerBurst(window.innerWidth / 2, window.innerHeight * 0.6, 30);
          showToast('Message sent! I will get back to you soon.');
          contactForm.reset();
        }).catch(function () {
          showToast('Could not submit — opening email draft instead.');
          location.href = 'mailto:' + CONFIG.email + '?subject=' + encodeURIComponent('Portfolio inquiry from ' + name) + '&body=' + encodeURIComponent(msg + '\n\nReply to: ' + email);
        });
      } else {
        sfxChime();
        showToast('Opening your email client...');
        location.href = 'mailto:' + CONFIG.email + '?subject=' + encodeURIComponent('Portfolio inquiry from ' + name) + '&body=' + encodeURIComponent(msg + '\n\nReply to: ' + email);
      }
    });
  }

  /* copy to clipboard */
  function copyText(text, label, ev) {
    var done = function () {
      sfxChime();
      showToast(label);
      var x = ev && ev.clientX > 0 ? ev.clientX : window.innerWidth / 2;
      var y = ev && ev.clientY > 0 ? ev.clientY : window.innerHeight * 0.7;
      triggerBurst(x, y, 26);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done);
    } else {
      var ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); done(); } catch (e) {}
      ta.remove();
    }
  }
  document.querySelectorAll('[data-copy]').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      copyText(btn.getAttribute('data-copy'), btn.getAttribute('data-copy-label') || 'Copied!', e);
    });
  });

  /* command palette */
  var cmdBackdrop = document.getElementById('cmdBackdrop');
  var cmdInput = document.getElementById('cmdInput');
  var cmdList = document.getElementById('cmdList');
  var cmdTrigger = document.getElementById('cmdTrigger');
  var cmdKeyHint = document.getElementById('cmdKeyHint');
  if (cmdKeyHint && !/Mac|iPhone|iPad/i.test(navigator.platform || '')) cmdKeyHint.textContent = 'Ctrl K';

  var paletteActions = [
    { label: 'Preview / Download Resume (PDF)', hint: 'CV', run: openResume },
    { label: 'Chat directly on WhatsApp (+91 81123 60944)', hint: 'WA', run: function () { window.open(buildWhatsAppUrl(), '_blank', 'noopener'); } },
    { label: 'Theme: Stone Paper', hint: '01', run: function () { setTheme('stone'); } },
    { label: 'Theme: Dark Carbon', hint: '02', run: function () { setTheme('carbon'); } },
    { label: 'Theme: Midnight Slate', hint: '03', run: function () { setTheme('midnight'); } },
    { label: 'Theme: Forest Pine', hint: '04', run: function () { setTheme('forest'); } },
    { label: 'Theme: Warm Sand', hint: '05', run: function () { setTheme('sand'); } },
    { label: 'Jump to About & Interactive Terminal', hint: '01', run: function () { location.hash = '#about'; } },
    { label: 'Jump to 3D Tech Sphere & MERN Flow', hint: '02', run: function () { location.hash = '#stack'; } },
    { label: 'Jump to Interactive Project Demos', hint: '03', run: function () { location.hash = '#work'; } },
    { label: 'Jump to Education & Certifications', hint: '04', run: function () { location.hash = '#background'; } },
    { label: 'Jump to Contact & Message Form', hint: '05', run: function () { location.hash = '#contact'; } },
    { label: 'Toggle Tactile UI Sound Effects', hint: 'SFX', run: function () { if (soundBtn) soundBtn.click(); } },
    { label: 'Copy Email (tushrrxx@gmail.com)', hint: 'COPY', run: function () { copyText(CONFIG.email, 'Email copied to clipboard'); } },
    { label: 'Open GitHub Profile (tushrx07)', hint: 'EXT', run: function () { window.open('https://github.com/tushrx07', '_blank', 'noopener'); } },
    { label: 'Open LinkedIn Profile', hint: 'EXT', run: function () { window.open('https://www.linkedin.com/in/tushar-singh-lucknow', '_blank', 'noopener'); } }
  ];

  var selectedIdx = 0, filteredActions = paletteActions.slice();

  function renderPalette() {
    if (!cmdList) return;
    var q = (cmdInput.value || '').trim().toLowerCase();
    filteredActions = paletteActions.filter(function (a) {
      return !q || a.label.toLowerCase().indexOf(q) !== -1 || a.hint.toLowerCase().indexOf(q) !== -1;
    });
    selectedIdx = Math.min(selectedIdx, Math.max(0, filteredActions.length - 1));
    cmdList.innerHTML = '';
    filteredActions.forEach(function (action, idx) {
      var li = document.createElement('li');
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'cmd-item' + (idx === selectedIdx ? ' is-selected' : '');
      btn.innerHTML = '<span>' + action.label + '</span><span>' + action.hint + '</span>';
      btn.addEventListener('click', function () { sfxClick(); closePalette(); action.run(); });
      li.appendChild(btn);
      cmdList.appendChild(li);
    });
  }

  function openPalette() {
    if (!cmdBackdrop) return;
    sfxClick();
    cmdBackdrop.hidden = false;
    cmdInput.value = '';
    selectedIdx = 0;
    renderPalette();
    setTimeout(function () { cmdInput.focus(); }, 20);
  }
  function closePalette() { if (cmdBackdrop) cmdBackdrop.hidden = true; }

  if (cmdTrigger) cmdTrigger.addEventListener('click', openPalette);
  if (cmdBackdrop) cmdBackdrop.addEventListener('click', function (e) { if (e.target === cmdBackdrop) closePalette(); });
  if (cmdInput) {
    cmdInput.addEventListener('input', function () { selectedIdx = 0; renderPalette(); });
    cmdInput.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown') { e.preventDefault(); selectedIdx = (selectedIdx + 1) % Math.max(1, filteredActions.length); renderPalette(); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); selectedIdx = (selectedIdx - 1 + filteredActions.length) % Math.max(1, filteredActions.length); renderPalette(); }
      else if (e.key === 'Enter' && filteredActions[selectedIdx]) { e.preventDefault(); sfxClick(); closePalette(); filteredActions[selectedIdx].run(); }
    });
  }

  window.addEventListener('keydown', function (e) {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (cmdBackdrop && cmdBackdrop.hidden) openPalette();
      else closePalette();
    } else if (e.key === 'Escape') {
      closePalette();
      closeCase();
      closeResume();
      setMobileMenu(false);
    }
  });

  var yearEl = document.getElementById('footerYear');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
