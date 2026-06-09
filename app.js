/**
 * Moodim — Creative Frontend Logic & Interactive Engine v2.0
 * Features: Translation engine, Light/Dark mode, Background music, Mouse spotlight,
 *           Interactive grain parallax, Rich movie modals, Spin the Reel, Similar search
 */

// ─── TRANSLATION DICTIONARY ────────────────────────────────────────────────────
const TRANSLATIONS = {
  en: {
    navHome: "Home",
    navPhilosophy: "Philosophy",
    navMood: "Mood",
    navSimilar: "Similar Movies",
    heroTagline: '"YOUR MOOD. YOUR MOVIE."',
    heroTitle: "How do you feel tonight?",
    heroSubtitle: "Discover films through emotion, not endless scrolling.",
    heroBtnPrimary: "Discover by Mood",
    heroBtnSecondary: "Find Similar Movies",
    heroScroll: "SCROLL TO ARCHIVE",
    aboutMeta: "NOSTALGIA / PHILOSOPHY",
    aboutTitle: "The Paradox of Choice in Modern Cinema",
    aboutLead: "We spend more time browsing digital feeds than experiencing actual storytelling. The modern streaming landscape has transformed cinema from an emotional journey into a choice-fatigued database.",
    aboutBody: "Moodim represents a rejection of the algorithmic feed. We believe that cinema is, at its core, a transfer of emotion. When you sit down to watch a film, your state of mind is the primary lens. A masterpiece in one state might feel tedious in another.",
    howTitle: "How Moodim Works",
    step1Title: "Read Your Mood",
    step1Desc: "Select one of our 8 cinematic moods, from melancholic rain to existential infinity.",
    step2Title: "Curated Archive Retrieval",
    step2Desc: "Our engine queries TMDb for real-time ratings and details from a pre-curated collection of 160 masterpiece films.",
    step3Title: "Break Choice Fatigue",
    step3Desc: "Explore editorial reasons for each pick, or let the celluloid reel spin for a random recommendation.",
    discoverMeta: "ARCHIVES",
    discoverTitle: "Discover by Mood",
    discoverDesc: '"Watch as you feel." Select a mood below to unlock curated cinematic recommendations.',
    resultsCount: "FILMS FOUND",
    reelMeta: "MECHANICAL SELECTION",
    reelTitle: "Spin the Reel",
    reelDesc: "Can't decide? Let the projector click. We will randomly spotlight one film from your selected mood.",
    spinLabel: "SPIN THE REEL",
    spinSub: "Click to engage 35mm projector",
    similarMeta: "MATCHMAKING",
    similarTitle: "Find Similar Atmosphere",
    similarLead: "Enter a film you already love, and our vintage database will search TMDb to match its exact themes, genre, and aesthetic appeal.",
    searchPlaceholder: "What movie do you love?",
    similarCount: "ATMOSPHERIC RECOMMENDATIONS",
    tonightsPick: "TONIGHT'S PICK",
    labelDirector: "DIRECTOR",
    labelRuntime: "RUNTIME",
    labelCast: "CAST",
    curatorNote: "CURATOR'S NOTE:",
    imdbBtn: "View on IMDb",
    footerTagline: '"Watch as you feel."',
    footerMeta: "Designed for cinema lovers. Archival metadata sourced dynamically via TMDb API. This project does not host, stream, or distribute copyrighted video files.",
    footerCopy: "© 2026 Moodim Cinema Archives. All Rights Reserved.",
    footerStatus: "SYSTEM STATUS: OPERATIONAL",
    apiTitle: "TMDb API Configuration",
    apiDesc: "Moodim queries real-time movies, ratings, and backdrops from The Movie Database. By default, a demo key is active. Insert your personal key below to save it to LocalStorage.",
    apiLabel: "TMDb v3 API Key",
    apiReset: "Reset Default",
    apiSave: "Save API Key",
    apiStatusDefault: "Active (Default Demo Key)",
    apiStatusCustom: "Active (Custom API Key)",
    mins: "mins",
    archiveSuffix: "Archive",
    moodNames: {
      dreamy: "Dreamy", melancholic: "Melancholic", adrenaline: "Adrenaline",
      existential: "Existential", dark: "Dark & Twisted", nostalgic: "Nostalgic",
      cozy: "Cozy", mindbending: "Mind-Bending"
    },
    moodMeta: {
      dreamy: "Escape Reality", melancholic: "Beautiful Sorrow", adrenaline: "Kinetic Pulse",
      existential: "Cosmic Meaning", dark: "Psychological Shadows", nostalgic: "Celluloid Memories",
      cozy: "Marmalade Comfort", mindbending: "Subconscious Puzzle"
    }
  },
  tr: {
    navHome: "Giriş",
    navPhilosophy: "Felsefe",
    navMood: "Ruh Hâli",
    navSimilar: "Benzer Filmler",
    heroTagline: '"RUH HÂLİN. FİLMİN."',
    heroTitle: "Bu gece nasıl hissediyorsun?",
    heroSubtitle: "Filmleri sonsuz kaydırmayla değil, duygularınızla keşfedin.",
    heroBtnPrimary: "Ruh Hâline Göre Keşfet",
    heroBtnSecondary: "Benzer Film Bul",
    heroScroll: "ARŞİVE KAYDIR",
    aboutMeta: "NOSTALJİ / FELSEFE",
    aboutTitle: "Modern Sinemada Seçim Paradoksu",
    aboutLead: "Dijital akışları taramak için gerçek hikaye anlatımını deneyimlemekten daha fazla zaman harcıyoruz. Modern yayıncılık dünyası, sinemayı duygusal bir yolculuktan ziyade seçim yorgunluğu yaratan bir veritabanına dönüştürdü.",
    aboutBody: "Moodim, algoritmik akışın reddini temsil eder. Sinemanın, özünde bir duygu aktarımı olduğuna inanıyoruz. Bir film izlemek için oturduğunuzda, ruh haliniz birincil merceğinizdir. Bir durumda başyapıt hissi uyandıran bir film, diğer bir durumda sıkıcı gelebilir.",
    howTitle: "Moodim Nasıl Çalışır",
    step1Title: "Ruh Hâlinizi Okuyun",
    step1Desc: "Melankolik yağmurdan varoluşsal sonsuzluğa kadar 8 sinematik ruh halimizden birini seçin.",
    step2Title: "Küratörlü Arşiv Erişimi",
    step2Desc: "Sistemimiz, önceden özenle seçilmiş 160 şaheserden oluşan bir koleksiyon üzerinden TMDb'den gerçek zamanlı puanları ve detayları çeker.",
    step3Title: "Seçim Yorgunluğunu Kırın",
    step3Desc: "Her bir seçim için hazırlanan editör notlarını inceleyin veya rastgele bir öneri için selüloit makarayı döndürün.",
    discoverMeta: "ARŞİVLER",
    discoverTitle: "Ruh Hâline Göre Keşfet",
    discoverDesc: '"Hissettiğin gibi izle." Sinematik önerileri görüntülemek için aşağıdan bir ruh hali seçin.',
    resultsCount: "FİLM BULUNDU",
    reelMeta: "MEKANİK SEÇİM",
    reelTitle: "Makarayı Döndür",
    reelDesc: "Karar veremiyor musunuz? Bırakın projektör tıklasın. Seçtiğiniz ruh halinden rastgele bir filmi ön plana çıkaracağız.",
    spinLabel: "MAKARAYI DÖNDÜR",
    spinSub: "35mm projektörü çalıştırmak için tıklayın",
    similarMeta: "EŞLEŞTİRME",
    similarTitle: "Benzer Atmosfer Bul",
    similarLead: "Zaten sevdiğiniz bir filmi girin; nostaljik veritabanımız aynı temaları, türü ve estetik çekiciliği eşleştirmek için TMDb'de arama yapacaktır.",
    searchPlaceholder: "Hangi filmi seviyorsunuz?",
    similarCount: "ATMOSFERİK ÖNERİLER",
    tonightsPick: "BU GECENİN SEÇİMİ",
    labelDirector: "YÖNETMEN",
    labelRuntime: "SÜRE",
    labelCast: "OYUNCULAR",
    curatorNote: "KÜRATÖRÜN NOTU:",
    imdbBtn: "IMDb'de Görüntüle",
    footerTagline: '"Hissettiğin gibi izle."',
    footerMeta: "Sinemaseverler için tasarlandı. Arşiv üst verileri dinamik olarak TMDb API aracılığıyla sağlanır. Bu proje telif hakkıyla korunan video dosyalarını barındırmaz, yayınlamaz veya dağıtmaz.",
    footerCopy: "© 2026 Moodim Sinema Arşivleri. Tüm Hakları Saklıdır.",
    footerStatus: "SİSTEM DURUMU: AKTİF",
    apiTitle: "TMDb API Yapılandırması",
    apiDesc: "Moodim, gerçek zamanlı filmleri, puanları ve arka planları The Movie Database'den sorgular. Varsayılan olarak bir demo anahtarı etkindir. Kişisel anahtarınızı aşağıya girin.",
    apiLabel: "TMDb v3 API Anahtarı",
    apiReset: "Sıfırla",
    apiSave: "Anahtarı Kaydet",
    apiStatusDefault: "Aktif (Varsayılan Demo Anahtarı)",
    apiStatusCustom: "Aktif (Özel API Anahtarı)",
    mins: "dk",
    archiveSuffix: "Arşivi",
    moodNames: {
      dreamy: "Düşsel", melancholic: "Melankolik", adrenaline: "Adrenalin",
      existential: "Varoluşsal", dark: "Karanlık ve Sıradışı", nostalgic: "Nostaljik",
      cozy: "Sıcacık", mindbending: "Zihin Bükücü"
    },
    moodMeta: {
      dreamy: "Gerçeklikten Kaçış", melancholic: "Güzel Hüzün", adrenaline: "Kinetik Nabız",
      existential: "Kozmik Anlam", dark: "Psikolojik Gölgeler", nostalgic: "Selüloit Anılar",
      cozy: "Sıcak Konfor", mindbending: "Bilinçaltı Yapbozu"
    }
  }
};

