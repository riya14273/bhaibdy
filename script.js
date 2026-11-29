/* ==========================================================================
   ROYAL BIRTHDAY CELEBRATION - CORE JAVASCRIPT
   Features:
   - Floating Balloons, Hearts, Stars Generator
   - Web Audio Procedural Happy Birthday Music Synthesizer & MP3 Player Support
   - Cake Candle-Blowing Interaction & Confetti Showers
   - Fullscreen Photo Slideshow & Dynamic Photo Upload
   - Gift Unboxing Surprise with Fireworks Display
   - Interactive Live Countdown & Wishes Board
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initAmbientFloating();
  initMusicSystem();
  initCountdown();
  initConfettiTriggers();
  initCakeInteractions();
  initGalleryAndSlideshow();
  initWishesBoard();
  initFireworksEngine();
});

/* ==================== 1. FLOATING AMBIENT PARTICLES (BALLOONS, STARS, HEARTS) ==================== */
function initAmbientFloating() {
  const container = document.getElementById('ambient-particles');
  if (!container) return;

  const elements = ['🎈', '✨', '💖', '⭐', '🎉', '👑', '🎂', '🥳', '🎁'];
  const colors = ['#f5c044', '#ff4081', '#64b5f6', '#ffeb3b', '#b388ff'];

  function spawnElement() {
    const el = document.createElement('div');
    el.className = 'floating-elem';
    el.innerText = elements[Math.floor(Math.random() * elements.length)];
    
    const size = Math.random() * 20 + 20; // 20px - 40px
    const duration = Math.random() * 8 + 8; // 8s - 16s
    const leftPos = Math.random() * 95; // 0 - 95%
    const delay = Math.random() * 2;

    el.style.left = `${leftPos}vw`;
    el.style.fontSize = `${size}px`;
    el.style.animationDuration = `${duration}s`;
    el.style.animationDelay = `${delay}s`;

    container.appendChild(el);

    setTimeout(() => {
      el.remove();
    }, (duration + delay) * 1000);
  }

  // Initial burst of ambient elements
  for (let i = 0; i < 15; i++) {
    setTimeout(spawnElement, i * 350);
  }

  // Periodic continuous spawn
  setInterval(spawnElement, 1200);
}

/* ==================== 2. ADVANCED MULTI-SONG AUDIO SYSTEM ==================== */
let audioCtx = null;
let currentSynthTimer = null;
let isAudioPlaying = false;

