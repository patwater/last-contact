/* ============================================
   LAST CONTACT — Site JavaScript
   ============================================ */

(function () {
  'use strict';

  // --- Particles ---
  function initParticles() {
    const container = document.querySelector('.particles');
    if (!container) return;
    const count = window.innerWidth < 600 ? 12 : 25;
    for (let i = 0; i < count; i++) {
      const p = document.createElement('div');
      p.className = 'particle';
      p.style.left = Math.random() * 100 + '%';
      p.style.top = (60 + Math.random() * 40) + '%';
      p.style.animationDuration = (15 + Math.random() * 30) + 's';
      p.style.animationDelay = (Math.random() * 20) + 's';
      container.appendChild(p);
    }
  }

  // --- Fade-in on scroll ---
  function initFadeIn() {
    const els = document.querySelectorAll('.fade-in');
    if (!els.length) return;

    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    els.forEach(function (el) { observer.observe(el); });
  }

  // --- Reading progress bar ---
  function initProgress() {
    const bar = document.querySelector('.reading-progress');
    if (!bar) return;
    window.addEventListener('scroll', function () {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.width = docHeight > 0 ? (scrollTop / docHeight * 100) + '%' : '0%';
    });
  }

  // --- Whale Song Audio ---
  function initAudio() {
    const btn = document.querySelector('.audio-control');
    if (!btn) return;

    // NOAA humpback whale song — public domain, served locally
    const audioSrc = 'audio/whale-song.mp3';

    let audio = null;
    let playing = false;
    let userInteracted = false;

    function createAudio() {
      audio = new Audio(audioSrc);
      audio.loop = true;
      audio.volume = 0.25;
      audio.preload = 'auto';
    }

    function toggleAudio() {
      if (!audio) createAudio();
      if (playing) {
        audio.pause();
        btn.classList.add('muted');
        playing = false;
      } else {
        audio.play().then(function () {
          btn.classList.remove('muted');
          playing = true;
          userInteracted = true;
        }).catch(function () {
          // browser blocked autoplay, need user gesture
        });
      }
    }

    btn.addEventListener('click', toggleAudio);

    // Start muted
    btn.classList.add('muted');

    // Persist state across pages
    if (sessionStorage.getItem('whale-audio') === 'playing') {
      // Auto-resume on page load after user started it
      document.addEventListener('click', function resumeOnce() {
        if (!userInteracted) {
          toggleAudio();
        }
        document.removeEventListener('click', resumeOnce);
      }, { once: true });
    }

    // Save state on navigation
    window.addEventListener('beforeunload', function () {
      sessionStorage.setItem('whale-audio', playing ? 'playing' : 'paused');
    });
  }

  // --- Init ---
  document.addEventListener('DOMContentLoaded', function () {
    initParticles();
    initFadeIn();
    initProgress();
    initAudio();
  });
})();
