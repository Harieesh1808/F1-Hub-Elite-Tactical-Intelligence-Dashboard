/* ================================================================
   F1 HUB — ROOT LANDING PAGE JS
   ================================================================ */
(function() {
  "use strict";

  document.addEventListener('DOMContentLoaded', () => {
    initScrollAnimations();
    initTicker();
    initHeroVideo();
  });

  function initHeroVideo() {
    const video = document.querySelector('.hero-video-bg');
    if (!video) return;

    // Slow down the video playback a bit (0.85x speed)
    video.playbackRate = 0.85;

    // Cut the ending (logo part) for a smooth loop.
    // Adjust endOffset (in seconds) to perfectly trim the F1 logo at the end.
    const endOffset = 2.2; 
    
    video.addEventListener('timeupdate', () => {
      if (video.duration > 0 && video.currentTime >= video.duration - endOffset) {
        video.currentTime = 0.1; // Seek to almost start for smoother transition
        video.play();
      }
    });
  }

  function initScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.module-card').forEach(el => {
      Object.assign(el.style, {
        opacity: '0',
        transform: 'translateY(30px)',
        transition: 'all 0.8s cubic-bezier(0.19, 1, 0.22, 1)'
      });
      observer.observe(el);
    });
  }

  function initTicker() {
    const ticker = document.querySelector('.ticker');
    if (!ticker) return;

    const updates = [
      "NEXT RACE: <span>EMILIA ROMAGNA GRAND PRIX</span> \u2014 ROUND 5 \u2014 IMOLA",
      "CHAMPIONSHIP LEADER: <span>KIMI ANTONELLI</span> \u2014 100 PTS",
      "LATEST NEWS: <span>ANTONELLI</span> WINS THIRD CONSECUTIVE RACE AT MIAMI",
      "WEATHER: IMOLA \u2014 <span>PARTLY CLOUDY</span> 19\u00b0C",
      "CONSTRUCTOR STANDINGS: <span>MERCEDES</span> LEADS FERRARI BY 70 PTS"
    ];

    const content = updates.map(u => `<div class="ticker-item">${u}</div>`).join('');
    ticker.innerHTML = content + content;
  }
})();
