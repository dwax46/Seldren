/* SELDREN website. Audience toggle and contact forms. */
(function () {
  'use strict';

  // Address that receives form submissions, for example a Formspree form endpoint
  // (https://formspree.io/f/xxxxxxxx). The forms do not send anything until this is set.
  var FORM_ENDPOINT = '';

  var TEXT = {
    sending: 'Sending...',
    success: 'Thank you. We received your details and will be in touch shortly.',
    error: 'Your request could not be sent. Please try again in a moment.'
  };

  var toggles = document.querySelectorAll('.seg[data-mode]');
  var forms = document.querySelectorAll('form[data-pane]');

  function setMode(mode) {
    toggles.forEach(function (btn) {
      btn.setAttribute('aria-pressed', String(btn.getAttribute('data-mode') === mode));
    });
    forms.forEach(function (form) {
      form.hidden = form.getAttribute('data-pane') !== mode;
    });
  }

  // Buttons and links marked with data-mode open the matching form ("buyer" or "mfr").
  document.querySelectorAll('[data-mode]').forEach(function (el) {
    el.addEventListener('click', function () {
      setMode(el.getAttribute('data-mode'));
    });
  });

  function showStatus(form, message, isError) {
    var status = form.querySelector('.form-status');
    if (!status) return;
    status.textContent = message;
    status.classList.toggle('is-error', Boolean(isError));
    status.hidden = false;
  }

  forms.forEach(function (form) {
    form.addEventListener('submit', function (event) {
      event.preventDefault();

      // Spam trap. People never see or fill this field.
      var trap = form.querySelector('input[name="_gotcha"]');
      if (trap && trap.value) {
        form.reset();
        showStatus(form, TEXT.success, false);
        return;
      }

      if (!FORM_ENDPOINT) {
        console.error('SELDREN: set FORM_ENDPOINT in assets/js/main.js to receive form submissions.');
        showStatus(form, TEXT.error, true);
        return;
      }

      var button = form.querySelector('button[type="submit"]');
      var label = button ? button.textContent : '';
      if (button) {
        button.disabled = true;
        button.textContent = TEXT.sending;
      }

      fetch(FORM_ENDPOINT, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' }
      })
        .then(function (response) {
          if (!response.ok) throw new Error('HTTP ' + response.status);
          form.reset();
          showStatus(form, TEXT.success, false);
        })
        .catch(function (err) {
          console.error('SELDREN: form submission failed.', err);
          showStatus(form, TEXT.error, true);
        })
        .finally(function () {
          if (button) {
            button.disabled = false;
            button.textContent = label;
          }
        });
    });
  });
})();