// ─── GLOBAL STATE ──────────────────────────────────────────────────────────────
let currentLang = 'tr';
let currentTheme = 'dark';

if (typeof window !== 'undefined' && typeof localStorage !== 'undefined') {
  currentLang = localStorage.getItem('moodim_lang') || 'tr';
  currentTheme = localStorage.getItem('moodim_theme') || 'dark';
  window.currentRecommendedMovies = [];
  
  // Clear any cached movie lists to wipe out old placeholders
  Object.keys(localStorage).forEach(k => {
    if (k.startsWith('moodim_cache_')) {
      localStorage.removeItem(k);
    }
  });
} else {
  global.currentRecommendedMovies = [];
}

// ─── INIT ──────────────────────────────────────────────────────────────────────
if (typeof document !== 'undefined') {
  document.addEventListener("DOMContentLoaded", () => {
    applyTheme(currentTheme, false);
    applyLanguage(currentLang, false);
    initScrollReveal();
    initStickyHeader();
    initMouseEffects();
    initHeroSlideshow();
    initAudioHum();
    initBackgroundMusic();
    initApiKeySettings();
    initMoodExplorer();
    initSpinReel();
    initSimilarMovieSearch();
    initFeaturedSpotlight();
    initModalClose();
    initLangToggle();
    initThemeToggle();
  });
}

// ─── 1. THEME MANAGER ─────────────────────────────────────────────────────────

