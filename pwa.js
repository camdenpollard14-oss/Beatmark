/* Offline support and the install bar. The app itself is in index.html. */
{
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
  navigator.storage?.persist?.().catch(() => {});
  const installed = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
  const ios = /iP(hone|ad|od)/.test(navigator.userAgent) || (/Mac/.test(navigator.platform) && navigator.maxTouchPoints > 1);
  const bar = document.createElement('div');
  bar.id = 'install';
  bar.style.cssText = 'display:flex;gap:12px;align-items:center;justify-content:space-between;padding:10px 16px;background:#ffd52e;color:#15171c;font-weight:600';
  const text = document.createElement('span'), button = document.createElement('button');
  button.textContent = 'Install';
  button.style.cssText = 'background:#15171c;color:#fff;flex:none';
  bar.append(text);
  if (ios && !installed) {
    text.textContent = 'Install before you log: tap Share, then Add to Home Screen, and open it from there.';
    document.body.prepend(bar);
  }
  addEventListener('beforeinstallprompt', e => {
    e.preventDefault();
    text.textContent = 'Put Beatmark on your home screen.';
    bar.append(button);
    document.body.prepend(bar);
    button.onclick = async () => { bar.remove(); await e.prompt(); };
  });
  /* sends only the app's address, never any workouts */
  addEventListener('click', async e => {
    const b = e.target.closest('[data-share]');
    if (!b) return;
    const url = location.origin + location.pathname;
    if (navigator.share) {
      try { await navigator.share({ title: 'Beatmark', text: 'Try Beatmark, a free workout tracker:', url }); return; }
      catch (err) { if (err.name === 'AbortError') return; }
    }
    try { await navigator.clipboard.writeText(url); b.textContent = 'Link copied'; }
    catch { b.textContent = url; }
  });
  addEventListener('appinstalled', () => bar.remove());
}
