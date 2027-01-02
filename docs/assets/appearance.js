/* Run before the first paint. Keep the original brightness choice independent of the palette. */
(() => {
  const root = document.documentElement;
  const zh = root.lang.startsWith('zh');
  const label = (cn, en) => zh ? cn : en;
  const modes = [
    ['light', label('浅色', 'Light'), '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4m0-14.2-1.4 1.4M6.3 17.7l-1.4 1.4"/>'],
    ['dark', label('深色', 'Dark'), '<path d="M21 14A9 9 0 0 1 10 3a9 9 0 1 0 11 11Z"/>'],
    ['system', label('跟随系统', 'System'), '<rect x="2.5" y="4" width="19" height="13" rx="2"/><path d="M12 17v3m-4 0h8"/>']
  ];
  const originals = [
    ['leaf', label('叶绿素', 'Chlorophyll')],
    ['cobalt', label('钴蓝', 'Cobalt')],
    ['graphite', label('石墨银', 'Graphite')],
    ['watercolor', label('分子水彩', 'Watercolor')],
    ['amber', label('琥珀纸', 'Amber')],
    ['mist', label('雾蓝', 'Blue mist')]
  ];
  // Preserve the previous default and saved palette identifiers.
  const landscapes = [
    ['seasalt', label('薄荷海盐蓝', 'Sea Salt Mint')],
    ['lagoon', label('珊瑚浅湾', 'Coral Bay')],
    ['dusk', label('鸢尾晚霞', 'Iris Sunset')],
    ['sage', label('鼠尾草杏', 'Sage Apricot')],
    ['peony', label('桃花晨雾', 'Peach Mist')],
    ['aurora', label('松林极光', 'Pine Aurora')],
    ['citrus', label('蜜柑落日', 'Citrus Sun')],
    ['wisteria', label('月光藤萝', 'Moon Wisteria')]
  ];
  const journals = [
    ['npg', label('靛蓝朱砂', 'Indigo & Red'), 'NPG'],
    ['lancet', label('冰川湖蓝', 'Glacier Blue'), 'Lancet'],
    ['nejm', label('孔雀金', 'Teal & Gold'), 'NEJM'],
    ['jama', label('赤陶烟灰', 'Clay & Ash'), 'JAMA'],
    ['aaas', label('松石莓红', 'Teal & Berry'), 'AAAS'],
    ['bmj', label('兰紫青柠', 'Violet & Lime'), 'BMJ'],
    ['jco', label('深海鎏金', 'Navy & Gold'), 'JCO'],
    ['frontiers', label('梅紫橘光', 'Plum & Zest'), 'Frontiers']
  ];
  const figures = [
    ['fig-original', label('原图海蓝', 'Figure Blue')],
    ['fig-frost', label('冰湖桃杏', 'Ice & Apricot')],
    ['fig-tide', label('深潮琥珀', 'Tide & Amber')],
    ['fig-grove', label('松针野莓', 'Pine & Berry')],
    ['fig-lilac', label('藤萝柚光', 'Lilac & Citrus')],
    ['fig-print', label('靛蓝朱橙', 'Ink & Vermilion')]
  ];
  const cns = [
    ['cns-cell-reef', label('海松珊瑚', 'Reef'), 'Cell'],
    ['cns-cell-iris', label('紫堇青瓷', 'Iris'), 'Cell'],
    ['cns-nature-cobalt', label('钴蓝朱红', 'Cobalt'), 'Nature'],
    ['cns-nature-estuary', label('青屿沙金', 'Estuary'), 'Nature'],
    ['cns-science-orbit', label('墨蓝焰橙', 'Orbit'), 'Science'],
    ['cns-science-pulse', label('湖蓝莓红', 'Pulse'), 'Science']
  ];
  const octets = [
    ['oct-sea', label('海洋清风', 'Sea Breeze')],
    ['oct-dusk', label('粉彩紫霞', 'Pastel Dusk')],
    ['oct-forest', label('热带森林', 'Rainforest')],
    ['oct-dawn', label('林滩晓色', 'Forest Dawn')],
    ['oct-tide', label('晨海朝曦', 'Morning Tide')],
    ['oct-autumn', label('秋涧流金', 'Autumn Gold')]
  ];
  const collections = [
    [label('科研八色', 'Octets'), octets],
    [label('自然色谱', 'Nature'), landscapes],
    [label('期刊灵感', 'Journals'), journals],
    [label('论文配色', 'Figures'), figures],
    ['CNS', cns],
    [label('经典配色', 'Classics'), originals]
  ];
  const palettes = [...originals, ...landscapes, ...journals, ...figures, ...cns, ...octets];
  const storageKeys = { mode:'ly-theme', palette:'ly-palette' };
  const read = (key, options) => {
    try {
      const saved = localStorage.getItem(storageKeys[key]);
      if (options.some(([id]) => id === saved)) return saved;
    } catch (_) { /* Preferences still work when storage is unavailable. */ }
    return options[0][0];
  };
  const system = window.matchMedia('(prefers-color-scheme: dark)');
  const settings = {mode:read('mode', modes), palette:read('palette', palettes)};
  const meta = document.querySelector('meta[name=theme-color]');
  let trigger, panel;
  const icon = content => '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round">' + content + '</svg>';
  function apply() {
    const {mode, palette} = settings;
    const theme = mode === 'system' ? (system.matches ? 'dark' : 'light') : mode;
    root.dataset.theme = theme;
    root.dataset.palette = palette;
    if (!trigger) return;
    const [, modeName, glyph] = modes.find(([id]) => id === mode);
    const [,title,reference] = palettes.find(([id]) => id === palette);
    const name = palette.startsWith('cns-') ? reference + ' · ' + title : title;
    trigger.innerHTML = icon(glyph) + '<span class="color-dot" aria-hidden="true"></span>' + icon('<path d="m6 9 6 6 6-6"/>');
    trigger.title = label('外观与配色', 'Appearance') + ' · ' + modeName + ' · ' + name;
    trigger.setAttribute('aria-label', trigger.title);
    for (const input of panel.querySelectorAll('input')) input.checked = settings[input.name] === input.value;
    if (meta) meta.content = getComputedStyle(root).getPropertyValue('--paper').trim();
    window.dispatchEvent(new Event('ly-appearance'));
  }
  apply();
  document.addEventListener('DOMContentLoaded', () => {
    trigger = document.querySelector('[data-theme-toggle]');
    if (!trigger) return;
    const holder = document.createElement('div');
    holder.className = 'appearance';
    trigger.before(holder);
    holder.append(trigger);
    trigger.setAttribute('aria-expanded', 'false');
    trigger.setAttribute('aria-controls', 'appearance-panel');
    panel = document.createElement('div');
    panel.id = 'appearance-panel';
    panel.setAttribute('role','group');
    panel.setAttribute('aria-label',label('外观与配色', 'Appearance'));
    panel.hidden = true;
    const tick = icon('<path d="m5 12 4 4 10-10"/>');
    const choice = (key, value, text, art) =>
      '<label><input type="radio" name="' + key + '" value="' + value + '"><span>' + art + '<span>' + text + '</span>' +
      (key === 'palette' ? tick : '') + '</span></label>';
    const section = ([, rows], index) =>
      '<div role="tabpanel" id="colors-' + index + '" aria-labelledby="collection-' + index + '" hidden>' +
      '<div class="palette-options">' +
      rows.map(([v, n, reference]) => choice('palette', v,
        n + (reference ? '<small>' + reference + '</small>' : ''),
        '<i aria-hidden="true" data-swatch="' + v + '"></i>')).join('') + '</div></div>';
    const tab = ([heading], index) =>
      '<button type="button" role="tab" id="collection-' + index + '" aria-controls="colors-' + index +
      '" aria-selected="false" tabindex="-1">' + heading + '</button>';
    panel.innerHTML =
      '<div class="appearance-heading"><strong>' + label('外观', 'Appearance') + '</strong><button type="button" aria-label="' +
      label('关闭外观设置', 'Close appearance') + '">' + icon('<path d="m6 6 12 12M6 18 18 6"/>') + '</button></div>' +
      '<fieldset><legend>' + label('显示模式', 'Display mode') + '</legend><div class="mode-options">' +
      modes.map(([v, n, g]) => choice('mode', v, n, icon(g))).join('') + '</div></fieldset>' +
      '<fieldset><legend class="palette-legend">' + label('网站配色', 'Color palette') + '</legend>' +
      '<div class="palette-tabs" role="tablist" aria-label="' + label('配色分类', 'Collections') + '">' +
      collections.map(tab).join('') + '</div>' + collections.map(section).join('') + '</fieldset>';
    holder.append(panel);
    const studio = document.getElementById('figure-palettes');
    if (studio) {
      const link = document.createElement('a');
      link.className = 'figure-jump';
      link.href = '#figure-palettes';
      link.textContent = label('预览图表与复制色值 ↓', 'Preview figures & copy colors ↓');
      link.addEventListener('click', () => {
        const index = tabs.findIndex(t => t.getAttribute('aria-selected') === 'true');
        studio.dispatchEvent(new CustomEvent('browse-figures', {detail:index}));
        close(); studio.focus({preventScroll:true});
      });
      panel.append(link);
    }
    const tabs = [...panel.querySelectorAll('[role=tab]')];
    const sections = [...panel.querySelectorAll('[role=tabpanel]')];
    function selectCollection(index) {
      tabs.forEach((tab, i) => {
        const active = i === index;
        tab.setAttribute('aria-selected', String(active));
        tab.tabIndex = active ? 0 : -1;
        sections[i].hidden = !active;
        // Keep native radio navigation inside the visible collection.
        for (const radio of sections[i].querySelectorAll('input')) radio.disabled = !active;
      });
    }
    function selectedCollection() {
      return collections.findIndex(([, rows]) => rows.some(([key]) => key === settings.palette));
    }
    tabs.forEach((tab, i) => {
      tab.addEventListener('click', () => selectCollection(i));
      tab.addEventListener('keydown', event => {
        const next = {ArrowLeft:(i + tabs.length - 1) % tabs.length,
          ArrowRight:(i + 1) % tabs.length, Home:0, End:tabs.length - 1}[event.key];
        if (next === undefined) return;
        event.preventDefault();
        selectCollection(next);
        tabs[next].focus();
      });
    });
    apply();

    const close = (restore = false) => {
      panel.hidden = true;
      trigger.setAttribute('aria-expanded','false');
      if (restore) trigger.focus({preventScroll:true});
    };
    trigger.addEventListener('click', () => {
      if (!panel.hidden) return close();
      selectCollection(selectedCollection());
      panel.hidden = false;
      panel.scrollTop = 0;
      trigger.setAttribute('aria-expanded','true');
      panel.querySelector('input:checked').focus({preventScroll:true});
    });
    // In short viewports keep the active radio in view below the sticky controls.
    panel.addEventListener('focusin', ({target}) => {
      if (!target.matches('input[type=radio]')) return;
      const rect = target.getBoundingClientRect();
      const box = panel.getBoundingClientRect();
      const top = panel.querySelector('.appearance-heading').getBoundingClientRect().bottom + 6;
      if (rect.top < top) panel.scrollTop -= top - rect.top;
      else if (rect.bottom > box.bottom - 6) panel.scrollTop += rect.bottom - box.bottom + 6;
    });
    panel.querySelector('.appearance-heading button').addEventListener('click', () => close(true));
    function saveChoice(name, value) {
      settings[name] = value;
      try { localStorage.setItem(storageKeys[name], value); } catch (_) {}
      apply();
    }
    panel.addEventListener('change', ({target}) => {
      if (target.matches('input[type=radio]')) saveChoice(target.name, target.value);
    });
    if (studio) {
      studio.addEventListener('apply-figure-palette', ({detail}) => {
        if (palettes.some(([id]) => id === detail)) saveChoice('palette', detail);
      });
      // Reuse the translated choices and their ink swatches as the single source of truth.
      studio.dispatchEvent(new CustomEvent('figure-options', {detail:collections}));
    }
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && !panel.hidden) { event.preventDefault(); close(true); }
    });
    for (const type of ['focusin', 'pointerdown']) {
      document.addEventListener(type, event => {
        if (!panel.hidden && !holder.contains(event.target)) close();
      });
    }
    const follow = () => { if (settings.mode === 'system') apply(); };
    if (system.addEventListener) system.addEventListener('change', follow);
    else if (system.addListener) system.addListener(follow);
    window.addEventListener('storage', event => {
      if (event.key !== null && !Object.values(storageKeys).includes(event.key)) return;
      settings.mode = read('mode', modes);
      settings.palette = read('palette', palettes);
      if (!panel.hidden && !panel.contains(document.activeElement)) selectCollection(selectedCollection());
      apply();
    });
  });
})();