// ─── HERO SLIDESHOW ────────────────────────────────────────────────────────────
function initHeroSlideshow() {
  const slideshow = document.getElementById('heroSlideshow');
  if (!slideshow) return;

  const slides = slideshow.querySelectorAll('.slide');
  const dotsContainer = document.getElementById('slideshowDots');
  const dots = dotsContainer ? dotsContainer.querySelectorAll('.dot') : [];

  if (slides.length === 0) return;

  let current = 0;
  let timer = null;

  function goTo(index) {
    slides[current].classList.remove('active');
    if (dots[current]) dots[current].classList.remove('active');

    current = (index + slides.length) % slides.length;

    slides[current].classList.add('active');
    if (dots[current]) {
      dots[current].classList.remove('active');
      // Force reflow so the CSS transition restarts
      void dots[current].offsetWidth;
      dots[current].classList.add('active');
    }
  }

  function next() {
    goTo(current + 1);
  }

  // Start auto-advance
  function startTimer() {
    clearInterval(timer);
    timer = setInterval(next, 5000);
  }

  startTimer();

  // Clicking a dot jumps to that slide
  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => {
      goTo(i);
      startTimer(); // reset timer on manual click
    });
  });

  // Pause on hover
  slideshow.addEventListener('mouseenter', () => clearInterval(timer));
  slideshow.addEventListener('mouseleave', startTimer);
}

function applyTheme(theme, save = true) {
  currentTheme = theme;
  if (theme === 'light') {
    document.body.classList.add('light-mode');
  } else {
    document.body.classList.remove('light-mode');
  }
  // Update icon
  const iconLight = document.querySelector('.theme-icon-light');
  const iconDark = document.querySelector('.theme-icon-dark');
  if (iconLight && iconDark) {
    if (theme === 'light') {
      iconLight.style.display = 'inline-block';
      iconDark.style.display = 'none';
    } else {
      iconLight.style.display = 'none';
      iconDark.style.display = 'inline-block';
    }
  }
  if (save) localStorage.setItem('moodim_theme', theme);
}

function initThemeToggle() {
  const btn = document.getElementById('themeToggle');
  if (!btn) return;
  btn.addEventListener('click', () => {
    const next = currentTheme === 'dark' ? 'light' : 'dark';
    applyTheme(next);
  });
}

// ─── 2. LANGUAGE MANAGER ──────────────────────────────────────────────────────
function applyLanguage(lang, save = true) {
  currentLang = lang;
  const t = TRANSLATIONS[lang];
  if (!t) return;

  // Update lang attribute
  document.documentElement.setAttribute('lang', lang);

  // Update toggle button
  const activeLangText = document.getElementById('activeLangText');
  if (activeLangText) activeLangText.textContent = lang.toUpperCase();

  // Translate all data-en / data-tr elements
  document.querySelectorAll('[data-en][data-tr]').forEach(el => {
    el.innerHTML = lang === 'en' ? el.dataset.en : el.dataset.tr;
  });

  // Translate placeholder inputs
  document.querySelectorAll('[data-placeholder-en][data-placeholder-tr]').forEach(el => {
    el.placeholder = lang === 'en' ? el.dataset.placeholderEn : el.dataset.placeholderTr;
  });

  // Update mood card names and meta via data attrs
  document.querySelectorAll('.mood-card').forEach(card => {
    const mood = card.dataset.mood;
    const nameEl = card.querySelector('.mood-name');
    const metaEl = card.querySelector('.mood-meta');
    if (nameEl && t.moodNames[mood]) nameEl.textContent = t.moodNames[mood];
    if (metaEl && t.moodMeta[mood]) metaEl.textContent = t.moodMeta[mood];
  });

  // Re-render active mood title if results are visible
  const activeCard = document.querySelector('.mood-card.active');
  if (activeCard) {
    const mood = activeCard.dataset.mood;
    const moodTitle = document.getElementById('activeMoodTitle');
    if (moodTitle && t.moodNames[mood]) {
      moodTitle.textContent = `${t.moodNames[mood]} ${t.archiveSuffix}`;
    }
  }

  // Re-render reason texts on visible movie cards
  document.querySelectorAll('.movie-card-reason[data-reason-en][data-reason-tr]').forEach(el => {
    el.textContent = lang === 'en' ? el.dataset.reasonEn : el.dataset.reasonTr;
  });

  // Translate Tonight's Spotlight card if initialized
  if (typeof featuredMoviesData !== 'undefined' && featuredMoviesData.length > 0) {
    renderFeatured(featuredMoviesData[currentFeaturedIdx]);
  }

  if (save) localStorage.setItem('moodim_lang', lang);
}

function initLangToggle() {
  const btn = document.getElementById('langToggle');
  if (!btn) return;
  btn.addEventListener('click', () => {
    const next = currentLang === 'tr' ? 'en' : 'tr';
    applyLanguage(next);
  });
}

// ─── 3. SCROLL REVEAL ─────────────────────────────────────────────────────────
function initScrollReveal() {
  const reveals = document.querySelectorAll('.scroll-reveal');
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
  reveals.forEach(el => observer.observe(el));
}

// ─── 4. STICKY HEADER ─────────────────────────────────────────────────────────
function initStickyHeader() {
  const header = document.querySelector('.main-header');
  const navItems = document.querySelectorAll('.nav-item');
  const sections = document.querySelectorAll('section');

  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 50);

    let currentId = '';
    sections.forEach(sec => {
      if (window.scrollY >= sec.offsetTop - 120) currentId = sec.id;
    });

    if (currentId) {
      navItems.forEach(item => {
        item.classList.remove('active');
        if (item.getAttribute('href') === `#${currentId}`) item.classList.add('active');
      });
    }
  }, { passive: true });
}

