:root {
  --bg-black: #07050c;
  --bg-deep-purple: #160a26;
  --bg-plum: #2a103d;
  --pink-primary: #ff5e99;
  --pink-soft: #ff9ec4;
  --purple-accent: #a855f7;
  --gold-primary: #f5d061;
  --gold-rich: #d4af37;
  --text-main: #fdf4f8;
  --text-muted: #d8c7d6;
  --glass-bg: rgba(20, 10, 32, 0.58);
  --glass-border: rgba(255, 158, 196, 0.24);
  --font-display: 'Cormorant Garamond', Georgia, serif;
  --font-script: 'Great Vibes', cursive;
  --font-body: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
}

*,
*::before,
*::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

html {
  scroll-behavior: smooth;
}

body {
  min-height: 100vh;
  background: radial-gradient(circle at 50% 15%, var(--bg-plum) 0%, var(--bg-deep-purple) 45%, var(--bg-black) 100%);
  color: var(--text-main);
  font-family: var(--font-body);
  overflow-x: hidden;
  line-height: 1.7;
  -webkit-font-smoothing: antialiased;
}

/* Lapisan Latar Belakang */
#skyCanvas {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  z-index: 0;
  pointer-events: auto;
}

.nyc-skyline-wrap {
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  height: clamp(200px, 34vh, 360px);
  z-index: 1;
  pointer-events: none;
  overflow: hidden;
}

.nyc-horizon-glow {
  position: absolute;
  left: 50%;
  bottom: -40px;
  transform: translateX(-50%);
  width: 120%;
  height: 180px;
  background: radial-gradient(
    ellipse at center,
    rgba(255, 94, 153, 0.24) 0%,
    rgba(168, 85, 247, 0.16) 45%,
    transparent 75%
  );
  filter: blur(28px);
}

.nyc-skyline {
  position: absolute;
  left: 0;
  bottom: 0;
  width: 100%;
  height: 100%;
  display: block;
}

.nyc-windows rect {
  animation: windowTwinkle 3.8s ease-in-out infinite alternate;
}

.nyc-windows rect:nth-child(odd) {
  animation-delay: 1.4s;
}

@keyframes windowTwinkle {
  0% { opacity: 0.4; }
  100% { opacity: 0.92; }
}

/* Karakter Pasangan Cewe & Cowo */
.couple-characters {
  position: fixed;
  left: 28px;
  bottom: 0;
  width: 170px;
  z-index: 3;
  pointer-events: none;
  filter: drop-shadow(0 0 18px rgba(255, 94, 153, 0.35));
  animation: coupleSway 4.5s ease-in-out infinite;
}

.couple-characters svg {
  display: block;
  width: 100%;
  height: auto;
}

.couple-heart {
  transform-origin: 90px 42px;
  animation: coupleHeartBeat 1.8s ease-in-out infinite;
  filter: drop-shadow(0 0 10px rgba(255, 94, 153, 0.9));
}

@keyframes coupleSway {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-4px); }
}

@keyframes coupleHeartBeat {
  0%, 100% { transform: scale(1) translateY(0); opacity: 0.9; }
  50% { transform: scale(1.18) translateY(-3px); opacity: 1; }
}

@media (max-width: 600px) {
  .couple-characters {
    left: 10px;
    width: 112px;
    opacity: 0.92;
  }
}

#heartsContainer {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  z-index: 2;
  pointer-events: none;
  overflow: hidden;
}

.ambient-glow {
  position: fixed;
  border-radius: 50%;
  filter: blur(110px);
  opacity: 0.28;
  pointer-events: none;
  z-index: 0;
}

.glow-pink {
  width: 380px;
  height: 380px;
  background: var(--pink-primary);
  top: -100px;
  right: -80px;
}

.glow-purple {
  width: 440px;
  height: 440px;
  background: var(--purple-accent);
  bottom: -140px;
  left: -120px;
}