// Four distinct beautifully tuned procedural tracks + local WAV file
const songMelodies = {
  // 1. Royal Melodic Chimes (Gentle music box vibe)
  song1: {
    type: 'sine',
    tempo: 1.1,
    notes: [
      { f: 261.63, d: 0.35 }, { f: 261.63, d: 0.25 }, { f: 293.66, d: 0.55 }, { f: 261.63, d: 0.55 }, { f: 349.23, d: 0.55 }, { f: 329.63, d: 0.9 },
      { f: 261.63, d: 0.35 }, { f: 261.63, d: 0.25 }, { f: 293.66, d: 0.55 }, { f: 261.63, d: 0.55 }, { f: 392.00, d: 0.55 }, { f: 349.23, d: 0.9 },
      { f: 261.63, d: 0.35 }, { f: 261.63, d: 0.25 }, { f: 523.25, d: 0.55 }, { f: 440.00, d: 0.55 }, { f: 349.23, d: 0.55 }, { f: 329.63, d: 0.55 }, { f: 293.66, d: 0.75 },
      { f: 466.16, d: 0.35 }, { f: 466.16, d: 0.25 }, { f: 440.00, d: 0.55 }, { f: 349.23, d: 0.55 }, { f: 392.00, d: 0.55 }, { f: 349.23, d: 1.1 }
    ]
  },
  // 2. Celebration Acoustic Tune (Rich harmonic chime)
  song2: {
    type: 'triangle',
    tempo: 0.95,
    notes: [
      { f: 523.25, d: 0.3 }, { f: 523.25, d: 0.2 }, { f: 587.33, d: 0.5 }, { f: 523.25, d: 0.5 }, { f: 698.46, d: 0.5 }, { f: 659.25, d: 0.8 },
      { f: 523.25, d: 0.3 }, { f: 523.25, d: 0.2 }, { f: 587.33, d: 0.5 }, { f: 523.25, d: 0.5 }, { f: 783.99, d: 0.5 }, { f: 698.46, d: 0.8 },
      { f: 523.25, d: 0.3 }, { f: 523.25, d: 0.2 }, { f: 1046.50, d: 0.5 }, { f: 880.00, d: 0.5 }, { f: 698.46, d: 0.5 }, { f: 659.25, d: 0.5 }, { f: 587.33, d: 0.7 },
      { f: 932.33, d: 0.3 }, { f: 932.33, d: 0.2 }, { f: 880.00, d: 0.5 }, { f: 698.46, d: 0.5 }, { f: 783.99, d: 0.5 }, { f: 698.46, d: 1.0 }
    ]
  },
  // 3. Upbeat Party Birthday (Faster, cheerful)
  song3: {
    type: 'sawtooth',
    tempo: 0.75,
    notes: [
      { f: 392.00, d: 0.25 }, { f: 392.00, d: 0.2 }, { f: 440.00, d: 0.4 }, { f: 392.00, d: 0.4 }, { f: 523.25, d: 0.4 }, { f: 493.88, d: 0.7 },
      { f: 392.00, d: 0.25 }, { f: 392.00, d: 0.2 }, { f: 440.00, d: 0.4 }, { f: 392.00, d: 0.4 }, { f: 587.33, d: 0.4 }, { f: 523.25, d: 0.7 },
      { f: 392.00, d: 0.25 }, { f: 392.00, d: 0.2 }, { f: 783.99, d: 0.4 }, { f: 659.25, d: 0.4 }, { f: 523.25, d: 0.4 }, { f: 493.88, d: 0.4 }, { f: 440.00, d: 0.6 },
      { f: 698.46, d: 0.25 }, { f: 698.46, d: 0.2 }, { f: 659.25, d: 0.4 }, { f: 523.25, d: 0.4 }, { f: 587.33, d: 0.4 }, { f: 523.25, d: 0.9 }
    ]
  },
  // 4. Emotional Piano / Warm Strings Tribute
  song4: {
    type: 'sine',
    tempo: 1.35,
    notes: [
      { f: 220.00, d: 0.5 }, { f: 220.00, d: 0.4 }, { f: 246.94, d: 0.7 }, { f: 220.00, d: 0.7 }, { f: 293.66, d: 0.7 }, { f: 277.18, d: 1.2 },
      { f: 220.00, d: 0.5 }, { f: 220.00, d: 0.4 }, { f: 246.94, d: 0.7 }, { f: 220.00, d: 0.7 }, { f: 329.63, d: 0.7 }, { f: 293.66, d: 1.2 },
      { f: 220.00, d: 0.5 }, { f: 220.00, d: 0.4 }, { f: 440.00, d: 0.7 }, { f: 369.99, d: 0.7 }, { f: 293.66, d: 0.7 }, { f: 277.18, d: 0.7 }, { f: 246.94, d: 1.0 },
      { f: 392.00, d: 0.5 }, { f: 392.00, d: 0.4 }, { f: 369.99, d: 0.7 }, { f: 293.66, d: 0.7 }, { f: 329.63, d: 0.7 }, { f: 293.66, d: 1.5 }
    ]
  }
};