// ─── 5. MOUSE EFFECTS (Projector Light + Grain Parallax + Hero Parallax) ──────
function initMouseEffects() {
  const projectorLight = document.getElementById('projectorLight');
  const grain = document.getElementById('filmGrain');
  const heroContent = document.getElementById('heroContent');
  const heroSlideshow = document.getElementById('heroSlideshow');

  let rafId = null;
  let mx = 0, my = 0;

  document.addEventListener('mousemove', (e) => {
    mx = e.clientX;
    my = e.clientY;

    if (!rafId) {
      rafId = requestAnimationFrame(() => {
        rafId = null;

        const xPct = (mx / window.innerWidth) * 100;
        const yPct = (my / window.innerHeight) * 100;

        // Update projector light position
        document.documentElement.style.setProperty('--mouse-x', `${xPct}%`);
        document.documentElement.style.setProperty('--mouse-y', `${yPct}%`);

        // Subtle grain parallax shift with cursor
        if (grain) {
          const shiftX = ((mx / window.innerWidth) - 0.5) * 6;
          const shiftY = ((my / window.innerHeight) - 0.5) * 6;
          grain.style.transform = `translate(${shiftX}px, ${shiftY}px)`;
        }

        // Hero content gentle parallax
        if (heroContent) {
          const offsetX = ((mx / window.innerWidth) - 0.5) * 18;
          const offsetY = ((my / window.innerHeight) - 0.5) * 10;
          heroContent.style.transform = `translate(${offsetX * -0.4}px, ${offsetY * -0.4}px)`;
        }

        // Slideshow subtle counter-parallax on the active slide
        if (heroSlideshow) {
          const activeSlide = heroSlideshow.querySelector('.slide.active');
          if (activeSlide) {
            const bx = ((mx / window.innerWidth) - 0.5) * 14;
            const by = ((my / window.innerHeight) - 0.5) * 10;
            activeSlide.style.transform = `scale(1.10) translate(${bx * 0.2}px, ${by * 0.2}px)`;
          }
        }

        // Floating dust particles parallax shift
        const dustLayer = document.getElementById('dustLayer');
        if (dustLayer) {
          const dustX = ((mx / window.innerWidth) - 0.5) * 12;
          const dustY = ((my / window.innerHeight) - 0.5) * 12;
          dustLayer.style.transform = `translate(${dustX}px, ${dustY}px)`;
        }

        // Tonight's Spotlight card 3D tilt effect on mousemove
        const featuredCard = document.getElementById('featuredMovieCard');
        if (featuredCard) {
          const rect = featuredCard.getBoundingClientRect();
          const cardX = mx - rect.left - rect.width / 2;
          const cardY = my - rect.top - rect.height / 2;
          const tiltX = (cardY / (rect.height / 2)) * 6;
          const tiltY = -(cardX / (rect.width / 2)) * 6;
          featuredCard.style.transform = `rotateX(${tiltX}deg) rotateY(${tiltY}deg) translateY(-2px)`;
        }
      });
    }
  }, { passive: true });
}


// ─── 6. WEB AUDIO PROJECTOR HUM ───────────────────────────────────────────────
function initAudioHum() {
  const soundToggle = document.getElementById('soundToggle');
  if (!soundToggle) return;
  const iconOff = soundToggle.querySelector('.sound-icon-off');
  const iconOn = soundToggle.querySelector('.sound-icon-on');

  let audioCtx = null;
  let humOscillators = [];
  let isPlaying = false;
  let clickTimeoutId = null;

  const startProjectorHum = () => {
    try {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();

      const osc1 = audioCtx.createOscillator();
      osc1.type = 'sawtooth';
      osc1.frequency.value = 52;

      const osc2 = audioCtx.createOscillator();
      osc2.type = 'triangle';
      osc2.frequency.value = 104;

      const lowpass = audioCtx.createBiquadFilter();
      lowpass.type = 'lowpass';
      lowpass.frequency.value = 120;
      lowpass.Q.value = 1.5;

      const mod = audioCtx.createOscillator();
      mod.frequency.value = 3.5;
      const modGain = audioCtx.createGain();
      modGain.gain.value = 0.8;
      mod.connect(modGain);
      modGain.connect(osc1.frequency);
      modGain.connect(osc2.frequency);

      const humGain = audioCtx.createGain();
      humGain.gain.value = 0.07;

      osc1.connect(humGain);
      osc2.connect(humGain);
      humGain.connect(lowpass);
      lowpass.connect(audioCtx.destination);

      osc1.start(); osc2.start(); mod.start();
      humOscillators = [osc1, osc2, mod];

      const bufferSize = Math.floor(audioCtx.sampleRate * 0.05);
      const noiseBuffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
      const output = noiseBuffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) output[i] = Math.random() * 2 - 1;

      const playClick = () => {
        if (!isPlaying || !audioCtx) return;
        const ns = audioCtx.createBufferSource();
        ns.buffer = noiseBuffer;
        const bp = audioCtx.createBiquadFilter();
        bp.type = 'bandpass'; bp.frequency.value = 750; bp.Q.value = 4;
        const cg = audioCtx.createGain();
        cg.gain.setValueAtTime(0.015, audioCtx.currentTime);
        cg.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.03);
        ns.connect(bp); bp.connect(cg); cg.connect(audioCtx.destination);
        ns.start();
        clickTimeoutId = setTimeout(playClick, 140 + Math.random() * 25);
      };

      isPlaying = true;
      playClick();
      soundToggle.classList.add('active');
      iconOff.style.display = 'none';
      iconOn.style.display = 'inline-block';
    } catch (e) {
      console.warn('Web Audio not available:', e);
    }
  };

  const stopProjectorHum = () => {
    isPlaying = false;
    clearTimeout(clickTimeoutId);
    humOscillators.forEach(o => { try { o.stop(); } catch(e) {} });
    humOscillators = [];
    if (audioCtx) { audioCtx.close(); audioCtx = null; }
    soundToggle.classList.remove('active');
    iconOff.style.display = 'inline-block';
    iconOn.style.display = 'none';
  };

  soundToggle.addEventListener('click', () => {
    isPlaying ? stopProjectorHum() : startProjectorHum();
  });
}

