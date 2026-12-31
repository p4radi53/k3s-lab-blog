// Post list filters
const filters = document.querySelector('.filters');
if (filters) {
  const rows = [...document.querySelectorAll('.row')].map((el) => ({ el, tag: el.dataset.tags.split('|'), year: [el.dataset.year] }));
  const query = new URLSearchParams(location.search);
  const picked = { tag: query.get('tag') || '', year: query.get('year') || '' };
  const matches = (row, want) => Object.entries(want).every(([key, value]) => !value || row[key].includes(value));
  const groups = [...filters.querySelectorAll('[data-filter]')];
  // Ignore values in the address that no post has.
  for (const group of groups) {
    if (![...group.children].some((b) => b.dataset.value === picked[group.dataset.filter])) picked[group.dataset.filter] = '';
  }
  const update = () => {
    let shown = 0;
    for (const row of rows) { const ok = matches(row, picked); row.el.hidden = !ok; shown += ok; }
    for (const group of groups) {
      const key = group.dataset.filter;
      for (const button of group.children) {
        button.setAttribute('aria-pressed', button.dataset.value === picked[key]);
        button.querySelector('.n').textContent = rows.filter((row) => matches(row, { ...picked, [key]: button.dataset.value })).length;
      }
    }
    document.querySelector('.empty').hidden = shown > 0;
    document.getElementById('count').textContent = shown + (shown === 1 ? ' post' : ' posts');
  };
  filters.addEventListener('click', (event) => {
    const button = event.target.closest('button');
    if (!button) return;
    picked[button.parentElement.dataset.filter] = button.dataset.value;
    const params = new URLSearchParams(Object.entries(picked).filter(([, value]) => value));
    history.replaceState(null, '', params.size ? `?${params}` : location.pathname);
    update();
  });
  filters.hidden = false;
  update();
}

// Search
const dialog = document.querySelector('.search');
const opener = document.querySelector('.search-open');
const input = dialog.querySelector('input');
const list = dialog.querySelector('ul');
const status = dialog.querySelector('.search-status');
let index;
const render = () => {
  const words = input.value.toLowerCase().split(/\s+/).filter(Boolean);
  const hits = index.filter((post) => {
    const text = [post.title, post.summary, post.text, ...post.tags].join(' ').toLowerCase();
    return words.every((word) => text.includes(word));
  });
  status.textContent = hits.length ? (words.length ? `${hits.length} found` : 'all posts') : 'nothing found';
  list.replaceChildren(...hits.slice(0, 20).map((post) => {
    const item = document.createElement('li');
    const link = document.createElement('a');
    const small = document.createElement('small');
    link.href = post.url;
    link.textContent = post.title;
    small.textContent = post.summary;
    link.append(small);
    item.append(link);
    return item;
  }));
};
const open = async () => {
  if (!dialog.open) dialog.showModal();
  input.select();
  try {
    index ??= await (await fetch(dialog.dataset.index)).json();
    render();
  } catch {
    status.textContent = 'search is not available right now';
  }
};
if (!/Mac|iPhone|iPad/.test(navigator.platform)) opener.querySelector('kbd').textContent = 'Ctrl K';
opener.hidden = false;
opener.addEventListener('click', open);
input.addEventListener('input', () => index && render());
input.addEventListener('keydown', (event) => {
  if (event.key !== 'Enter') return;
  event.preventDefault();
  list.querySelector('a')?.click();
});
dialog.addEventListener('click', (event) => { if (event.target === dialog) dialog.close(); });
document.addEventListener('keydown', (event) => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') { event.preventDefault(); open(); }
});

// Copy buttons on code blocks
if (navigator.clipboard) {
  for (const pre of document.querySelectorAll('.prose pre')) {
    let box = pre.parentElement;
    if (!box.classList.contains('highlight')) {
      box = document.createElement('div');
      pre.before(box);
      box.append(pre);
    }
    box.classList.add('code');
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'copy';
    button.textContent = 'copy';
    button.setAttribute('aria-live', 'polite');
    button.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(pre.innerText.replace(/\n$/, ''));
        button.textContent = 'copied';
      } catch {
        button.textContent = 'failed';
      }
      setTimeout(() => { button.textContent = 'copy'; }, 2000);
    });
    box.append(button);
  }
}

// Heading links copy their address
if (navigator.clipboard) {
  for (const link of document.querySelectorAll('.prose .anchor')) {
    link.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(link.href);
        link.dataset.copied = '';
        setTimeout(() => { delete link.dataset.copied; }, 2000);
      } catch {}
    });
  }
}