.glow-gold {
  width: 280px;
  height: 280px;
  background: var(--gold-primary);
  top: 45%;
  left: 50%;
  transform: translate(-50%, -50%);
  opacity: 0.12;
}

/* Utilitas */
.hidden {
  display: none !important;
}

.glass-panel {
  background: var(--glass-bg);
  backdrop-filter: blur(18px);
  -webkit-backdrop-filter: blur(18px);
  border: 1px solid var(--glass-border);
  box-shadow:
    0 20px 60px rgba(0, 0, 0, 0.55),
    0 0 40px rgba(255, 94, 153, 0.12),
    inset 0 1px 0 rgba(255, 255, 255, 0.12);
}

/* Pemutar Musik Aesthetic */
.music-player {
  position: fixed;
  top: 16px;
  right: 16px;
  z-index: 50;
  width: 290px;
  padding: 14px 16px;
  border-radius: 20px;
  border: 1px solid rgba(255, 94, 153, 0.42);
  background: linear-gradient(145deg, rgba(30, 11, 48, 0.84), rgba(14, 7, 24, 0.88));
  box-shadow:
    0 14px 36px rgba(0, 0, 0, 0.55),
    0 0 22px rgba(255, 94, 153, 0.2),
    0 0 28px rgba(168, 85, 247, 0.18);
  transition: border-color 0.35s ease, box-shadow 0.35s ease, transform 0.35s ease;
}

.music-player.is-playing {
  border-color: rgba(255, 94, 153, 0.78);
  box-shadow:
    0 18px 44px rgba(0, 0, 0, 0.6),
    0 0 32px rgba(255, 94, 153, 0.42),
    0 0 42px rgba(168, 85, 247, 0.36);
}

.player-top {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 12px;
}

.player-art {
  flex-shrink: 0;
}

.vinyl-disc {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: conic-gradient(from 0deg, #ff5e99, #2a103d, #f5d061, #a855f7, #ff5e99);
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 0 14px rgba(255, 94, 153, 0.4);
  animation: spinDisc 5s linear infinite;
  animation-play-state: paused;
}

.music-player.is-playing .vinyl-disc {
  animation-play-state: running;
}

.vinyl-center {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: #12081c;
  border: 2px solid var(--gold-primary);
}

@keyframes spinDisc {
  to { transform: rotate(360deg); }
}

.player-meta {
  flex: 1;
  min-width: 0;
}

.track-title {
  font-size: 0.86rem;
  font-weight: 600;
  color: #fff;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.track-artist {
  font-size: 0.74rem;
  color: var(--pink-soft);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.player-status {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin-top: 2px;
  font-size: 0.68rem;
  color: var(--text-muted);
  letter-spacing: 0.02em;
}

.status-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: rgba(255, 158, 196, 0.45);
  transition: background 0.3s ease, box-shadow 0.3s ease;
}

.music-player.is-playing .player-status {
  color: #ffd6e8;
}

.music-player.is-playing .status-dot {
  background: var(--pink-primary);
  box-shadow: 0 0 10px var(--pink-primary), 0 0 16px var(--purple-accent);
  animation: statusPulse 1.2s ease-in-out infinite;
}

@keyframes statusPulse {
  0%, 100% { transform: scale(1); opacity: 0.85; }
  50% { transform: scale(1.3); opacity: 1; }
}

/* Animasi Equalizer */
.equalizer {
  display: flex;
  align-items: flex-end;
  gap: 3px;
  height: 20px;
  padding-bottom: 2px;
}

.equalizer span {
  width: 3px;
  height: 5px;
  border-radius: 3px;
  background: linear-gradient(180deg, var(--gold-primary), var(--pink-primary));
  transition: height 0.25s ease;
}

.music-player.is-playing .equalizer span {
  animation: eqDance 0.85s ease-in-out infinite;
}

.music-player.is-playing .equalizer span:nth-child(1) { animation-delay: 0s; }
.music-player.is-playing .equalizer span:nth-child(2) { animation-delay: 0.18s; }
.music-player.is-playing .equalizer span:nth-child(3) { animation-delay: 0.34s; }
.music-player.is-playing .equalizer span:nth-child(4) { animation-delay: 0.12s; }
.music-player.is-playing .equalizer span:nth-child(5) { animation-delay: 0.28s; }

@keyframes eqDance {
  0%, 100% { height: 4px; }
  50% { height: 19px; }
}

/* Tombol Play/Pause & ON/OFF */
.player-controls {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
  margin-bottom: 10px;
}

.player-ctrl-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 7px 10px;
  border-radius: 999px;
  border: 1px solid rgba(255, 158, 196, 0.28);
  background: rgba(255, 255, 255, 0.06);
  color: var(--text-main);
  font-family: var(--font-body);
  font-size: 0.78rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.25s ease;
}