// ─── 7. BACKGROUND MUSIC PLAYER ───────────────────────────────────────────────
function initBackgroundMusic() {
  const audio = document.getElementById('bgMusic');
  const playBtn = document.getElementById('musicPlayToggle');
  const muteBtn = document.getElementById('musicMuteToggle');
  const slider = document.getElementById('musicVolumeSlider');
  const iconPlay = playBtn ? playBtn.querySelector('.music-icon-play') : null;
  const iconPause = playBtn ? playBtn.querySelector('.music-icon-pause') : null;

  if (!audio) return;

  // Set initial low volume
  audio.volume = 0.2;

  const updatePlayIcons = () => {
    if (!iconPlay || !iconPause) return;
    if (audio.paused) {
      iconPlay.style.display = 'inline-block';
      iconPause.style.display = 'none';
      playBtn.classList.remove('active');
    } else {
      iconPlay.style.display = 'none';
      iconPause.style.display = 'inline-block';
      playBtn.classList.add('active');
    }
  };

  const tryPlay = async () => {
    try {
      await audio.play();
      updatePlayIcons();
    } catch (e) {
      // Autoplay blocked — silently wait for user interaction
    }
  };

  if (playBtn) {
    playBtn.addEventListener('click', async () => {
      if (audio.paused) {
        await tryPlay();
      } else {
        audio.pause();
        updatePlayIcons();
      }
    });
  }

  if (muteBtn) {
    muteBtn.addEventListener('click', () => {
      audio.muted = !audio.muted;
      muteBtn.textContent = audio.muted ? '🔇' : '🔊';
    });
  }

  if (slider) {
    slider.addEventListener('input', () => {
      audio.volume = parseFloat(slider.value);
      audio.muted = false;
      if (muteBtn) muteBtn.textContent = '🔊';
    });
  }

  // Start playback on first user interaction anywhere on page
  const startOnInteract = async () => {
    if (!audio.paused) return;
    await tryPlay();
    document.removeEventListener('click', startOnInteract);
    document.removeEventListener('keydown', startOnInteract);
  };
  document.addEventListener('click', startOnInteract, { passive: true });
  document.addEventListener('keydown', startOnInteract, { passive: true });

  audio.addEventListener('play', updatePlayIcons);
  audio.addEventListener('pause', updatePlayIcons);
}

// ─── 8. TMDB CONFIG SETTINGS ──────────────────────────────────────────────────
function initApiKeySettings() {
  const settingsToggle = document.getElementById('settingsToggle');
  const configModal = document.getElementById('configModal');
  const closeConfigBtn = document.getElementById('closeConfigBtn');
  const saveKeyBtn = document.getElementById('saveKeyBtn');
  const resetKeyBtn = document.getElementById('resetKeyBtn');
  const apiKeyInput = document.getElementById('apiKeyInput');
  const statusDot = document.getElementById('statusDot');
  const statusText = document.getElementById('statusText');

  const updateStatus = () => {
    const t = TRANSLATIONS[currentLang];
    const stored = localStorage.getItem('moodim_tmdb_key');
    apiKeyInput.value = stored || '';
    if (stored) {
      statusDot.className = 'status-indicator-dot custom';
      statusText.textContent = t.apiStatusCustom;
    } else {
      statusDot.className = 'status-indicator-dot active';
      statusText.textContent = t.apiStatusDefault;
    }
  };

  settingsToggle && settingsToggle.addEventListener('click', () => {
    updateStatus();
    configModal.style.display = 'flex';
  });

  closeConfigBtn && closeConfigBtn.addEventListener('click', () => {
    configModal.style.display = 'none';
  });

  saveKeyBtn && saveKeyBtn.addEventListener('click', () => {
    window.MoodimDB.setApiKey(apiKeyInput.value);
    // Clear mood caches so fresh data is fetched with new key
    Object.keys(localStorage).forEach(k => {
      if (k.startsWith('moodim_cache_mood_') || k.startsWith('moodim_cache_movie_')) {
        localStorage.removeItem(k);
      }
    });
    updateStatus();
    configModal.style.display = 'none';
    const activeCard = document.querySelector('.mood-card.active');
    if (activeCard) activeCard.click();
  });

  resetKeyBtn && resetKeyBtn.addEventListener('click', () => {
    window.MoodimDB.resetApiKey();
    Object.keys(localStorage).forEach(k => {
      if (k.startsWith('moodim_cache_')) localStorage.removeItem(k);
    });
    updateStatus();
    configModal.style.display = 'none';
  });

  configModal && configModal.addEventListener('click', (e) => {
    if (e.target === configModal) configModal.style.display = 'none';
  });
}

