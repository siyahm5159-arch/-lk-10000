(async () => {
  const grid = document.getElementById('grid');
  const info = document.getElementById('info');
  if (!grid) return;

  const saved = new Set(JSON.parse(localStorage.getItem('blocks_10000') || '[]'));
  let demoMap = {};

  try {
    const res = await fetch('./blocks.json', { cache: 'no-store' });
    if (res.ok) demoMap = await res.json();
  } catch (_) {}

  const updateInfo = () => {
    const demoCount = Object.values(demoMap).filter(v => v && v.status === 'demo').length;
    if (info) {
      info.textContent = demoCount
        ? `${saved.size} / 10000 seçili (${demoCount} demo)`
        : `${saved.size} / 10000 seçili`;
    }
  };

  const frag = document.createDocumentFragment();
  for (let i = 0; i < 10000; i++) {
    const key = String(i + 1);
    const demo = demoMap[key];
    const isDemo = demo && demo.status === 'demo';
    const d = document.createElement(isDemo && demo.url ? 'a' : 'div');

    d.className = 'cell' + (saved.has(i) ? ' on' : '') + (isDemo ? ' demo' : '');
    if (isDemo && demo.url) {
      d.href = demo.url;
      d.target = '_blank';
      d.rel = 'noopener noreferrer';
      d.title = demo.label || `Blok ${key}`; const t = document.createElement('span'); t.textContent = demo.label || ''; d.appendChild(t);

    } else {
      d.onclick = () => {
        if (saved.has(i)) {
          saved.delete(i);
          d.classList.remove('on');
        } else {
          saved.add(i);
          d.classList.add('on');
        }
        localStorage.setItem('blocks_10000', JSON.stringify([...saved]));
        updateInfo();
      };
    }
    frag.appendChild(d);
  }

  grid.appendChild(frag);
  updateInfo();
})();
