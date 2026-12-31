(() => {
  'use strict';

  /* =========================================================
     1. ELEMEN DOM
     ========================================================= */
  const skyCanvas = document.getElementById('skyCanvas');
  const ctx = skyCanvas.getContext('2d');
  const heartsContainer = document.getElementById('heartsContainer');

  const openingPage = document.getElementById('openingPage');
  const openSurpriseBtn = document.getElementById('openSurpriseBtn');
  const surpriseContent = document.getElementById('surpriseContent');

  const daysEl = document.getElementById('days');
  const hoursEl = document.getElementById('hours');
  const minutesEl = document.getElementById('minutes');
  const secondsEl = document.getElementById('seconds');
  const countdownGrid = document.getElementById('countdownGrid');
  const countdownCaption = document.getElementById('countdownCaption');
  const newYearReached = document.getElementById('newYearReached');

  const musicPlayerEl = document.getElementById('musicPlayer');
  const bgAudio = document.getElementById('bgAudio');
  const playPauseBtn = document.getElementById('playPauseBtn');
  const playPauseIcon = document.getElementById('playPauseIcon');
  const playPauseLabel = document.getElementById('playPauseLabel');
  const musicToggle = document.getElementById('musicToggle');
  const musicLabel = document.getElementById('musicLabel');
  const volumeSlider = document.getElementById('volumeSlider');
  const volumeValue = document.getElementById('volumeValue');
  const audioStatus = document.getElementById('audioStatus');

  const envelopeBtn = document.getElementById('envelopeBtn');
  const envelopeInstruction = document.getElementById('envelopeInstruction');
  const letterCard = document.getElementById('letterCard');

  const lastMessageBtn = document.getElementById('lastMessageBtn');
  const finaleOverlay = document.getElementById('finaleOverlay');
  const closeFinaleBtn = document.getElementById('closeFinaleBtn');
  const celebrateAgainBtn = document.getElementById('celebrateAgainBtn');

  /* =========================================================
     2. HITUNG MUNDUR TAHUN BARU 2027
     ========================================================= */
  const targetNewYear = new Date('2027-01-01T00:00:00').getTime();

  function padZero(num) {
    return String(num).padStart(2, '0');
  }

  function updateCountdown() {
    const now = Date.now();
    const diff = targetNewYear - now;

    if (diff <= 0) {
      countdownGrid.classList.add('hidden');
      countdownCaption.classList.add('hidden');
      newYearReached.classList.remove('hidden');
      return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    daysEl.textContent = padZero(days);
    hoursEl.textContent = padZero(hours);
    minutesEl.textContent = padZero(minutes);
    secondsEl.textContent = padZero(seconds);
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);

  /* =========================================================
     3. LANGIT MALAM, BINTANG BERKELAP-KELIP & KEMBANG API
     ========================================================= */
  let width = 0;
  let height = 0;
  const stars = [];
  const rockets = [];
  const particles = [];

  const fireworkColors = [
    '#ff5e99', // pink romantis
    '#ff9ec4', // pink lembut
    '#f5d061', // emas hangat
    '#d4af37', // emas klasik
    '#c084fc', // ungu lavender
    '#ffffff'  // kilau putih
  ];

  function resizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    skyCanvas.width = width * dpr;
    skyCanvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    initStars();
  }

  function initStars() {
    stars.length = 0;
    const count = Math.min(180, Math.floor((width * height) / 7500));
    for (let i = 0; i < count; i++) {
      stars.push({
        x: Math.random() * width,
        y: Math.random() * height * 0.85,
        radius: Math.random() * 1.7 + 0.4,
        alpha: Math.random(),
        speed: Math.random() * 0.02 + 0.005,
        phase: Math.random() * Math.PI * 2,
        tint: Math.random() > 0.78 ? '#f5d061' : Math.random() > 0.5 ? '#ffd6e8' : '#ffffff'
      });
    }
  }

  function launchRocket(targetX, targetY, shape = 'circle') {
    const startX = width * (0.2 + Math.random() * 0.6);
    const tx = typeof targetX === 'number' ? targetX : width * (0.12 + Math.random() * 0.76);
    const ty = typeof targetY === 'number' ? targetY : height * (0.12 + Math.random() * 0.38);
    const angle = Math.atan2(ty - height, tx - startX);
    const speed = 9 + Math.random() * 3.5;

    rockets.push({
      x: startX,
      y: height,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      targetY: ty,
      shape,
      color: shape === 'heart'
        ? '#ff5e99'
        : fireworkColors[Math.floor(Math.random() * fireworkColors.length)],
      trail: []
    });
  }

  function explodeFirework(x, y, baseColor, shape = 'circle') {
    if (shape === 'heart') {
      const heartPoints = 64;
      const heartScale = 0.27;
      for (let i = 0; i < heartPoints; i++) {
        const t = (Math.PI * 2 * i) / heartPoints;
        const hx = 16 * Math.pow(Math.sin(t), 3);
        const hy = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
        const jitter = 0.94 + Math.random() * 0.12;

        particles.push({
          x,
          y,
          vx: hx * heartScale * jitter,
          vy: hy * heartScale * jitter,
          alpha: 1,
          decay: 0.0085 + Math.random() * 0.005,
          size: 2.1 + Math.random() * 1.4,
          color: i % 4 === 0 ? '#ff9ec4' : '#ff5e99',
          gravity: 0.018
        });
      }
      return;
    }

    const count = 48 + Math.floor(Math.random() * 28);
    const secondaryColor = fireworkColors[Math.floor(Math.random() * fireworkColors.length)];

    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.25;
      const speed = 1.6 + Math.random() * 4.6;
      particles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        alpha: 1,
        decay: 0.011 + Math.random() * 0.012,
        size: 1.6 + Math.random() * 2.1,
        color: i % 3 === 0 ? secondaryColor : baseColor,
        gravity: 0.045
      });
    }
  }

  function triggerFireworkBurst(amount = 4) {
    for (let i = 0; i < amount; i++) {
      setTimeout(() => {
        launchRocket();
      }, i * 240);
    }
  }

  function animateSky() {
    // Jejak lembut agar kembang api terlihat bercahaya
    ctx.fillStyle = 'rgba(7, 5, 12, 0.22)';
    ctx.fillRect(0, 0, width, height);

    const time = Date.now() * 0.002;

    // Gambar bintang berkelap-kelip
    for (let i = 0; i < stars.length; i++) {
      const s = stars[i];
      const twinkle = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(time * (s.speed * 40) + s.phase));
      ctx.save();
      ctx.globalAlpha = twinkle;
      ctx.fillStyle = s.tint;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // Update roket kembang api
    for (let i = rockets.length - 1; i >= 0; i--) {
      const r = rockets[i];
      r.trail.push({ x: r.x, y: r.y });
      if (r.trail.length > 7) r.trail.shift();

      r.x += r.vx;
      r.y += r.vy;
      r.vy += 0.04;

      // Gambar jejak roket
      for (let t = 0; t < r.trail.length; t++) {
        const pt = r.trail[t];
        ctx.save();
        ctx.globalAlpha = (t + 1) / r.trail.length * 0.6;
        ctx.fillStyle = r.color;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 1.8, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      if (r.y <= r.targetY || r.vy >= 0) {
        explodeFirework(r.x, r.y, r.color, r.shape);
        rockets.splice(i, 1);
      }
    }

    // Update partikel ledakan
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.vx *= 0.985;
      p.vy *= 0.985;
      p.vy += p.gravity;
      p.x += p.vx;
      p.y += p.vy;
      p.alpha -= p.decay;

      if (p.alpha <= 0) {
        particles.splice(i, 1);
        continue;
      }

      ctx.save();
      ctx.globalAlpha = p.alpha;
      ctx.fillStyle = p.color;
      ctx.shadowBlur = 10;
      ctx.shadowColor = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    requestAnimationFrame(animateSky);
  }

  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);
  animateSky();

  // Peluncuran kembang api otomatis
  setTimeout(() => launchRocket(), 500);
  setInterval(() => {
    if (document.visibilityState === 'visible') {
      launchRocket();
      if (Math.random() > 0.55) {
        setTimeout(() => launchRocket(), 320);
      }
    }
  }, 1900);

  // Klik/tap di langit untuk meluncurkan kembang api di posisi tersebut
  skyCanvas.addEventListener('pointerdown', (e) => {
    launchRocket(e.clientX, e.clientY);
  });

  /* =========================================================
     4. ANIMASI HATI KECIL BERJATUHAN
     ========================================================= */
  const heartSymbols = ['❤️', '💖', '💗', '💕'];

  function spawnFallingHeart() {
    if (document.visibilityState !== 'visible') return;
    const heart = document.createElement('span');
    heart.className = 'falling-heart';
    heart.textContent = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];

    const startLeft = Math.random() * 100;
    const size = 11 + Math.random() * 13;
    const duration = 6.5 + Math.random() * 5.5;
    const drift = (Math.random() - 0.5) * 90;
    const rotation = (Math.random() - 0.5) * 240;

    heart.style.left = `${startLeft}vw`;
    heart.style.fontSize = `${size}px`;
    heart.style.animationDuration = `${duration}s`;
    heart.style.setProperty('--drift', `${drift}px`);
    heart.style.setProperty('--rot', `${rotation}deg`);

    heartsContainer.appendChild(heart);

    setTimeout(() => {
      heart.remove();
    }, duration * 1000 + 200);
  }

  setInterval(spawnFallingHeart, 650);

  /* =========================================================
     5. PEMUTAR MUSIK (THE NIGHT IS STILL YOUNG - NICKI MINAJ)
     ========================================================= */
  class SongPlayer {
    constructor(audioEl) {
      this.audio = audioEl;
      this.isOn = false;
      this.isPlaying = false;
      this.audio.volume = Number(volumeSlider.value);

      this.audio.addEventListener('play', () => {
        this.isPlaying = true;
        this.isOn = true;
        this.syncUI();
      });

      this.audio.addEventListener('pause', () => {
        this.isPlaying = false;
        this.syncUI();
      });

      this.audio.addEventListener('error', () => {
        this.isPlaying = false;
        this.syncUI();
        audioStatus.textContent =
          'Letakkan file "the-night-is-still-young.mp3" di folder proyek agar lagu dapat diputar.';
        audioStatus.classList.remove('hidden');
      });
    }

    async start() {
      try {
        audioStatus.classList.add('hidden');
        this.isOn = true;
        await this.audio.play();
      } catch (err) {
        this.isPlaying = false;
        this.syncUI();
        if (this.audio.error) {
          audioStatus.textContent =
            'File "the-night-is-still-young.mp3" belum ditemukan di folder proyek.';
          audioStatus.classList.remove('hidden');
        }
      }
    }

    pause() {
      this.audio.pause();
    }

    stop() {
      this.isOn = false;
      this.audio.pause();
      this.audio.currentTime = 0;
      this.syncUI();
    }

    togglePlayPause() {
      if (this.isPlaying) {
        this.pause();
      } else {
        this.start();
      }
    }

    toggleOnOff() {
      if (this.isOn) {
        this.stop();
      } else {
        this.start();
      }
    }

    setVolume(val) {
      const vol = Math.max(0, Math.min(1, Number(val)));
      this.audio.volume = vol;
      volumeValue.textContent = `${Math.round(vol * 100)}%`;
    }

    syncUI() {
      musicPlayerEl.classList.toggle('is-playing', this.isPlaying);
      musicToggle.classList.toggle('is-on', this.isOn);
      musicToggle.setAttribute('aria-pressed', String(this.isOn));
      musicLabel.textContent = this.isOn ? 'Musik: ON' : 'Musik: OFF';
      playPauseIcon.textContent = this.isPlaying ? '⏸' : '▶';
      playPauseLabel.textContent = this.isPlaying ? 'Pause' : 'Play';
    }
  }

  const musicPlayer = new SongPlayer(bgAudio);

  playPauseBtn.addEventListener('click', () => {
    musicPlayer.togglePlayPause();
  });

  musicToggle.addEventListener('click', () => {
    musicPlayer.toggleOnOff();
  });

  volumeSlider.addEventListener('input', (e) => {
    musicPlayer.setVolume(e.target.value);
  });

  /* =========================================================
     6. TRANSISI HALAMAN PEMBUKA KE KONTEN KEJUTAN
     ========================================================= */
  let surpriseOpened = false;

  openSurpriseBtn.addEventListener('click', () => {
    if (surpriseOpened) return;
    surpriseOpened = true;

    // Mulai musik romantis setelah interaksi tombol (memenuhi aturan browser)
    if (!musicPlayer.isPlaying) {
      musicPlayer.start();
    }

    triggerFireworkBurst(5);
    openingPage.classList.add('fade-out');

    setTimeout(() => {
      openingPage.classList.add('hidden');
      surpriseContent.classList.remove('hidden');
      surpriseContent.setAttribute('aria-hidden', 'false');

      requestAnimationFrame(() => {
        surpriseContent.classList.add('visible');
        observeScrollReveals();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }, 700);
  });

  /* =========================================================
     7. ANIMASI REVEAL SAAT SCROLL
     ========================================================= */
  function observeScrollReveals() {
    const items = document.querySelectorAll('.reveal-on-scroll');
    if (!('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    items.forEach((el) => observer.observe(el));
  }

  /* =========================================================
     8. AMPLOP DIGITAL & SURAT ROMANTIS
     ========================================================= */
  let letterOpened = false;

  envelopeBtn.addEventListener('click', () => {
    if (!letterOpened) {
      letterOpened = true;
      envelopeBtn.classList.add('opened');
      envelopeBtn.setAttribute('aria-expanded', 'true');
      envelopeInstruction.textContent = '✨ Surat terbuka — baca pelan-pelan ya, Nayara ❤️';

      letterCard.classList.remove('hidden');
      letterCard.setAttribute('aria-hidden', 'false');

      requestAnimationFrame(() => {
        letterCard.classList.add('open');
      });

      triggerFireworkBurst(3);

      setTimeout(() => {
        letterCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }, 380);
    } else {
      letterCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  });

  /* =========================================================
     9. KEJUTAN TERAKHIR
     ========================================================= */
  function openFinale() {
    finaleOverlay.classList.remove('hidden');
    finaleOverlay.setAttribute('aria-hidden', 'false');
    requestAnimationFrame(() => {
      finaleOverlay.classList.add('show');
    });
    triggerFireworkBurst(6);
  }

  function closeFinale() {
    finaleOverlay.classList.remove('show');
    finaleOverlay.setAttribute('aria-hidden', 'true');
    setTimeout(() => {
      finaleOverlay.classList.add('hidden');
    }, 550);
  }

  lastMessageBtn.addEventListener('click', openFinale);
  closeFinaleBtn.addEventListener('click', closeFinale);

  finaleOverlay.addEventListener('click', (e) => {
    if (e.target.classList.contains('finale-backdrop')) {
      closeFinale();
    }
  });

  let celebrateTimer = null;
  celebrateAgainBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    // Luncurkan kembang api ke area kiri, kanan, dan atas agar terlihat jelas di sekitar kartu
    const targets = [
      [width * 0.15, height * 0.22],
      [width * 0.85, height * 0.22],
      [width * 0.22, height * 0.14],
      [width * 0.78, height * 0.14],
      [width * 0.12, height * 0.42],
      [width * 0.88, height * 0.42],
      [width * 0.5, height * 0.12]
    ];
    targets.forEach(([tx, ty], idx) => {
      setTimeout(() => launchRocket(tx, ty, 'heart'), idx * 180);
    });

    for (let i = 0; i < 10; i++) {
      setTimeout(spawnFallingHeart, i * 100);
    }

    celebrateAgainBtn.textContent = '🎆 Kembang Api Diluncurkan! ✨';
    clearTimeout(celebrateTimer);
    celebrateTimer = setTimeout(() => {
      celebrateAgainBtn.textContent = 'Rayakan Lagi dengan Kembang Api 🎆';
    }, 1500);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !finaleOverlay.classList.contains('hidden')) {
      closeFinale();
    }
  });
})();