// ─── 9. MOOD EXPLORER & MOVIE GRID RENDERER ───────────────────────────────────
function initMoodExplorer() {
  const moodCards = document.querySelectorAll('.mood-card');
  const resultsArea = document.getElementById('resultsArea');
  const activeMoodTitle = document.getElementById('activeMoodTitle');
  const movieLoader = document.getElementById('movieLoader');
  const moviesGrid = document.getElementById('moviesGrid');
  const reelSection = document.getElementById('reel');
  const heroBackdrop = document.getElementById('heroBackdrop');
  const resultsCountLabel = document.getElementById('resultsCountLabel');

  moodCards.forEach(card => {
    card.addEventListener('click', async () => {
      const mood = card.dataset.mood;
      const t = TRANSLATIONS[currentLang];

      moodCards.forEach(c => {
        c.classList.remove('active');
        c.setAttribute('aria-selected', 'false');
      });
      card.classList.add('active');
      card.setAttribute('aria-selected', 'true');

      // Set results section subtle background overlay
      const resultsBgOverlay = document.getElementById('resultsBgOverlay');
      if (resultsBgOverlay) {
        const MOOD_IMAGES = {
          dreamy: 'moods/dreamy.jpeg',
          melancholic: 'moods/melancholic.jpeg',
          adrenaline: 'moods/Adrenaline%20Rush.jpeg',
          existential: 'moods/Existential.jpeg',
          dark: 'moods/Dark%20%26%20Twisted.jpeg',
          nostalgic: 'moods/Nostalgic.jpeg',
          cozy: 'moods/Cozy.jpeg',
          mindbending: 'moods/Mind-Bending.jpeg'
        };
        resultsBgOverlay.style.backgroundImage = `url('${MOOD_IMAGES[mood]}')`;
      }

      // Show section, reset grid
      resultsArea.style.display = 'block';
      moviesGrid.innerHTML = '';
      moviesGrid.style.display = 'none';
      movieLoader.style.display = 'grid';
      reelSection.style.display = 'none';

      activeMoodTitle.textContent = `${t.moodNames[mood] || mood} ${t.archiveSuffix}`;
      if (resultsCountLabel) resultsCountLabel.textContent = t.resultsCount;

      setTimeout(() => {
        resultsArea.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);

      try {
        const movies = await window.MoodimDB.fetchMoviesForMood(mood);
        window.currentRecommendedMovies = movies;

        if (resultsCountLabel) {
          resultsCountLabel.textContent = `${movies.length} ${currentLang === 'tr' ? 'FİLM BULUNDU' : 'FILMS FOUND'}`;
        }

        moviesGrid.innerHTML = '';
        if (movies.length === 0) {
          moviesGrid.innerHTML = `<p class="no-results" style="color:var(--color-text-muted);grid-column:1/-1;padding:2rem 0">Archive temporarily unavailable.</p>`;
        } else {
          movies.forEach(movie => {
            moviesGrid.appendChild(createMovieCard(movie));
          });
        }

        movieLoader.style.display = 'none';
        moviesGrid.style.display = 'grid';

        // Dynamic backdrop on hero
        if (heroBackdrop && movies.length > 0 && movies[0].backdrop) {
          heroBackdrop.style.backgroundImage = `url('${movies[0].backdrop}')`;
        }

        // Build filmstrip & reveal Reel section
        populateFilmstrip(movies);
        reelSection.style.display = 'block';
        reelSection.classList.remove('visible');
        requestAnimationFrame(() => reelSection.classList.add('visible'));

      } catch (e) {
        console.error('Mood loading failed:', e);
        movieLoader.style.display = 'none';
        moviesGrid.style.display = 'grid';
        moviesGrid.innerHTML = `<p class="no-results" style="color:var(--color-text-muted);grid-column:1/-1;padding:2rem 0">Error retrieving archive. Check console.</p>`;
      }
    });
  });
}

// ─── 10. MOVIE CARD FACTORY ───────────────────────────────────────────────────
function createMovieCard(movie, badgeLabel = '') {
  const card = document.createElement('button');
  card.className = 'movie-card';
  card.setAttribute('aria-label', `Show details for ${movie.title}`);

  // Resolve bilingual reason
  let reasonText = '';
  if (movie.reason) {
    if (typeof movie.reason === 'object') {
      reasonText = movie.reason[currentLang] || movie.reason.en || '';
    } else {
      reasonText = movie.reason;
    }
  }

  const reasonEnText = (typeof movie.reason === 'object') ? (movie.reason.en || '') : reasonText;
  const reasonTrText = (typeof movie.reason === 'object') ? (movie.reason.tr || '') : reasonText;

  card.innerHTML = `
    <div class="movie-poster-wrap">
      <span class="movie-rating-badge">★ ${movie.rating}</span>
      <img 
        src="${movie.poster}" 
        alt="${movie.title} Poster" 
        class="movie-poster-img" 
        loading="lazy"
        onerror="this.src='https://images.unsplash.com/photo-1485846234645-a62644f84728?w=500&auto=format&fit=crop&q=60'"
      >
    </div>
    <div class="movie-card-info">
      <div class="movie-title-row">
        <h4 class="movie-card-title">${movie.title}</h4>
        <span class="movie-card-year">${movie.year}</span>
      </div>
      <span class="movie-card-genres">${movie.genres}</span>
      <p class="movie-card-reason" data-reason-en="${reasonEnText}" data-reason-tr="${reasonTrText}">${reasonText}</p>
    </div>
  `;

  card.addEventListener('click', () => openMovieModal(movie, badgeLabel));
  return card;
}

// ─── 11. RICH MOVIE SPOTLIGHT MODAL ──────────────────────────────────────────
function openMovieModal(movie, badgeLabel = '') {
  const t = TRANSLATIONS[currentLang];
  const modal = document.getElementById('spotlightModal');
  const badge = document.getElementById('modalBadge');
  const poster = document.getElementById('modalPoster');
  const rating = document.getElementById('modalRating');
  const title = document.getElementById('modalTitle');
  const year = document.getElementById('modalYear');
  const genres = document.getElementById('modalGenres');
  const director = document.getElementById('modalDirector');
  const runtime = document.getElementById('modalRuntime');
  const cast = document.getElementById('modalCast');
  const reasonEl = document.getElementById('modalReason');
  const overview = document.getElementById('modalOverview');
  const imdbBtn = document.getElementById('modalImdbBtn');

  // Translate labels
  const dirLabel = modal.querySelector('[data-en="DIRECTOR"]');
  const rtLabel = modal.querySelector('[data-en="RUNTIME"]');
  const castLabel = modal.querySelector('[data-en="CAST"]');
  const noteLabel = modal.querySelector('[data-en="CURATOR\'S NOTE:"]');
  const imdbSpan = imdbBtn ? imdbBtn.querySelector('[data-en]') : null;

  if (dirLabel) dirLabel.textContent = t.labelDirector;
  if (rtLabel) rtLabel.textContent = t.labelRuntime;
  if (castLabel) castLabel.textContent = t.labelCast;
  if (noteLabel) noteLabel.textContent = t.curatorNote;
  if (imdbSpan) imdbSpan.textContent = t.imdbBtn;
  if (badge) badge.textContent = badgeLabel || t.tonightsPick;

  // Populate data
  poster.src = movie.poster || '';
  poster.alt = `${movie.title} Poster`;
  poster.onerror = () => {
    poster.src = 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=500&auto=format&fit=crop&q=60';
  };
  rating.textContent = `★ ${movie.rating}`;
  title.textContent = movie.title;
  year.textContent = movie.year;
  genres.textContent = movie.genres;
  director.textContent = movie.director || 'N/A';
  runtime.textContent = movie.runtime ? `${movie.runtime} ${t.mins}` : 'N/A';
  cast.textContent = movie.cast || 'N/A';

  // Reason (bilingual)
  if (movie.reason && typeof movie.reason === 'object') {
    reasonEl.textContent = movie.reason[currentLang] || movie.reason.en || '';
  } else {
    reasonEl.textContent = movie.reason || '';
  }

  overview.textContent = movie.overview || '';

  // IMDb button
  if (imdbBtn) {
    if (movie.imdbLink) {
      imdbBtn.href = movie.imdbLink;
      imdbBtn.style.display = 'inline-block';
    } else {
      imdbBtn.style.display = 'none';
    }
  }

  // If director/cast/runtime are missing (similar movie results), fetch them
  if (!movie.director || movie.director === 'N/A') {
    window.MoodimDB.fetchMovie(movie.id).then(full => {
      if (!full) return;
      director.textContent = full.director || 'N/A';
      runtime.textContent = full.runtime ? `${full.runtime} ${t.mins}` : 'N/A';
      cast.textContent = full.cast || 'N/A';
      if (imdbBtn && full.imdbLink) {
        imdbBtn.href = full.imdbLink;
        imdbBtn.style.display = 'inline-block';
      }
    }).catch(() => {});
  }

  modal.style.display = 'flex';
}

function initModalClose() {
  const spotlightModal = document.getElementById('spotlightModal');
  const closeModalBtn = document.getElementById('closeModalBtn');

  closeModalBtn && closeModalBtn.addEventListener('click', () => {
    spotlightModal.style.display = 'none';
  });

  spotlightModal && spotlightModal.addEventListener('click', (e) => {
    if (e.target === spotlightModal) spotlightModal.style.display = 'none';
  });

  // ESC key closes any open modal
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.modal-overlay').forEach(m => {
        m.style.display = 'none';
      });
    }
  });
}

