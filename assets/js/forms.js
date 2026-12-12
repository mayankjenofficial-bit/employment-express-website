/* Employer and Contact forms -> Google Apps Script (apps-script/forms.gs) */
(function () {
  var cfg = window.EE_CONFIG || {};
  var FALLBACK = ' You can also call +91 9774295636 or email career@theemploymentexpress.com.';

  document.querySelectorAll('form[data-ee-form]').forEach(function (form) {
    var type = form.getAttribute('data-ee-form');
    var msg = form.querySelector('.ee-form-msg');
    var btn = form.querySelector('button[type=submit]');
    var label = btn.textContent;
    function show(t, ok) { msg.textContent = t; msg.className = 'ee-form-msg ' + (ok ? 'ok' : 'err'); }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      msg.textContent = ''; msg.className = 'ee-form-msg';
      form.querySelectorAll('.ee-field').forEach(function (f) { f.classList.remove('invalid'); });

      var d = {
        type: type,
        name: form.name.value.trim(),
        phone: form.phone.value.trim(),
        email: form.email ? form.email.value.trim() : '',
        message: form.message.value.trim(),
        website: form.website.value
      };
      var bad = [];
      if (type === 'contact' && !d.name) bad.push('name');
      if (!/^[0-9+()\-\s]{7,20}$/.test(d.phone)) bad.push('phone');
      if (d.email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(d.email)) bad.push('email');
      if (!d.message) bad.push('message');
      if (bad.length) {
        bad.forEach(function (n) { form[n].closest('.ee-field').classList.add('invalid'); });
        show('Please check the highlighted fields.', false);
        form[bad[0]].focus();
        return;
      }
      if (!cfg.formsApiUrl) { show('The form is not connected yet.' + FALLBACK, false); return; }

      btn.disabled = true; btn.textContent = 'Sending…';
      fetch(cfg.formsApiUrl, { method: 'POST', body: JSON.stringify(d) }) // plain-text body: no CORS preflight
        .then(function (r) { return r.json(); })
        .then(function (res) {
          if (res && res.ok) {
            form.reset();
            show(type === 'employer'
              ? 'Thank you. We have received your requirement and will get back to you.'
              : 'Thank you. We have received your message and will get back to you.', true);
          } else {
            show((res && res.error ? res.error : 'Something went wrong.') + FALLBACK, false);
          }
        })
        .catch(function () { show('Could not send right now.' + FALLBACK, false); })
        .then(function () { btn.disabled = false; btn.textContent = label; });
    });
  });
})();
