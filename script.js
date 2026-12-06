/* ==========================================================================
   MATTHEW & EYLÜL — WEDDING WEBSITE SCRIPT
   --------------------------------------------------------------------------
   Plain JavaScript with no libraries or build step. Everything here is an
   enhancement: the page still shows all its information if JavaScript fails.

   Contents
    1. Settings
    2. Start-up
    3. Mobile navigation
    4. Header shadow and current-section highlight
    5. Gentle reveal animations
    6. Image fallbacks
    7. Placeholder links and pop-up messages
    8. RSVP form (conditional questions, validation, sending, success and errors)
    9. Placeholder checker (add ?check to the address)

   PRIVACY: this script never saves anything in the browser (no cookies,
   localStorage or sessionStorage) and never logs guests' answers.
   ========================================================================== */
(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     1. SETTINGS — the only values you might want to change
     ------------------------------------------------------------------------ */
  const SETTINGS = {
    // While the form's action still contains this text, the form isn't connected to Formspree.
    formPlaceholderId: 'YOUR_FORM_ID',

    // How long to wait for Formspree before showing an error (in milliseconds).
    requestTimeout: 15000,

    // Screen width at which the full menu shows. Must match "75em" in styles.css.
    desktopNavQuery: '(min-width: 75em)',

    // Finds placeholder text such as [WEDDING DATE].
    placeholderPattern: /\[[^[\]]{2,160}\]/
  };

  // Simple email check for typing mistakes. The form service checks again.
  const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  // Shortcuts for finding elements
  function $(selector, scope) {
    return (scope || document).querySelector(selector);
  }

  function $$(selector, scope) {
    return Array.from((scope || document).querySelectorAll(selector));
  }

  function hasPlaceholder(text) {
    return SETTINGS.placeholderPattern.test(text || '');
  }


  /* ------------------------------------------------------------------------
     2. START-UP
     ------------------------------------------------------------------------ */
  function init() {
    initNavigation();
    initHeaderShadow();
    initSectionHighlight();
    initReveal();
    initImageFallbacks();
    markPlaceholderLinks(document);
    initRsvpForm();
    initPlaceholderChecker();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }


  /* ------------------------------------------------------------------------
     3. MOBILE NAVIGATION
     The "Menu" button opens and closes the list of links on smaller screens.
     It closes again when a link is chosen, when Escape is pressed, or when
     you click or tab away from the header.
     ------------------------------------------------------------------------ */
  function initNavigation() {
    const header = $('#site-header');
    const toggle = $('.nav-toggle');
    const menu = $('#site-menu');
    if (!header || !toggle || !menu) return;

    const desktop = window.matchMedia(SETTINGS.desktopNavQuery);

    function isOpen() {
      return toggle.getAttribute('aria-expanded') === 'true';
    }

    function openMenu() {
      toggle.setAttribute('aria-expanded', 'true');
      menu.classList.add('is-open');
    }

    function closeMenu(returnFocus) {
      if (!isOpen()) return;
      toggle.setAttribute('aria-expanded', 'false');
      menu.classList.remove('is-open');
      if (returnFocus) toggle.focus();
    }

    toggle.addEventListener('click', function () {
      if (isOpen()) {
        closeMenu(false);
      } else {
        openMenu();
      }
    });

    // Close after a link is chosen
    menu.addEventListener('click', function (event) {
      if (event.target.closest('a')) closeMenu(false);
    });

    // Close with the Escape key and put focus back on the Menu button
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && isOpen()) closeMenu(true);
    });

    // Close when clicking or tapping anywhere outside the header
    document.addEventListener('click', function (event) {
      if (isOpen() && !header.contains(event.target)) closeMenu(false);
    });

    // Close when keyboard focus moves to something outside the header
    header.addEventListener('focusout', function (event) {
      if (isOpen() && event.relatedTarget && !header.contains(event.relatedTarget)) {
        closeMenu(false);
      }
    });

    // Tidy up if the window is widened to desktop size while the menu is open
    const onWidthChange = function (event) {
      if (event.matches) closeMenu(false);
    };
    if (desktop.addEventListener) {
      desktop.addEventListener('change', onWidthChange);
    } else if (desktop.addListener) {
      desktop.addListener(onWidthChange); // older Safari
    }
  }


  /* ------------------------------------------------------------------------
     4. HEADER SHADOW AND CURRENT-SECTION HIGHLIGHT
     ------------------------------------------------------------------------ */
  function initHeaderShadow() {
    const header = $('#site-header');
    if (!header) return;

    let waiting = false;
    const update = function () {
      header.classList.toggle('is-scrolled', window.scrollY > 8);
      waiting = false;
    };

    window.addEventListener('scroll', function () {
      if (!waiting) {
        waiting = true;
        window.requestAnimationFrame(update);
      }
    }, { passive: true });

    update();
  }

  // Marks the menu link for the section in the middle of the screen
  // with aria-current="true" (styled with a gold underline).
  function initSectionHighlight() {
    const links = $$('.site-nav__list a[href^="#"]');
    if (!links.length || !('IntersectionObserver' in window)) return;

    const sections = $$('main section[id], footer[id]');

    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        const id = entry.target.id;
        links.forEach(function (link) {
          if (link.getAttribute('href') === '#' + id) {
            link.setAttribute('aria-current', 'true');
          } else {
            link.removeAttribute('aria-current');
          }
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });

    sections.forEach(function (section) {
      observer.observe(section);
    });
  }


  /* ------------------------------------------------------------------------
     5. GENTLE REVEAL ANIMATIONS
     Items with class="reveal" fade up as they scroll into view. Skipped
     entirely if the visitor prefers reduced motion.
     ------------------------------------------------------------------------ */
  function initReveal() {
    const items = $$('.reveal');
    if (!items.length) return;

    const showAll = function () {
      items.forEach(function (item) {
        item.classList.add('is-visible');
      });
    };

    if (reducedMotion.matches || !('IntersectionObserver' in window)) {
      showAll();
      return;
    }

    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0 });

    items.forEach(function (item) {
      observer.observe(item);
    });

    // Make sure nothing stays hidden when printing
    window.addEventListener('beforeprint', showAll);
  }


  /* ------------------------------------------------------------------------
     6. IMAGE FALLBACKS
     If a photo is missing or misspelt, show a soft "Photo coming soon"
     panel instead of a broken-image icon. The alt text stays available
     to screen readers.
     ------------------------------------------------------------------------ */
  function initImageFallbacks() {
    $$('.frame img').forEach(function (img) {
      const frame = img.closest('.frame');
      const markMissing = function () {
        frame.classList.add('is-missing');
      };

      if (img.complete && img.naturalWidth === 0) markMissing();
      img.addEventListener('error', markMissing);
      img.addEventListener('load', function () {
        frame.classList.remove('is-missing');
      });
    });
  }


  /* ------------------------------------------------------------------------
     7. PLACEHOLDER LINKS AND POP-UP MESSAGES
     A link whose address is still a placeholder such as [GIFT LIST LINK]
     shows a friendly message instead of leading to a "page not found" error.
     ------------------------------------------------------------------------ */
  let toastTimer = null;
  let toastClearTimer = null;

  function showToast(message) {
    const toast = $('#toast');
    if (!toast) return;

    window.clearTimeout(toastTimer);
    window.clearTimeout(toastClearTimer);
    toast.textContent = message;
    toast.classList.add('is-visible');

    toastTimer = window.setTimeout(function () {
      toast.classList.remove('is-visible');
      toastClearTimer = window.setTimeout(function () {
        toast.textContent = '';
      }, 400);
    }, 4500);
  }

  function markPlaceholderLinks(scope) {
    $$('a[href]', scope).forEach(function (link) {
      if (!hasPlaceholder(link.getAttribute('href'))) return;
      if (link.classList.contains('is-placeholder-link')) return;

      link.classList.add('is-placeholder-link');
      link.setAttribute('aria-disabled', 'true');
      link.addEventListener('click', function (event) {
        event.preventDefault();
        showToast('This link hasn’t been added yet — please check back soon.');
      });
    });
  }


  /* ------------------------------------------------------------------------
     8. RSVP FORM
     - Shows food, access and music questions only to guests who are coming.
     - Shows the "other guests" box only when replying for more than one person.
     - Checks answers before sending and explains anything that needs fixing.
     - Sends the reply to Formspree and shows a clear success or error message.

     Client-side checks only help guests avoid mistakes. They are NOT a
     security control: anyone can bypass browser code, so the form service
     must (and does) do its own checks and spam filtering.
     ------------------------------------------------------------------------ */
  function initRsvpForm() {
    const form = $('#rsvp-form');
    if (!form) return;

    // Use our own friendly messages instead of the browser's pop-ups.
    // (Without JavaScript, the browser's built-in "required" checks still apply.)
    form.noValidate = true;

    const el = {
      summary: $('#rsvp-error-summary'),
      summaryList: $('#rsvp-error-list'),
      status: $('#rsvp-status'),
      submit: $('#rsvp-submit'),
      submitLabel: $('#rsvp-submit .btn__label'),
      success: $('#rsvp-success'),
      successTitle: $('#rsvp-success-title'),
      successMessage: $('#rsvp-success-message'),
      another: $('#rsvp-another'),
      attendingDetails: $('#attending-details'),
      guestNamesField: $('#guest-names-field'),
      errorTemplate: $('#rsvp-error-template'),
      firstField: $('#invite-code') || $('#full-name')
    };

    const field = {
      name: $('#full-name'),
      email: $('#email'),
      attendance: $$('input[name="attendance"]', form),
      guestCount: $('#guest-count'),
      guestNames: $('#guest-names'),
      privacy: $('#privacy')
    };

    const defaultSubmitLabel = el.submitLabel ? el.submitLabel.textContent : 'Send RSVP';
    let hasTriedToSubmit = false;
    let isSending = false;

    // --- Answers that change which questions are shown -------------------
    function isAttending() {
      // The first radio button is "Joyfully accept"
      return Boolean(field.attendance[0] && field.attendance[0].checked);
    }

    function needsGuestNames() {
      return Number(field.guestCount && field.guestCount.value) > 1;
    }

    // Hidden questions are also disabled, so they aren't sent to Formspree.
    function setVisible(container, visible) {
      if (!container) return;
      container.hidden = !visible;
      $$('input, select, textarea', container).forEach(function (control) {
        control.disabled = !visible;
      });
    }

    function updateConditionalQuestions() {
      setVisible(el.attendingDetails, isAttending());
      setVisible(el.guestNamesField, needsGuestNames());
    }

    // --- Validation rules, in the order the questions appear ---------------
    // Each rule returns an error message, or an empty string if all is well.
    // The wording of each message is in index.html (data-error-... attributes).
    const rules = [
      {
        control: field.name,
        errorId: 'full-name-error',
        test: function () {
          return field.name.value.trim() ? '' : field.name.dataset.errorRequired;
        }
      },
      {
        control: field.email,
        errorId: 'email-error',
        test: function () {
          const value = field.email.value.trim();
          if (!value) return field.email.dataset.errorRequired;
          return EMAIL_PATTERN.test(value) ? '' : field.email.dataset.errorFormat;
        }
      },
      {
        control: field.attendance[0],
        errorId: 'attendance-error',
        group: $('#attendance-group'),
        test: function () {
          const answered = field.attendance.some(function (radio) { return radio.checked; });
          return answered ? '' : field.attendance[0].dataset.errorRequired;
        }
      },
      {
        control: field.guestCount,
        errorId: 'guest-count-error',
        test: function () {
          return field.guestCount.value ? '' : field.guestCount.dataset.errorRequired;
        }
      },
      {
        control: field.guestNames,
        errorId: 'guest-names-error',
        test: function () {
          if (!needsGuestNames()) return '';
          return field.guestNames.value.trim() ? '' : field.guestNames.dataset.errorRequired;
        }
      },
      {
        control: field.privacy,
        errorId: 'privacy-error',
        test: function () {
          return field.privacy.checked ? '' : field.privacy.dataset.errorRequired;
        }
      }
    ].filter(function (rule) {
      return rule.control && document.getElementById(rule.errorId);
    });

    function showFieldError(rule, message) {
      const errorEl = document.getElementById(rule.errorId);
      const wrapper = rule.group || rule.control.closest('.field');

      errorEl.textContent = '';
      if (message) {
        const prefix = document.createElement('span');
        prefix.className = 'visually-hidden';
        prefix.textContent = 'Error: ';
        errorEl.append(prefix, document.createTextNode(message));
      }
      errorEl.hidden = !message;

      if (wrapper) wrapper.classList.toggle('has-error', Boolean(message));

      // Radio buttons are described by their group instead
      if (!rule.group) {
        if (message) {
          rule.control.setAttribute('aria-invalid', 'true');
        } else {
          rule.control.removeAttribute('aria-invalid');
        }
      }
    }

    function validateAll() {
      const problems = [];
      rules.forEach(function (rule) {
        const message = rule.test() || '';
        showFieldError(rule, message);
        if (message) problems.push({ rule: rule, message: message });
      });
      return problems;
    }

    function focusQuestion(control) {
      control.focus({ preventScroll: true });
      const target = control.closest('.field') || control;
      target.scrollIntoView({ block: 'center', behavior: reducedMotion.matches ? 'auto' : 'smooth' });
    }

    // The box at the top of the form listing everything that needs fixing
    function renderSummary(problems) {
      if (!el.summary || !el.summaryList) return;

      el.summaryList.textContent = '';
      problems.forEach(function (problem) {
        const item = document.createElement('li');
        const link = document.createElement('a');
        link.href = '#' + problem.rule.control.id;
        link.textContent = problem.message;
        link.addEventListener('click', function (event) {
          event.preventDefault();
          focusQuestion(problem.rule.control);
        });
        item.append(link);
        el.summaryList.append(item);
      });
      el.summary.hidden = problems.length === 0;
    }

    function clearAllErrors() {
      rules.forEach(function (rule) {
        showFieldError(rule, '');
      });
      renderSummary([]);
    }

    // --- Messages after sending --------------------------------------------
    function clearStatus() {
      if (el.status) el.status.textContent = '';
    }

    function showStatus(detail) {
      if (!el.status) return;
      el.status.textContent = '';

      if (el.errorTemplate && el.errorTemplate.content) {
        const message = el.errorTemplate.content.cloneNode(true);
        const slot = message.querySelector('[data-slot="detail"]');
        if (slot) slot.textContent = detail;
        el.status.append(message);
        markPlaceholderLinks(el.status);
      } else {
        el.status.textContent = 'Sorry — your RSVP wasn’t sent. ' + detail;
      }
    }

    function setSending(sending) {
      isSending = sending;
      el.submit.classList.toggle('is-loading', sending);
      if (sending) {
        el.submit.setAttribute('aria-disabled', 'true');
      } else {
        el.submit.removeAttribute('aria-disabled');
      }
      if (el.submitLabel) el.submitLabel.textContent = sending ? 'Sending…' : defaultSubmitLabel;
      form.setAttribute('aria-busy', String(sending));
    }

    function showSuccess() {
      // Work out the message before the form is cleared
      const firstName = field.name.value.trim().split(/\s+/)[0] || '';
      const message = isAttending() ? el.success.dataset.messageAccept : el.success.dataset.messageDecline;

      el.successTitle.textContent = firstName ? 'Thank you, ' + firstName + '!' : 'Thank you!';
      el.successMessage.textContent = message || 'Your RSVP has been sent.';

      // Clear the answers from the page (nothing is kept in the browser)
      form.reset();
      hasTriedToSubmit = false;
      clearAllErrors();
      clearStatus();
      updateConditionalQuestions();

      form.hidden = true;
      el.success.hidden = false;
      el.success.focus();
    }

    // --- Talking to Formspree ---------------------------------------------
    async function sendToFormService(url, data) {
      const controller = typeof AbortController === 'function' ? new AbortController() : null;
      const timer = controller
        ? window.setTimeout(function () { controller.abort(); }, SETTINGS.requestTimeout)
        : null;

      try {
        return await fetch(url, {
          method: 'POST',
          body: data,
          headers: { Accept: 'application/json' },
          signal: controller ? controller.signal : undefined
        });
      } finally {
        if (timer) window.clearTimeout(timer);
      }
    }

    async function describeServerError(response) {
      if (response.status === 429) {
        return 'Lots of replies were sent at once. Please wait a minute and try again.';
      }

      let detail = '';
      try {
        const data = await response.json();
        if (data && Array.isArray(data.errors)) {
          detail = data.errors
            .map(function (item) { return item && item.message; })
            .filter(Boolean)
            .join(' ');
        } else if (data && typeof data.error === 'string') {
          detail = data.error;
        }
      } catch (error) {
        // The reply wasn't JSON — fall back to the general message below
      }

      return detail
        ? 'Our form service said: ' + detail
        : 'Our form service returned an error (code ' + response.status + ').';
    }

    function isFormConnected() {
      const action = form.getAttribute('action') || '';
      return action.indexOf('https://') === 0 &&
        action.indexOf(SETTINGS.formPlaceholderId) === -1 &&
        !hasPlaceholder(action);
    }

    // --- Events --------------------------------------------------------------
    function onAnswerChanged() {
      updateConditionalQuestions();
      if (hasTriedToSubmit) renderSummary(validateAll());
    }

    form.addEventListener('input', onAnswerChanged);
    form.addEventListener('change', onAnswerChanged);

    form.addEventListener('submit', async function (event) {
      event.preventDefault();
      if (isSending) return;

      hasTriedToSubmit = true;
      clearStatus();
      updateConditionalQuestions();

      const problems = validateAll();
      renderSummary(problems);
      if (problems.length) {
        el.summary.focus();
        return;
      }

      if (!isFormConnected()) {
        console.warn('RSVP form: replace YOUR_FORM_ID in index.html with your Formspree form ID. See README.md, "Configure Formspree".');
        showStatus('This RSVP form hasn’t been connected to our form service yet, so your reply couldn’t be sent.');
        return;
      }

      setSending(true);
      try {
        const response = await sendToFormService(form.getAttribute('action'), new FormData(form));
        if (response.ok) {
          showSuccess();
        } else {
          showStatus(await describeServerError(response));
        }
      } catch (error) {
        showStatus(error && error.name === 'AbortError'
          ? 'Our form service took too long to reply. Please check your internet connection.'
          : 'We couldn’t reach our form service. Please check your internet connection.');
      } finally {
        setSending(false);
      }
    });

    if (el.another) {
      el.another.addEventListener('click', function () {
        el.success.hidden = true;
        form.hidden = false;
        if (el.firstField) el.firstField.focus();
      });
    }

    // Browsers sometimes restore earlier answers (for example after "Back")
    window.addEventListener('pageshow', updateConditionalQuestions);
    updateConditionalQuestions();
  }


  /* ------------------------------------------------------------------------
     9. PLACEHOLDER CHECKER
     Open the site with ?check on the end of the address, for example:
       http://localhost:8000/?check   or   index.html?check
     Every remaining [PLACEHOLDER] is highlighted in yellow and a summary box
     appears. Placeholders hidden in links, images and page settings are
     listed in the browser console (press F12 → Console).
     ------------------------------------------------------------------------ */
  function initPlaceholderChecker() {
    if (!new URLSearchParams(window.location.search).has('check')) return;

    const globalPattern = new RegExp(SETTINGS.placeholderPattern.source, 'g');
    const labels = new Set();
    let highlighted = 0;

    // 1. Visible text
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode: function (node) {
        const parent = node.parentElement;
        if (!parent || parent.closest('script, style, noscript, template, .placeholder-panel')) {
          return NodeFilter.FILTER_REJECT;
        }
        return hasPlaceholder(node.nodeValue) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
      }
    });

    const textNodes = [];
    while (walker.nextNode()) textNodes.push(walker.currentNode);

    textNodes.forEach(function (node) {
      const text = node.nodeValue;
      const fragment = document.createDocumentFragment();
      let lastIndex = 0;
      let match;

      globalPattern.lastIndex = 0;
      while ((match = globalPattern.exec(text)) !== null) {
        fragment.append(text.slice(lastIndex, match.index));
        const mark = document.createElement('mark');
        mark.className = 'placeholder-mark';
        mark.textContent = match[0];
        fragment.append(mark);
        labels.add(match[0]);
        highlighted += 1;
        lastIndex = match.index + match[0].length;
      }
      fragment.append(text.slice(lastIndex));
      node.replaceWith(fragment);
    });

    // 2. Hidden places: page title, links, images, social-sharing tags, messages
    const hidden = [];
    if (hasPlaceholder(document.title)) hidden.push({ where: '<title>', value: document.title });

    const attributes = ['href', 'src', 'alt', 'content', 'title', 'data-message-accept', 'data-message-decline'];
    $$('*').forEach(function (element) {
      attributes.forEach(function (name) {
        const value = element.getAttribute(name);
        if (value && hasPlaceholder(value)) {
          hidden.push({ where: '<' + element.tagName.toLowerCase() + ' ' + name + '>', value: value });
        }
      });
    });

    const form = $('#rsvp-form');
    const formConnected = form && (form.getAttribute('action') || '').indexOf(SETTINGS.formPlaceholderId) === -1;

    // 3. Summary panel
    const panel = document.createElement('div');
    panel.className = 'placeholder-panel';
    panel.setAttribute('role', 'status');

    const lines = [
      highlighted + ' placeholder' + (highlighted === 1 ? '' : 's') + ' highlighted on the page (' + labels.size + ' different labels).',
      hidden.length + ' more in links, images or page settings — see the browser console.',
      formConnected ? 'RSVP form: connected to a form service.' : 'RSVP form: not connected yet (replace YOUR_FORM_ID).'
    ];
    lines.forEach(function (line) {
      const p = document.createElement('p');
      p.textContent = line;
      panel.append(p);
    });

    const close = document.createElement('button');
    close.type = 'button';
    close.textContent = 'Close';
    close.addEventListener('click', function () { panel.remove(); });
    panel.append(close);
    document.body.append(panel);

    /* eslint-disable no-console */
    console.groupCollapsed('Placeholder check: ' + labels.size + ' labels on the page, ' + hidden.length + ' hidden');
    console.table(Array.from(labels).map(function (label) { return { placeholder: label }; }));
    console.table(hidden);
    console.groupEnd();
    /* eslint-enable no-console */
  }
})();