// ─── 12. SPIN THE REEL ────────────────────────────────────────────────────────
function populateFilmstrip(movies) {
  const track = document.getElementById('filmstripTrack');
  if (!track) return;
  track.innerHTML = '';
  track.style.transition = 'none';
  track.style.transform = 'translateX(0px)';

  const tripleList = [...movies, ...movies, ...movies];
  tripleList.forEach((movie, idx) => {
    const item = document.createElement('div');
    item.className = 'filmstrip-item';
    item.dataset.index = idx % movies.length;
    item.innerHTML = `<img src="${movie.poster}" alt="${movie.title}" loading="lazy" onerror="this.src='https://images.unsplash.com/photo-1485846234645-a62644f84728?w=500&auto=format&fit=crop&q=60'">`;
    track.appendChild(item);
  });
}

function initSpinReel() {
  const spinBtn = document.getElementById('spinBtn');
  const track = document.getElementById('filmstripTrack');
  if (!spinBtn || !track) return;

  spinBtn.addEventListener('click', () => {
    const movies = window.currentRecommendedMovies;
    if (!movies || movies.length === 0) return;

    spinBtn.classList.add('spinning');

    const itemWidth = 100; // 80px + 20px gap
    const targetLocalIdx = Math.floor(Math.random() * movies.length);
    const stopItemIndex = targetLocalIdx + movies.length; // land in middle block
    const viewportCenter = 500;
    const targetX = viewportCenter - (stopItemIndex * itemWidth) - 40;

    // Animate with deceleration
    track.style.transition = 'transform 4s cubic-bezier(0.05, 0.7, 0.2, 1)';
    track.style.transform = `translateX(${targetX}px)`;

    // Highlight items during spin
    const tickInterval = setInterval(() => {
      const matrix = new DOMMatrixReadOnly(window.getComputedStyle(track).transform);
      const currentX = matrix.m41;
      const focusIdx = Math.round((viewportCenter - currentX - 40) / itemWidth);
      track.querySelectorAll('.filmstrip-item').forEach((item, i) => {
        item.classList.toggle('focused', i === focusIdx);
      });
    }, 80);

    setTimeout(() => {
      clearInterval(tickInterval);
      spinBtn.classList.remove('spinning');

      // Clear all focused, highlight winner
      track.querySelectorAll('.filmstrip-item').forEach(item => item.classList.remove('focused'));
      const allItems = track.querySelectorAll('.filmstrip-item');
      if (allItems[stopItemIndex]) allItems[stopItemIndex].classList.add('focused');

      // Show spotlight modal after brief pause
      setTimeout(() => {
        const t = TRANSLATIONS[currentLang];
        openMovieModal(movies[targetLocalIdx], t.tonightsPick);
      }, 500);
    }, 4100);
  });
}