function initMusicSystem() {
  const playPauseBtn = document.getElementById('playPauseBtn');
  const musicPill = document.getElementById('musicPill');
  const musicDisc = document.getElementById('musicDisc');
  const musicTrackName = document.getElementById('musicTrackName');
  const musicStatus = document.getElementById('musicStatus');
  const songSelector = document.getElementById('songSelector');
  const bgMusic = document.getElementById('bgMusic');
  const customAudioInput = document.getElementById('customAudioInput');
  const volumeSlider = document.getElementById('volumeSlider');

  let activeMode = 'mp3'; // Default to Real MP3 Track
  let noteIdx = 0;

  function stopAllAudio() {
    clearTimeout(currentSynthTimer);
    if (bgMusic) bgMusic.pause();
    isAudioPlaying = false;
    musicPill.classList.remove('playing');
    playPauseBtn.innerText = '▶';
    musicStatus.innerText = 'Paused';
  }

  function playMp3Track() {
    stopAllAudio();
    activeMode = 'mp3';
    bgMusic.src = 'audio/happy-birthday.mp3';
    bgMusic.volume = volumeSlider ? volumeSlider.value : 0.9;
    
    const playPromise = bgMusic.play();
    if (playPromise !== undefined) {
      playPromise.then(() => {
        isAudioPlaying = true;
        musicPill.classList.add('playing');
        playPauseBtn.innerText = '⏸';
        musicStatus.innerText = 'Playing Birthday Special Song 🎵';
        musicTrackName.innerText = 'Khushiyo Ka Uphaar (Birthday Song) 🎶';
      }).catch(err => {
        console.log('Autoplay restriction caught, preparing seamless play on first gesture:', err);
        musicStatus.innerText = 'Tap Anywhere To Play';
      });
    }
  }

  function playSynthTrack(trackKey) {
    stopAllAudio();
    activeMode = 'synth';

    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }

    const track = songMelodies[trackKey] || songMelodies.song1;
    noteIdx = 0;
    isAudioPlaying = true;
    musicPill.classList.add('playing');
    playPauseBtn.innerText = '⏸';
    musicStatus.innerText = 'Playing Joyful Tune';
    musicTrackName.innerText = songSelector.options[songSelector.selectedIndex].text;

    function playNextNote() {
      if (!isAudioPlaying || activeMode !== 'synth') return;

      const current = track.notes[noteIdx];
      const dur = current.d * track.tempo;

      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();

      osc.type = track.type;
      osc.frequency.setValueAtTime(current.f, audioCtx.currentTime);

      const vol = parseFloat(volumeSlider ? volumeSlider.value : 0.7) * (track.type === 'sawtooth' ? 0.08 : 0.22);
      gain.gain.setValueAtTime(vol, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + dur * 0.95);

      osc.connect(gain);
      gain.connect(audioCtx.destination);

      osc.start();
      osc.stop(audioCtx.currentTime + dur);

      noteIdx = (noteIdx + 1) % track.notes.length;
      currentSynthTimer = setTimeout(playNextNote, dur * 1000);
    }

    playNextNote();
  }

  function playWavTrack() {
    stopAllAudio();
    activeMode = 'wav';
    bgMusic.src = 'audio/birthday-song.wav';
    bgMusic.volume = volumeSlider ? volumeSlider.value : 0.75;
    bgMusic.play().then(() => {
      isAudioPlaying = true;
      musicPill.classList.add('playing');
      playPauseBtn.innerText = '⏸';
      musicStatus.innerText = 'Playing Classic Melody';
      musicTrackName.innerText = 'Classic Vocal Melody 🎤';
    }).catch(err => {
      playMp3Track();
    });
  }

  function startSelectedTrack() {
    const selected = songSelector.value;
    if (selected === 'mp3_song') {
      playMp3Track();
    } else if (selected === 'song_wav') {
      playWavTrack();
    } else {
      playSynthTrack(selected);
    }
  }

  function togglePlayPause() {
    if (isAudioPlaying) {
      stopAllAudio();
    } else {
      if (activeMode === 'custom' && bgMusic.src) {
        bgMusic.play().then(() => {
          isAudioPlaying = true;
          musicPill.classList.add('playing');
          playPauseBtn.innerText = '⏸';
          musicStatus.innerText = 'Playing Custom Song';
        });
      } else {
        startSelectedTrack();
      }
    }
  }

  playPauseBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    togglePlayPause();
  });

  musicDisc.addEventListener('click', (e) => {
    e.stopPropagation();
    togglePlayPause();
  });

  songSelector.addEventListener('change', () => {
    startSelectedTrack();
  });

  if (volumeSlider) {
    volumeSlider.addEventListener('input', (e) => {
      if (bgMusic) bgMusic.volume = e.target.value;
    });
  }

  // Upload custom song from device
  if (customAudioInput) {
    customAudioInput.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (file) {
        stopAllAudio();
        activeMode = 'custom';
        const objectUrl = URL.createObjectURL(file);
        bgMusic.src = objectUrl;
        musicTrackName.innerText = file.name.substring(0, 16) + '...';
        bgMusic.play().then(() => {
          isAudioPlaying = true;
          musicPill.classList.add('playing');
          playPauseBtn.innerText = '⏸';
          musicStatus.innerText = 'Playing Uploaded Song';
        });
      }
    });
  }

  // AUTO-CONNECT & AUTO-PLAY
  // 1. Try immediate auto play on page load
  playMp3Track();

  // 2. Fallback: modern browsers require at least 1 tiny user interaction anywhere (scroll, mousemove, or touch)
  const autoConnectEvents = ['click', 'touchstart', 'scroll', 'keydown', 'pointerdown'];
  const triggerAutoPlay = () => {
    if (!isAudioPlaying) {
      playMp3Track();
    }
    autoConnectEvents.forEach(evt => window.removeEventListener(evt, triggerAutoPlay));
  };
  autoConnectEvents.forEach(evt => window.addEventListener(evt, triggerAutoPlay, { passive: true, once: true }));
}