.player-ctrl-btn:hover {
  border-color: var(--pink-soft);
  background: rgba(255, 94, 153, 0.18);
}

.play-btn {
  background: linear-gradient(135deg, rgba(255, 94, 153, 0.38), rgba(168, 85, 247, 0.38));
  border-color: rgba(255, 94, 153, 0.55);
  box-shadow: 0 0 14px rgba(255, 94, 153, 0.25);
}

.play-btn.is-active {
  background: linear-gradient(135deg, var(--pink-primary), var(--purple-accent));
  border-color: rgba(255, 255, 255, 0.45);
  color: #fff;
  box-shadow: 0 0 20px rgba(255, 94, 153, 0.55), 0 0 26px rgba(168, 85, 247, 0.4);
}

.pause-btn.is-active {
  border-color: var(--purple-accent);
  background: rgba(168, 85, 247, 0.24);
  color: #f3e8ff;
  box-shadow: 0 0 14px rgba(168, 85, 247, 0.35);
}

/* Kontrol Volume */
.player-volume {
  display: flex;
  align-items: center;
  gap: 8px;
}

.volume-icon {
  font-size: 0.85rem;
  line-height: 1;
}

.volume-slider {
  -webkit-appearance: none;
  appearance: none;
  flex: 1;
  height: 4px;
  border-radius: 999px;
  background: linear-gradient(90deg, var(--pink-primary), var(--gold-primary));
  outline: none;
  cursor: pointer;
}

.volume-slider::-webkit-slider-thumb {
  -webkit-appearance: none;
  appearance: none;
  width: 13px;
  height: 13px;
  border-radius: 50%;
  background: #fff;
  border: 2px solid var(--pink-primary);
  box-shadow: 0 0 8px rgba(255, 94, 153, 0.7);
  cursor: pointer;
}

.volume-slider::-moz-range-thumb {
  width: 13px;
  height: 13px;
  border-radius: 50%;
  background: #fff;
  border: 2px solid var(--pink-primary);
  box-shadow: 0 0 8px rgba(255, 94, 153, 0.7);
  cursor: pointer;
}

.volume-value {
  font-size: 0.72rem;
  color: var(--text-muted);
  min-width: 32px;
  text-align: right;
}

.audio-status {
  margin-top: 8px;
  font-size: 0.72rem;
  color: var(--gold-primary);
  line-height: 1.4;
}

/* HALAMAN PEMBUKA */
.opening-section {
  position: relative;
  z-index: 5;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px 16px;
  transition: opacity 0.8s ease, transform 0.8s ease;
}

.opening-section.fade-out {
  opacity: 0;
  transform: scale(0.96);
  pointer-events: none;
}

.opening-card {
  width: 100%;
  max-width: 680px;
  border-radius: 28px;
  padding: 48px 32px;
  text-align: center;
  position: relative;
  overflow: hidden;
}