// ─── 13. SIMILAR MOVIE SEARCH ─────────────────────────────────────────────────
function initSimilarMovieSearch() {
  const searchInput = document.getElementById('movieSearchInput');
  const clearBtn = document.getElementById('clearSearchBtn');
  const suggest = document.getElementById('searchSuggest');
  const resultsArea = document.getElementById('similarResultsArea');
  const searchedTitle = document.getElementById('searchedMovieTitle');
  const similarLoader = document.getElementById('similarLoader');
  const similarGrid = document.getElementById('similarMoviesGrid');
  const countLabel = document.getElementById('similarCountLabel');

  if (!searchInput) return;
  let debounceTimer = null;

  searchInput.addEventListener('input', () => {
    const query = searchInput.value.trim();
    clearBtn.style.display = query ? 'block' : 'none';
    if (!query) { suggest.style.display = 'none'; return; }

    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(async () => {
      const matches = await window.MoodimDB.searchMovie(query);
      if (matches.length === 0) { suggest.style.display = 'none'; return; }

      suggest.innerHTML = '';
      matches.forEach(match => {
        const item = document.createElement('button');
        item.className = 'suggest-item';
        item.innerHTML = `
          <img src="${match.poster}" alt="" class="suggest-poster" onerror="this.src='https://images.unsplash.com/photo-1485846234645-a62644f84728?w=500&auto=format&fit=crop&q=60'">
          <div class="suggest-info">
            <span class="suggest-title">${match.title}</span>
            <span class="suggest-year">${match.year}</span>
          </div>
        `;
        item.addEventListener('click', () => executeSimilarFinder(match));
        suggest.appendChild(item);
      });
      suggest.style.display = 'flex';
    }, 320);
  });

  const executeSimilarFinder = async (movie) => {
    const t = TRANSLATIONS[currentLang];
    suggest.style.display = 'none';
    searchInput.value = movie.title;

    resultsArea.style.display = 'block';
    similarGrid.innerHTML = '';
    similarGrid.style.display = 'none';
    similarLoader.style.display = 'grid';
    searchedTitle.textContent = `${currentLang === 'tr' ? 'Eşleşmeler:' : 'Matches for'} ${movie.title}`;
    if (countLabel) countLabel.textContent = t.similarCount;

    setTimeout(() => resultsArea.scrollIntoView({ behavior: 'smooth', block: 'start' }), 100);

    try {
      const recs = await window.MoodimDB.fetchSimilarMovies(movie.id);
      similarGrid.innerHTML = '';

      if (recs.length === 0) {
        similarGrid.innerHTML = `<p style="color:var(--color-text-muted);grid-column:1/-1;padding:2rem 0">No thematic matches found. Try another movie.</p>`;
      } else {
        recs.forEach(rec => similarGrid.appendChild(createMovieCard(rec)));
      }

      similarLoader.style.display = 'none';
      similarGrid.style.display = 'grid';
    } catch (e) {
      console.error('Similar lookup failed:', e);
      similarLoader.style.display = 'none';
      similarGrid.style.display = 'grid';
      similarGrid.innerHTML = `<p style="color:var(--color-text-muted);grid-column:1/-1;padding:2rem 0">Error connecting to TMDb Archives.</p>`;
    }
  };

  clearBtn && clearBtn.addEventListener('click', () => {
    searchInput.value = '';
    clearBtn.style.display = 'none';
    suggest.style.display = 'none';
    resultsArea.style.display = 'none';
  });

  document.addEventListener('click', (e) => {
    if (e.target !== searchInput && !suggest.contains(e.target)) {
      suggest.style.display = 'none';
    }
  });
}

// ─── 14. DYNAMIC SPOTLIGHT MOVIE ROTATOR ──────────────────────────────────────
const FEATURED_MOVIES = [
  { mood: 'dreamy', id: 194 },
  { mood: 'melancholic', id: 843 },
  { mood: 'adrenaline', id: 339403 },
  { mood: 'existential', id: 157336 },
  { mood: 'dark', id: 141 },
  { mood: 'nostalgic', id: 11216 },
  { mood: 'cozy', id: 8392 },
  { mood: 'mindbending', id: 27205 }
];

let featuredInterval = null;
let currentFeaturedIdx = 0;
let featuredMoviesData = [];

async function initFeaturedSpotlight() {
  const card = document.getElementById('featuredMovieCard');
  if (!card) return;

  const viewBtn = document.getElementById('featuredViewBtn');

  const promises = FEATURED_MOVIES.map(async (item) => {
    try {
      const movie = await window.MoodimDB.fetchMovie(item.id);
      return { ...movie, mood: item.mood };
    } catch (e) {
      console.warn("Failed to prefetch featured movie ID " + item.id, e);
      return null;
    }
  });

  const rawData = await Promise.all(promises);
  featuredMoviesData = rawData.filter(m => m !== null);

  if (featuredMoviesData.length === 0) return;

  // Render the first movie
  renderFeatured(featuredMoviesData[0]);

  // Set up rotation timer
  startFeaturedRotation();

  // Mouse tilt handlers to reset on mouseleave
  card.addEventListener('mouseleave', () => {
    card.style.transform = 'rotateX(0deg) rotateY(0deg) translateY(0px)';
    card.style.transition = 'transform 0.5s ease';
  });
  card.addEventListener('mouseenter', () => {
    card.style.transition = 'none';
  });

  // Click handler to open details
  viewBtn && viewBtn.addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation();
    const currentMovie = featuredMoviesData[currentFeaturedIdx];
    if (currentMovie) {
      const t = TRANSLATIONS[currentLang];
      openMovieModal(currentMovie, t.tonightsPick || "TONIGHT'S PICK");
    }
  });

  card.addEventListener('click', (e) => {
    if (e.target === viewBtn) return;
    const currentMovie = featuredMoviesData[currentFeaturedIdx];
    if (currentMovie) {
      const t = TRANSLATIONS[currentLang];
      openMovieModal(currentMovie, t.tonightsPick || "TONIGHT'S PICK");
    }
  });
}

function startFeaturedRotation() {
  if (featuredInterval) clearInterval(featuredInterval);
  featuredInterval = setInterval(() => {
    currentFeaturedIdx = (currentFeaturedIdx + 1) % featuredMoviesData.length;
    
    const card = document.getElementById('featuredMovieCard');
    if (card) {
      card.style.opacity = '0';
      card.style.transform = 'translateY(10px)';
      card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
      
      setTimeout(() => {
        renderFeatured(featuredMoviesData[currentFeaturedIdx]);
        card.style.opacity = '1';
        card.style.transform = 'translateY(0)';
      }, 600);
    }
  }, 12000);
}

function renderFeatured(movie) {
  const poster = document.getElementById('featuredPoster');
  const title = document.getElementById('featuredTitle');
  const year = document.getElementById('featuredYear');
  const genres = document.getElementById('featuredGenres');
  const rating = document.getElementById('featuredRating');
  const quote = document.getElementById('featuredQuote');
  const moodValue = document.getElementById('featuredMoodValue');

  if (!movie) return;

  const t = TRANSLATIONS[currentLang];

  poster.src = movie.poster;
  title.textContent = movie.title;
  year.textContent = movie.year;
  genres.textContent = movie.genres;
  rating.textContent = `★ ${movie.rating}`;
  
  let reasonText = '';
  if (movie.reason) {
    if (typeof movie.reason === 'object') {
      reasonText = movie.reason[currentLang] || movie.reason.en || '';
    } else {
      reasonText = movie.reason;
    }
  }
  quote.textContent = reasonText;
  
  const moodName = t.moodNames[movie.mood] || movie.mood;
  moodValue.textContent = moodName;
}
