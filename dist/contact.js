(function () {
  const root = document.querySelector('[data-contact]');
  const openers = document.querySelectorAll('[data-contact-open]');
  if (!root || !openers.length || root.dataset.ready) return;
  root.dataset.ready = '1';
  document.body.appendChild(root);

  const form = root.querySelector('form');
  const status = root.querySelector('[data-contact-status]');
  const dialog = root.querySelector('[role="dialog"]');
  let lastFocus = null;

  function showStatus(state, text) {
    status.hidden = false;
    status.dataset.state = state;
    status.textContent = text;
  }

  function resetView() {
    form.hidden = false;
    status.hidden = true;
    status.textContent = '';
    delete status.dataset.state;
  }

  function open(event) {
    event.preventDefault();
    lastFocus = document.activeElement;
    resetView();
    root.hidden = false;
    document.documentElement.style.overflow = 'hidden';
    const field = form.querySelector('input[name="name"]');
    if (field) field.focus();
  }

  function close() {
    root.hidden = true;
    document.documentElement.style.overflow = '';
    if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus();
  }

  openers.forEach((opener) => opener.addEventListener('click', open));
  root.addEventListener('click', (event) => {
    if (event.target.closest('[data-contact-close]')) close();
  });
  document.addEventListener('keydown', (event) => {
    if (root.hidden) return;
    if (event.key === 'Escape') close();
  });

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();
    if (!name || !email || !message) {
      showStatus('err', 'اسم، ایمیل و متن را کامل کنید.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showStatus('err', 'ایمیل را درست وارد کنید.');
      return;
    }

    const button = form.querySelector('[type="submit"]');
    button.disabled = true;
    status.hidden = true;
    try {
      const response = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' }
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok || !data.ok) throw new Error('send');
      form.reset();
      form.hidden = true;
      showStatus('ok', 'پیام شما ارسال شد.');
      if (dialog) dialog.focus();
    } catch {
      showStatus('err', 'ارسال انجام نشد. لطفاً دوباره تلاش کنید.');
    } finally {
      button.disabled = false;
    }
  });
})();
