(() => {
  const themeSelect = document.getElementById('theme-select');
  if (themeSelect) {
    themeSelect.closest('label').hidden = false;
    themeSelect.value = document.documentElement.dataset.theme || 'system';
    themeSelect.addEventListener('change', () => {
      const theme = themeSelect.value;
      if (theme === 'system') delete document.documentElement.dataset.theme;
      else document.documentElement.dataset.theme = theme;
      try {
        if (theme === 'system') localStorage.removeItem('engineering-notes-theme');
        else localStorage.setItem('engineering-notes-theme', theme);
      } catch (_) { /* The current document can still change theme. */ }
    });
  }

  document.querySelectorAll('.article-content h2[id], .article-content h3[id]').forEach(heading => {
    const link = document.createElement('a');
    link.className = 'heading-anchor';
    link.href = '#' + heading.id;
    link.setAttribute('aria-label', 'Link to section: ' + heading.textContent);
    link.textContent = '#';
    heading.append(' ', link);
  });

  const feedAddress = document.getElementById('feed-address');
  const copyFeed = document.getElementById('copy-feed');
  const copyStatus = document.getElementById('copy-feed-status');
  if (feedAddress && copyFeed && copyStatus) {
    copyFeed.hidden = false;
    copyFeed.addEventListener('click', async () => {
      copyStatus.textContent = '';
      copyFeed.disabled = true;
      try {
        if (!navigator.clipboard || !navigator.clipboard.writeText) throw new Error('Clipboard unavailable');
        await navigator.clipboard.writeText(feedAddress.value);
        copyStatus.textContent = 'Feed URL copied. Paste it into your RSS reader.';
      } catch (_) {
        feedAddress.focus();
        feedAddress.select();
        copyStatus.textContent = 'Select and copy the feed address above, then paste it into your reader.';
      } finally {
        copyFeed.disabled = false;
      }
    });
  }

  const search = document.getElementById('writing-search');
  if (search) {
    search.closest('label').hidden = false;
    const rows = [...document.querySelectorAll('[data-note]')];
    const status = document.getElementById('search-status');
    search.addEventListener('input', () => {
      const query = search.value.trim().toLowerCase();
      const terms = query.split(/\s+/).filter(Boolean);
      let count = 0;
      rows.forEach(row => {
        row.hidden = !terms.every(term => row.dataset.search.includes(term));
        if (!row.hidden) count++;
      });
      status.hidden = !query;
      status.textContent = count ? count + (count === 1 ? ' note found.' : ' notes found.') : 'No notes match. Try another title or topic.';
    });
  }

  const tabList = document.querySelector('.system-tabs');
  if (tabList) {
    const tabs = [...tabList.querySelectorAll('[role="tab"]')];
    const panels = tabs.map(tab => document.getElementById(tab.getAttribute('aria-controls')));
    const select = (index, focus) => tabs.forEach((tab, i) => {
      const on = i === index;
      tab.setAttribute('aria-selected', String(on));
      tab.tabIndex = on ? 0 : -1;
      panels[i].hidden = !on;
      if (on && focus) { tab.focus(); tab.scrollIntoView({ block: 'nearest', inline: 'nearest' }); }
    });
    document.querySelector('.systems').classList.remove('no-tabs');
    tabList.hidden = false;
    panels.forEach(panel => { panel.setAttribute('role', 'tabpanel'); });
    tabs.forEach((tab, i) => {
      tab.addEventListener('click', () => select(i));
      tab.addEventListener('keydown', event => {
        const move = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[event.key];
        if (move === undefined) return;
        event.preventDefault();
        select((move + tabs.length) % tabs.length, true);
      });
    });
    select(0);
  }

  const loop = document.getElementById('loop');
  if (loop) {
    const say = document.getElementById('ask-text'), yes = document.getElementById('ask-yes'), no = document.getElementById('ask-no');
    const first = say.innerHTML;
    const set = state => {
      loop.dataset.state = state;
      say.innerHTML = state === 'yes' ? '<b>Safari opened.</b> The model saw a fresh frame and can go on.' : state === 'no' ? '<b>Nothing happened.</b> The model was told no.' : first;
      no.hidden = state !== ''; yes.textContent = state ? 'Ask again' : 'Approve';
    };
    yes.addEventListener('click', () => set(loop.dataset.state ? '' : 'yes'));
    no.addEventListener('click', () => { set('no'); yes.focus({ preventScroll: true }); });
    set('');
  }
})();
