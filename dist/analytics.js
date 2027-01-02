(() => {
  const key = 'mnd-navigator-analytics';
  const toggle = document.getElementById('analytics-toggle');
  const status = document.getElementById('analytics-status');
  let enabled;

  function render() {
    toggle.setAttribute('aria-checked', String(enabled));
    document.getElementById('analytics-state').textContent = enabled ? 'On' : 'Off';
  }

  function storageUnavailable() {
    toggle.hidden = true;
    status.textContent = 'Browser storage unavailable. Analytics will stay off on page loads without storage.';
  }

  if (toggle) toggle.closest('.analytics-choice').hidden = false;
  try {
    enabled = localStorage.getItem(key) !== 'off';
  } catch {
    if (toggle) storageUnavailable();
    return;
  }

  if (toggle) render();
  toggle?.addEventListener('click', () => {
    try {
      localStorage.setItem(key, enabled ? 'off' : 'on');
    } catch {
      status.textContent = 'Could not save your choice. Your setting has not changed.';
      return;
    }
    enabled = !enabled;
    render();
    status.textContent = 'Analytics will be ' + (enabled ? 'on' : 'off') + ' from the next page load.';
  });

  if (enabled && location.protocol !== 'file:') {
    const beacon = document.createElement('script');
    beacon.src = 'https://static.cloudflareinsights.com/beacon.min.js';
    beacon.dataset.cfBeacon = JSON.stringify({ token: '89f17a87ad844913835f1d39e9137c40' });
    document.head.appendChild(beacon);
  }
})();