/* ==================== 3. BIRTHDAY LIVE COUNTER ==================== */
function initCountdown() {
  const daysEl = document.getElementById('daysCount');
  const hoursEl = document.getElementById('hoursCount');
  const minsEl = document.getElementById('minsCount');
  const secsEl = document.getElementById('secsCount');

  // Simulated celebration live count that pulses joyfully
  let counter = 365;
  setInterval(() => {
    const now = new Date();
    daysEl.innerText = '365';
    hoursEl.innerText = String(23 - now.getHours()).padStart(2, '0');
    minsEl.innerText = String(59 - now.getMinutes()).padStart(2, '0');
    secsEl.innerText = String(59 - now.getSeconds()).padStart(2, '0');
  }, 1000);
}

/* ==================== 4. CONFETTI & CELEBRATION SHOWERS ==================== */
function triggerConfettiBurst() {
  if (typeof confetti === 'function') {
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#f5c044', '#ff4081', '#64b5f6', '#ffffff', '#ffd54f']
    });
  }
}

function triggerMegaConfetti() {
  if (typeof confetti === 'function') {
    const duration = 3 * 1000;
    const end = Date.now() + duration;

    (function frame() {
      confetti({
        particleCount: 5,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#f5c044', '#ff4081', '#64b5f6']
      });
      confetti({
        particleCount: 5,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#f5c044', '#ffffff', '#ffd54f']
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    })();
  }
}

function initConfettiTriggers() {
  const tapConfettiBtn = document.getElementById('tapConfettiBtn');
  if (tapConfettiBtn) {
    tapConfettiBtn.addEventListener('click', () => {
      triggerConfettiBurst();
    });
  }
}

/* ==================== 5. CAKE INTERACTIONS (BLOW CANDLES & CUT CAKE) ==================== */
window.blowSingleCandle = function(candleElem) {
  if (!candleElem.classList.contains('blown')) {
    candleElem.classList.add('blown');
    triggerConfettiBurst();
    checkAllCandlesBlown();
  }
};

function checkAllCandlesBlown() {
  const allCandles = document.querySelectorAll('.candle');
  const blownCandles = document.querySelectorAll('.candle.blown');
  const cakeStatus = document.getElementById('cakeStatus');

  if (allCandles.length === blownCandles.length) {
    cakeStatus.innerHTML = "🎉 All candles blown! Brother's secret wish is on its way to coming true! 🌟";
    triggerMegaConfetti();
  } else {
    cakeStatus.innerHTML = `💨 ${blownCandles.length} of ${allCandles.length} candles blown! Keep going!`;
  }
}

function initCakeInteractions() {
  const blowAllCandlesBtn = document.getElementById('blowAllCandlesBtn');
  const cutCakeBtn = document.getElementById('cutCakeBtn');
  const cakeStatus = document.getElementById('cakeStatus');

  if (blowAllCandlesBtn) {
    blowAllCandlesBtn.addEventListener('click', () => {
      const allCandles = document.querySelectorAll('.candle');
      allCandles.forEach(c => c.classList.add('blown'));
      cakeStatus.innerHTML = "✨ Whoosh! All candles blown! Brother, make your biggest wish! 🎂👑";
      triggerMegaConfetti();
    });
  }

  if (cutCakeBtn) {
    cutCakeBtn.addEventListener('click', () => {
      triggerMegaConfetti();
      cakeStatus.innerHTML = "🍰 Cake sliced & served! Happy Birthday, Dearest Brother! You are a Rockstar! 🥳❤️";
    });
  }
}

/* ==================== 6. GALLERY, LIGHTBOX & FULLSCREEN SLIDESHOW ==================== */
let galleryPhotos = [
  { src: 'images/brother.jpg', title: 'The Style Icon & Ultimate Hero' },
  { src: 'images/brother.jpg', title: 'Unstoppable Energy & Royal Swag' },
  { src: 'images/brother.jpg', title: 'Brotherhood & Constant Mentor' },
  { src: 'images/brother.jpg', title: 'Forever Young, Cool & Handsome' }
];

let currentSlideIdx = 0;

window.openLightbox = function(src, caption) {
  const lbModal = document.getElementById('lightboxModal');
  const lbImg = document.getElementById('lightboxImg');
  const lbCaption = document.getElementById('lightboxCaption');

  lbImg.src = src;
  lbCaption.innerText = caption;
  lbModal.classList.add('active');
};

window.closeLightbox = function(e) {
  if (e && e.target && e.target.id === 'lightboxImg') return; // Don't close when tapping image
  const lbModal = document.getElementById('lightboxModal');
  lbModal.classList.remove('active');
};

function initGalleryAndSlideshow() {
  const galleryPhotoInput = document.getElementById('galleryPhotoInput');
  const memoriesGrid = document.getElementById('memoriesGrid');
  const startSlideshowBtn = document.getElementById('startSlideshowBtn');
  const slideshowModal = document.getElementById('slideshowModal');
  const closeSlideshowBtn = document.getElementById('closeSlideshowBtn');
  const prevSlideBtn = document.getElementById('prevSlideBtn');
  const nextSlideBtn = document.getElementById('nextSlideBtn');

  // Allow uploading more photos of brother
  if (galleryPhotoInput) {
    galleryPhotoInput.addEventListener('change', (e) => {
      const files = e.target.files;
      if (!files.length) return;

      Array.from(files).forEach((file, index) => {
        const reader = new FileReader();
        reader.onload = (event) => {
          const imgSrc = event.target.result;
          const photoTitle = `Precious Memory #${galleryPhotos.length + 1}`;
          galleryPhotos.push({ src: imgSrc, title: photoTitle });

          // Add card to grid
          const card = document.createElement('div');
          card.className = 'memory-card';
          card.innerHTML = `
            <div class="card-glass-wrapper">
              <img src="${imgSrc}" alt="${photoTitle}" class="mem-img" />
              <div class="card-overlay">
                <span class="mem-tag">📸 Custom Memory</span>
                <h4>${photoTitle}</h4>
                <p>Added with love for Bhaiya's special day!</p>
                <span class="zoom-hint">🔍 Tap to expand</span>
              </div>
            </div>
          `;
          card.onclick = () => window.openLightbox(imgSrc, photoTitle);
          memoriesGrid.appendChild(card);
        };
        reader.readAsDataURL(file);
      });

      triggerConfettiBurst();
    });
  }

  // Slideshow Logic
  function showSlide(index) {
    if (galleryPhotos.length === 0) return;
    if (index >= galleryPhotos.length) currentSlideIdx = 0;
    else if (index < 0) currentSlideIdx = galleryPhotos.length - 1;
    else currentSlideIdx = index;

    const imgEl = document.getElementById('slideshowImg');
    const capEl = document.getElementById('slideshowCaption');
    const counterEl = document.getElementById('slideshowCounter');

    imgEl.src = galleryPhotos[currentSlideIdx].src;
    capEl.innerText = galleryPhotos[currentSlideIdx].title;
    counterEl.innerText = `${currentSlideIdx + 1} / ${galleryPhotos.length}`;
  }

  if (startSlideshowBtn) {
    startSlideshowBtn.addEventListener('click', () => {
      slideshowModal.classList.add('active');
      showSlide(0);
    });
  }

  if (closeSlideshowBtn) {
    closeSlideshowBtn.addEventListener('click', () => {
      slideshowModal.classList.remove('active');
    });
  }

  if (prevSlideBtn) {
    prevSlideBtn.addEventListener('click', () => {
      showSlide(currentSlideIdx - 1);
    });
  }

  if (nextSlideBtn) {
    nextSlideBtn.addEventListener('click', () => {
      showSlide(currentSlideIdx + 1);
    });
  }
}

/* ==================== 7. WISHES BOARD ==================== */
function initWishesBoard() {
  const postWishBtn = document.getElementById('postWishBtn');
  const userWishName = document.getElementById('userWishName');
  const userWishText = document.getElementById('userWishText');
  const dynamicWishesList = document.getElementById('dynamicWishesList');

  if (postWishBtn) {
    postWishBtn.addEventListener('click', () => {
      const name = userWishName.value.trim() || 'Well Wisher';
      const text = userWishText.value.trim();

      if (!text) {
        alert('Please enter a warm birthday wish for Bhai! ❤️');
        return;
      }

      const wishPill = document.createElement('div');
      wishPill.className = 'posted-wish-pill';
      wishPill.innerHTML = `
        <strong>💌 ${name} says:</strong>
        <span>"${text}"</span>
      `;

      dynamicWishesList.prepend(wishPill);
      userWishText.value = '';
      userWishName.value = '';

      triggerConfettiBurst();
    });
  }
}

/* ==================== 8. GIFT UNBOXING SURPRISE ==================== */
window.openGiftSurprise = function() {
  const giftBox = document.getElementById('giftBox');
  const revealedCard = document.getElementById('revealedCard');

  if (!giftBox.classList.contains('opened')) {
    giftBox.classList.add('opened');

    setTimeout(() => {
      revealedCard.classList.add('active');
      triggerMegaConfetti();
      blastUltimateFireworks();
      revealedCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 700);
  }
};

/* ==================== 9. FIREWORKS CANVAS ENGINE ==================== */
let fireworksRunning = false;
let fireworksParticles = [];

function initFireworksEngine() {
  const canvas = document.getElementById('fireworks-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resize);
  resize();

  function createFirework(x, y) {
    const colors = ['#f5c044', '#ff4081', '#64b5f6', '#ffffff', '#ffeb3b', '#69f0ae'];
    const particleCount = 70;

    for (let i = 0; i < particleCount; i++) {
      const angle = (Math.PI * 2 / particleCount) * i;
      const speed = Math.random() * 5 + 2;
      fireworksParticles.push({
        x: x,
        y: y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        alpha: 1,
        color: colors[Math.floor(Math.random() * colors.length)],
        size: Math.random() * 3 + 2,
        decay: Math.random() * 0.015 + 0.015
      });
    }
  }

  function loop() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (let i = fireworksParticles.length - 1; i >= 0; i--) {
      const p = fireworksParticles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.05; // gravity
      p.alpha -= p.decay;

      if (p.alpha <= 0) {
        fireworksParticles.splice(i, 1);
        continue;
      }

      ctx.save();
      ctx.globalAlpha = p.alpha;
      ctx.fillStyle = p.color;
      ctx.shadowBlur = 8;
      ctx.shadowColor = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    requestAnimationFrame(loop);
  }

  loop();

  window.launchFireworkAt = (x, y) => {
    createFirework(x, y);
  };
}

window.blastUltimateFireworks = function() {
  triggerMegaConfetti();
  const width = window.innerWidth;
  const height = window.innerHeight;

  for (let i = 0; i < 7; i++) {
    setTimeout(() => {
      const rx = Math.random() * (width * 0.8) + (width * 0.1);
      const ry = Math.random() * (height * 0.5) + (height * 0.15);
      if (window.launchFireworkAt) {
        window.launchFireworkAt(rx, ry);
      }
    }, i * 350);
  }
};