.opening-card::before {
  content: '';
  position: absolute;
  inset: -1px;
  border-radius: 28px;
  padding: 1px;
  background: linear-gradient(135deg, rgba(255, 94, 153, 0.5), rgba(245, 208, 97, 0.45), rgba(168, 85, 247, 0.4));
  -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor;
  mask-composite: exclude;
  pointer-events: none;
}

.eyebrow {
  font-size: 0.85rem;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--gold-primary);
  margin-bottom: 14px;
  font-weight: 500;
}

.hero-title {
  font-family: var(--font-display);
  font-size: clamp(2.4rem, 6vw, 4rem);
  font-weight: 700;
  line-height: 1.15;
  background: linear-gradient(135deg, #ffffff 10%, var(--pink-soft) 55%, var(--gold-primary) 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  text-shadow: 0 0 32px rgba(255, 94, 153, 0.25);
  margin-bottom: 18px;
}

.heart-pulse {
  display: inline-block;
  color: var(--pink-primary);
  -webkit-text-fill-color: var(--pink-primary);
  animation: heartbeat 1.5s ease-in-out infinite;
  filter: drop-shadow(0 0 12px rgba(255, 94, 153, 0.8));
}

@keyframes heartbeat {
  0%, 100% { transform: scale(1); }
  25% { transform: scale(1.16); }
  45% { transform: scale(1); }
  65% { transform: scale(1.12); }
}

.recipient-wrap {
  margin-bottom: 28px;
}

.for-label {
  display: block;
  font-size: 0.92rem;
  color: var(--text-muted);
  letter-spacing: 0.06em;
  margin-bottom: 4px;
}

.recipient-name {
  font-family: var(--font-script);
  font-size: clamp(3rem, 8vw, 4.5rem);
  font-weight: 400;
  color: var(--gold-primary);
  line-height: 1.1;
  text-shadow:
    0 0 18px rgba(245, 208, 97, 0.55),
    0 0 40px rgba(255, 94, 153, 0.35);
}

/* Countdown */
.countdown-wrapper {
  margin: 0 auto 32px;
  padding: 20px 16px;
  border-radius: 20px;
  background: rgba(10, 5, 18, 0.45);
  border: 1px solid rgba(245, 208, 97, 0.2);
}

.countdown-caption {
  font-size: 0.88rem;
  color: var(--pink-soft);
  margin-bottom: 14px;
}

.countdown-grid {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

.time-box {
  min-width: 64px;
  padding: 10px 8px;
  border-radius: 14px;
  background: linear-gradient(180deg, rgba(255, 94, 153, 0.14), rgba(168, 85, 247, 0.12));
  border: 1px solid rgba(255, 158, 196, 0.22);
}

.time-num {
  display: block;
  font-family: var(--font-display);
  font-size: clamp(1.6rem, 4vw, 2.2rem);
  font-weight: 700;
  color: var(--gold-primary);
  line-height: 1.1;
}

.time-unit {
  display: block;
  font-size: 0.72rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--text-muted);
  margin-top: 2px;
}

.time-sep {
  font-family: var(--font-display);
  font-size: 1.6rem;
  color: var(--pink-soft);
  opacity: 0.7;
  padding-bottom: 14px;
}

.new-year-reached {
  font-family: var(--font-display);
  font-size: 1.45rem;
  color: var(--gold-primary);
  text-shadow: 0 0 18px rgba(245, 208, 97, 0.5);
}

/* Tombol */
.btn-primary,
.btn-gold {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 15px 34px;
  border-radius: 999px;
  border: none;
  font-family: var(--font-body);
  font-size: 1rem;
  font-weight: 600;
  letter-spacing: 0.03em;
  cursor: pointer;
  transition: transform 0.3s ease, box-shadow 0.3s ease, filter 0.3s ease;
}

.btn-primary {
  background: linear-gradient(135deg, var(--pink-primary), #c026d3);
  color: #fff;
  box-shadow: 0 10px 30px rgba(255, 94, 153, 0.4), 0 0 20px rgba(192, 38, 211, 0.3);
}

.btn-primary:hover {
  transform: translateY(-3px) scale(1.02);
  box-shadow: 0 14px 36px rgba(255, 94, 153, 0.55), 0 0 30px rgba(245, 208, 97, 0.35);
}

.btn-gold {
  background: linear-gradient(135deg, var(--gold-primary), #f59e0b, var(--pink-primary));
  color: #160a26;
  box-shadow: 0 10px 32px rgba(245, 208, 97, 0.38), 0 0 24px rgba(255, 94, 153, 0.3);
}

.btn-gold:hover {
  transform: translateY(-3px) scale(1.03);
  box-shadow: 0 14px 40px rgba(245, 208, 97, 0.55), 0 0 34px rgba(255, 94, 153, 0.45);
}

.small-btn {
  padding: 12px 26px;
  font-size: 0.92rem;
}

.hint-text {
  margin-top: 14px;
  font-size: 0.8rem;
  color: var(--text-muted);
  opacity: 0.8;
}

/* Animasi Teks Muncul Perlahan */
.fade-in-up {
  opacity: 0;
  transform: translateY(22px);
  animation: fadeInUp 0.9s cubic-bezier(0.22, 1, 0.36, 1) forwards;
  animation-delay: var(--delay, 0s);
}

@keyframes fadeInUp {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* KONTEN UTAMA */
.surprise-main {
  position: relative;
  z-index: 5;
  max-width: 820px;
  margin: 0 auto;
  padding: 84px 20px 100px;
  opacity: 0;
  transition: opacity 0.9s ease;
}

.surprise-main.visible {
  opacity: 1;
}

.reveal-on-scroll {
  opacity: 0;
  transform: translateY(28px);
  transition: opacity 0.9s ease, transform 0.9s cubic-bezier(0.22, 1, 0.36, 1);
}

.reveal-on-scroll.is-visible {
  opacity: 1;
  transform: translateY(0);
}

.intro-section {
  text-align: center;
  margin-bottom: 56px;
}

.section-badge {
  display: inline-block;
  padding: 6px 16px;
  border-radius: 999px;
  font-size: 0.78rem;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--gold-primary);
  border: 1px solid rgba(245, 208, 97, 0.35);
  background: rgba(245, 208, 97, 0.08);
  margin-bottom: 16px;
}

.section-title {
  font-family: var(--font-display);
  font-size: clamp(2rem, 5vw, 3rem);
  font-weight: 700;
  line-height: 1.2;
  color: #fff;
  text-shadow: 0 0 24px rgba(255, 94, 153, 0.3);
  margin-bottom: 14px;
}

.section-subtitle {
  max-width: 600px;
  margin: 0 auto;
  color: var(--text-muted);
  font-size: 1rem;
}

/* AMPLOP DIGITAL */
.letter-section {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-bottom: 64px;
}

.envelope-stage {
  text-align: center;
  margin-bottom: 28px;
}

.envelope-instruction {
  font-size: 0.95rem;
  color: var(--pink-soft);
  margin-bottom: 24px;
  animation: pulseSoft 2.4s ease-in-out infinite;
}

@keyframes pulseSoft {
  0%, 100% { opacity: 0.75; }
  50% { opacity: 1; }
}

.envelope-wrapper {
  background: none;
  border: none;
  cursor: pointer;
  padding: 12px;
  perspective: 1000px;
  transition: transform 0.4s ease;
}

.envelope-wrapper:hover {
  transform: translateY(-6px);
}

.envelope {
  position: relative;
  width: 290px;
  height: 190px;
  margin: 0 auto;
  filter: drop-shadow(0 18px 36px rgba(0, 0, 0, 0.55)) drop-shadow(0 0 22px rgba(255, 94, 153, 0.25));
}

.envelope-back {
  position: absolute;
  inset: 0;
  background: linear-gradient(145deg, #3b1754, #220b34);
  border-radius: 12px;
  border: 1px solid rgba(245, 208, 97, 0.35);
}

.envelope-letter-preview {
  position: absolute;
  left: 14px;
  right: 14px;
  bottom: 14px;
  height: 150px;
  background: linear-gradient(180deg, #fff5f9, #fde2ee);
  border-radius: 8px;
  display: flex;
  align-items: flex-start;
  justify-content: center;
  padding-top: 22px;
  color: #5b1b42;
  font-family: var(--font-script);
  font-size: 1.7rem;
  transition: transform 0.7s cubic-bezier(0.22, 1, 0.36, 1);
  z-index: 2;
}

.envelope-left {
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, #4b1d68, #2b0f3f);
  clip-path: polygon(0 0, 52% 52%, 0 100%);
  border-radius: 12px 0 0 12px;
  z-index: 3;
}

.envelope-right {
  position: absolute;
  inset: 0;
  background: linear-gradient(225deg, #4b1d68, #2b0f3f);
  clip-path: polygon(100% 0, 48% 52%, 100% 100%);
  border-radius: 0 12px 12px 0;
  z-index: 3;
}

.envelope-bottom {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, #562175, #311249);
  clip-path: polygon(0 100%, 50% 48%, 100% 100%);
  border-radius: 0 0 12px 12px;
  z-index: 4;
}

.envelope-flap {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, #6d2891, #43185f);
  clip-path: polygon(0 0, 100% 0, 50% 56%);
  border-radius: 12px 12px 0 0;
  transform-origin: top center;
  transition: transform 0.7s cubic-bezier(0.4, 0, 0.2, 1);
  z-index: 5;
  border-top: 1px solid rgba(245, 208, 97, 0.45);
}

.wax-seal {
  position: absolute;
  top: 52%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 46px;
  height: 46px;
  border-radius: 50%;
  background: radial-gradient(circle at 30% 30%, var(--gold-primary), #b7791f);
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.5), 0 0 18px rgba(245, 208, 97, 0.6);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 6;
  transition: opacity 0.4s ease, transform 0.4s ease;
}

.wax-seal span {
  font-family: var(--font-script);
  font-size: 1.5rem;
  color: #2c103b;
  font-weight: 700;
}

/* Status Amplop Terbuka */
.envelope-wrapper.opened .envelope-flap {
  transform: rotateX(180deg);
  z-index: 1;
}

.envelope-wrapper.opened .envelope-letter-preview {
  transform: translateY(-48px);
}

.envelope-wrapper.opened .wax-seal {
  opacity: 0;
  transform: translate(-50%, -50%) scale(0.6);
}

/* KARTU SURAT ROMANTIS */
.letter-card {
  width: 100%;
  border-radius: 24px;
  padding: 40px 34px;
  margin-top: 10px;
  opacity: 0;
  transform: translateY(24px) scale(0.97);
  transition: opacity 0.8s ease, transform 0.8s cubic-bezier(0.22, 1, 0.36, 1);
}

.letter-card.open {
  opacity: 1;
  transform: translateY(0) scale(1);
}

.letter-header {
  border-bottom: 1px solid rgba(255, 158, 196, 0.2);
  padding-bottom: 18px;
  margin-bottom: 24px;
}

.letter-date {
  display: block;
  font-size: 0.8rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--gold-primary);
  margin-bottom: 6px;
}

.letter-salutation {
  font-family: var(--font-display);
  font-size: 2rem;
  font-weight: 700;
  color: var(--pink-soft);
}

.letter-body {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.letter-paragraph {
  font-size: 1.02rem;
  color: #f9eef4;
  line-height: 1.85;
  opacity: 0;
  transform: translateY(12px);
  transition: opacity 0.7s ease, transform 0.7s ease;
}

.letter-card.open .letter-paragraph {
  opacity: 1;
  transform: translateY(0);
}

.letter-card.open .letter-paragraph:nth-child(1) { transition-delay: 0.15s; }
.letter-card.open .letter-paragraph:nth-child(2) { transition-delay: 0.3s; }
.letter-card.open .letter-paragraph:nth-child(3) { transition-delay: 0.45s; }
.letter-card.open .letter-paragraph:nth-child(4) { transition-delay: 0.6s; }
.letter-card.open .letter-paragraph:nth-child(5) { transition-delay: 0.75s; }

.letter-footer {
  margin-top: 30px;
  padding-top: 20px;
  border-top: 1px solid rgba(245, 208, 97, 0.2);
  text-align: right;
}

.letter-closing {
  font-size: 0.92rem;
  color: var(--text-muted);
}

.letter-signature {
  font-family: var(--font-script);
  font-size: 2.2rem;
  color: var(--gold-primary);
  text-shadow: 0 0 16px rgba(245, 208, 97, 0.4);
}

/* KEJUTAN TERAKHIR */
.finale-trigger-section {
  text-align: center;
  padding: 20px 0 40px;
}

.divider-ornament {
  color: var(--gold-primary);
  letter-spacing: 0.5em;
  opacity: 0.7;
  margin-bottom: 20px;
}

.finale-teaser {
  font-family: var(--font-display);
  font-style: italic;
  font-size: 1.35rem;
  color: var(--pink-soft);
  margin-bottom: 24px;
}

/* Overlay Kejutan Terakhir */
.finale-overlay {
  position: fixed;
  inset: 0;
  z-index: 80;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  overflow-y: auto;
  opacity: 0;
  transition: opacity 0.6s ease;
}

.finale-overlay.show {
  opacity: 1;
}

.finale-backdrop {
  position: fixed;
  inset: 0;
  background: radial-gradient(circle at center, rgba(42, 16, 61, 0.28), rgba(7, 5, 12, 0.42));
}

.finale-card {
  position: relative;
  z-index: 5;
  margin: auto;
  width: 100%;
  max-width: 660px;
  border-radius: 28px;
  padding: 48px 28px;
  text-align: center;
  transform: scale(0.88) translateY(20px);
  transition: transform 0.7s cubic-bezier(0.22, 1, 0.36, 1);
  border: 1px solid rgba(245, 208, 97, 0.42);
  box-shadow:
    0 24px 70px rgba(0, 0, 0, 0.7),
    0 0 60px rgba(255, 94, 153, 0.28),
    0 0 40px rgba(245, 208, 97, 0.18);
}

.finale-overlay.show .finale-card {
  transform: scale(1) translateY(0);
}

.close-finale-btn {
  position: absolute;
  top: 16px;
  right: 18px;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.2);
  background: rgba(255, 255, 255, 0.08);
  color: var(--text-main);
  font-size: 1rem;
  cursor: pointer;
  transition: background 0.25s ease, transform 0.25s ease;
}

.close-finale-btn:hover {
  background: rgba(255, 94, 153, 0.3);
  transform: rotate(90deg);
}

.finale-tag {
  font-size: 0.84rem;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--gold-primary);
  margin-bottom: 18px;
}

.finale-poetic {
  font-size: 1.05rem;
  color: var(--text-main);
  line-height: 1.85;
  margin-bottom: 28px;
}

.finale-big-love {
  font-family: var(--font-display);
  font-size: clamp(2.1rem, 6vw, 3.5rem);
  font-weight: 700;
  letter-spacing: 0.04em;
  background: linear-gradient(135deg, #ffffff 0%, var(--pink-soft) 45%, var(--gold-primary) 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  filter: drop-shadow(0 0 24px rgba(255, 94, 153, 0.65));
  margin-bottom: 12px;
  animation: loveGlow 2.2s ease-in-out infinite alternate;
}

@keyframes loveGlow {
  from {
    filter: drop-shadow(0 0 18px rgba(255, 94, 153, 0.5));
    transform: scale(1);
  }
  to {
    filter: drop-shadow(0 0 34px rgba(245, 208, 97, 0.75));
    transform: scale(1.03);
  }
}

.finale-subnote {
  font-family: var(--font-script);
  font-size: 2rem;
  color: var(--gold-primary);
  margin-bottom: 26px;
}

/* Hati Berjatuhan */
.falling-heart {
  position: fixed;
  top: -40px;
  color: var(--pink-primary);
  user-select: none;
  pointer-events: none;
  animation: fallDown linear forwards;
  filter: drop-shadow(0 0 8px rgba(255, 94, 153, 0.65));
}

@keyframes fallDown {
  0% {
    transform: translateY(0) translateX(0) rotate(0deg);
    opacity: 0;
  }
  10% {
    opacity: 0.85;
  }
  85% {
    opacity: 0.75;
  }
  100% {
    transform: translateY(110vh) translateX(var(--drift, 30px)) rotate(var(--rot, 180deg));
    opacity: 0;
  }
}

/* Responsif HP */
@media (max-width: 600px) {
  .music-player {
    top: max(10px, env(safe-area-inset-top));
    left: 12px;
    right: 12px;
    width: auto;
    max-width: 380px;
    margin: 0 auto;
    padding: 10px 12px;
    border-radius: 16px;
  }

  .player-top {
    gap: 10px;
    margin-bottom: 8px;
  }

  .vinyl-disc {
    width: 34px;
    height: 34px;
  }

  .track-title {
    font-size: 0.82rem;
  }

  .track-artist {
    font-size: 0.7rem;
  }

  .player-controls {
    gap: 6px;
    margin-bottom: 7px;
  }

  .player-ctrl-btn {
    padding: 6px 8px;
    font-size: 0.74rem;
  }

  .nyc-skyline-wrap {
    height: clamp(140px, 24vh, 220px);
  }

  .couple-characters {
    left: 6px;
    width: 88px;
    opacity: 0.92;
  }

  .opening-section {
    padding: 142px 14px 104px;
    align-items: flex-start;
  }

  .surprise-main {
    padding: 142px 16px 120px;
  }

  .opening-card {
    padding: 28px 16px;
    border-radius: 22px;
  }

  .eyebrow {
    font-size: 0.74rem;
    letter-spacing: 0.1em;
  }

  .countdown-wrapper {
    padding: 14px 10px;
    margin-bottom: 24px;
  }

  .countdown-caption {
    font-size: 0.82rem;
    margin-bottom: 10px;
  }

  .countdown-grid {
    gap: 4px;
  }

  .time-box {
    min-width: 0;
    flex: 1;
    padding: 8px 4px;
    border-radius: 10px;
  }

  .time-num {
    font-size: 1.45rem;
  }

  .time-unit {
    font-size: 0.64rem;
  }

  .time-sep {
    font-size: 1.05rem;
    padding-bottom: 10px;
  }

  .btn-primary,
  .btn-gold {
    width: 100%;
    max-width: 290px;
    padding: 14px 22px;
    font-size: 0.95rem;
  }

  .intro-section {
    margin-bottom: 38px;
  }

  .section-subtitle {
    font-size: 0.94rem;
  }

  .envelope {
    width: 236px;
    height: 156px;
  }

  .letter-card {
    padding: 24px 18px;
    border-radius: 20px;
  }

  .letter-salutation {
    font-size: 1.65rem;
  }

  .letter-paragraph {
    font-size: 0.94rem;
    line-height: 1.78;
  }

  .finale-teaser {
    font-size: 1.18rem;
  }

  .finale-overlay {
    padding: 14px;
  }

  .finale-card {
    padding: 36px 18px 28px;
    border-radius: 22px;
  }

  .finale-poetic {
    font-size: 0.94rem;
    margin-bottom: 20px;
  }

  .finale-subnote {
    font-size: 1.65rem;
    margin-bottom: 20px;
  }
}
