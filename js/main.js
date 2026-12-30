{
  const $ = (s) => [...document.querySelectorAll(s)];
  const he = window.TEXT_HE;
  const root = document.documentElement;
  const button = document.getElementById('lang');

  // Keep the English text that is already in the page, so switching back needs no second copy.
  const items = [
    ...$('[data-t]').map((el) => ({ el, key: el.dataset.t, get: () => el.textContent, set: (v) => { el.textContent = v; } })),
    ...$('[data-alt]').map((el) => ({ el, key: el.dataset.alt, get: () => el.alt, set: (v) => { el.alt = v; } })),
    ...$('[data-aria]').map((el) => ({ el, key: el.dataset.aria, get: () => el.getAttribute('aria-label'), set: (v) => el.setAttribute('aria-label', v) })),
  ].map((i) => ({ ...i, en: i.get() }));

  const shares = [0, 81, 0, 0, 67, 0, 0]; // Bailey quality check, 22 Dec 2026
  const drawBars = (word) => {
    document.getElementById('bars').replaceChildren(...shares.map((n, i) => {
      const row = document.createElement('div');
      row.className = n ? 'bar hot' : 'bar';
      const name = document.createElement('span');
      name.textContent = `${word} ${i + 1}`;
      const track = document.createElement('i');
      const fill = document.createElement('b');
      fill.style.width = `${n}%`;
      track.append(fill);
      const value = document.createElement('span');
      value.textContent = `${n}%`;
      row.append(name, track, value);
      return row;
    }));
  };

  const show = (lang) => {
    const isHe = lang === 'he';
    root.lang = lang;
    root.dir = isHe ? 'rtl' : 'ltr';
    items.forEach((i) => i.set(isHe ? he[i.key] ?? i.en : i.en));
    button.textContent = isHe ? 'English' : 'עברית';
    button.lang = isHe ? 'en' : 'he';
    drawBars(isHe ? 'שיעור' : 'Lecture');
  };

  // #he in the link opens the Hebrew version directly.
  button.addEventListener('click', () => {
    const next = root.lang === 'he' ? 'en' : 'he';
    show(next);
    location.hash = next;
  });
  addEventListener('hashchange', () => { const l = location.hash.slice(1); if (l === 'he' || l === 'en') show(l); });
  show(location.hash === '#he' ? 'he' : 'en');
}
