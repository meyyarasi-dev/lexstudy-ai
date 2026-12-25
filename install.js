(() => {
  const button = document.getElementById('installApp');
  const dialog = document.getElementById('installHelp');
  const instructions = document.getElementById('installInstructions');
  const standalone = window.matchMedia('(display-mode: standalone)');
  let promptEvent = null;
  function installed() {
    return standalone.matches || navigator.standalone === true;
  }
  function refresh() {
    button.hidden = installed();
  }
  window.addEventListener('beforeinstallprompt', e => {
    e.preventDefault();
    promptEvent = e;
    refresh();
  });
  window.addEventListener('appinstalled', () => {
    promptEvent = null;
    button.hidden = true;
    if (dialog.open) dialog.close();
  });
  standalone.addEventListener?.('change', refresh);
  refresh();
  button.addEventListener('click', async () => {
    if (promptEvent) {
      const e = promptEvent;
      promptEvent = null;
      try {
        await e.prompt();
        await e.userChoice;
        return;
      } catch (_) { /* fall back to browser menu instructions */ }
    }
    const apple = /iPhone|iPad|iPod/.test(navigator.userAgent);
    instructions.textContent = apple
      ? 'In Safari, tap Share, then Add to Home Screen.'
      : 'Open this link in Chrome. Tap ⋮ (three dots), then Install app or Add to Home screen. Confirm the installation.';
    if (!dialog.open) dialog.showModal();
  });
  for (const id of ['closeInstall', 'installDone']) {
    document.getElementById(id).addEventListener('click', () => dialog.close());
  }
  if ('serviceWorker' in navigator && window.isSecureContext) {
    navigator.serviceWorker.register('/sw.js', {scope: '/'}).catch(() => {
      // Installation guidance still works if the host or browser blocks workers.
    });
  }
})();
