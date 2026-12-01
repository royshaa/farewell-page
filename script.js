// Farewell page: shows a pop-up, then reveals an embedded Instagram Reel.
// No tracking, no cookies, no data collection.
(function () {
  'use strict';

  var EMBED_SCRIPT_URL = 'https://www.instagram.com/embed.js';
  var POPUP_DELAY_MS = 400;     // short pause before the pop-up appears
  var ANIMATION_MS = 350;       // matches the CSS transition duration
  var EMBED_TIMEOUT_MS = 8000;  // after this, highlight the fallback button

  var modal = document.getElementById('modal');
  var dismissButton = document.getElementById('dismiss');
  var main = document.getElementById('main');
  var reel = document.getElementById('reel');
  var fallbackButton = document.getElementById('fallback');
  var fallbackNotice = document.getElementById('fallback-notice');

  var embedRequested = false;

  function openModal() {
    modal.hidden = false;
    // Next frame, so the CSS transition runs
    requestAnimationFrame(function () {
      modal.classList.add('is-open');
      dismissButton.focus();
    });
  }

  function closeModal() {
    if (modal.hidden) {
      return;
    }
    modal.classList.remove('is-open');
    setTimeout(function () {
      modal.hidden = true;
      showMain();
    }, ANIMATION_MS);
  }

  function showMain() {
    main.hidden = false;
    requestAnimationFrame(function () {
      main.classList.add('is-visible');
    });
    loadInstagramEmbed();
  }

  function showFallback() {
    fallbackButton.classList.add('is-highlighted');
    fallbackNotice.hidden = false;
  }

  function embedRendered() {
    return reel.querySelector('iframe') !== null;
  }

  function loadInstagramEmbed() {
    if (embedRequested) {
      return;
    }
    embedRequested = true;

    // If Instagram's script is already present, ask it to process the page
    if (window.instgrm && window.instgrm.Embeds) {
      window.instgrm.Embeds.process();
    } else {
      var script = document.createElement('script');
      script.src = EMBED_SCRIPT_URL;
      script.async = true;
      script.onload = function () {
        if (window.instgrm && window.instgrm.Embeds) {
          window.instgrm.Embeds.process();
        }
      };
      script.onerror = showFallback;
      document.body.appendChild(script);
    }

    // The embed can fail silently (blocked, private Reel, strict privacy settings)
    setTimeout(function () {
      if (!embedRendered()) {
        showFallback();
      }
    }, EMBED_TIMEOUT_MS);
  }

  dismissButton.addEventListener('click', closeModal);

  // Clicking anywhere outside the card also closes the pop-up
  modal.addEventListener('click', function (event) {
    if (event.target === modal) {
      closeModal();
    }
  });

  // Keyboard: Escape closes, Tab stays on the single button
  modal.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') {
      closeModal();
    } else if (event.key === 'Tab') {
      event.preventDefault();
      dismissButton.focus();
    }
  });

  setTimeout(openModal, POPUP_DELAY_MS);
})();
