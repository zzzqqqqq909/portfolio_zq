// Keep navigation in place across renders. Start each move at its current
// on-screen position, even when another link is clicked mid-transition.
const portfolioMotion = (() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const ease = 'cubic-bezier(.24,.77,.23,1)';
  const line = document.createElement('span');
  line.className = 'nav-line';
  line.setAttribute('aria-hidden', 'true');
  let moves = [];
  function placeLine(nav) {
    const active = nav.querySelector('.is-active, .is-back') || nav.querySelector('a');
    const rect = active.getBoundingClientRect();
    line.style.left = rect.left + 'px';
    line.style.top = (rect.bottom - (innerWidth <= 620 ? 8 : 0)) + 'px';
    line.style.width = rect.width + 'px';
  }
  function settle() {
    moves.forEach(move => move.cancel());
    moves = [];
    if (line.isConnected) placeLine(line.parentElement);
  }
  window.addEventListener('resize', settle);
  reduced.addEventListener('change', settle);

  function navigate(nav, update) {
    const links = [...nav.querySelectorAll('a')];
    const nodes = [...links, line];
    const before = line.isConnected && !nav.inert && nodes.map(el => el.getBoundingClientRect());
    settle();
    update();
    if (!line.isConnected) nav.append(line);
    placeLine(nav);
    if (nav.inert || reduced.matches) return;
    if (!before) {
      nodes.forEach((node, i) => moves.push(node.animate(
        [{opacity: 0, translate: '0 15px'}, {opacity: 1, translate: '0 0'}],
        {duration: 390, delay: i * 36, easing: ease, fill: 'backwards'}
      )));
      return;
    }
    const after = nodes.map(el => el.getBoundingClientRect());
    const goingLeft = before[0].left > after[0].left;
    const longMove = Math.abs(before[0].left - after[0].left) > 100;
    nodes.forEach((node, i) => {
      const dx = before[i].left - after[i].left;
      const dy = before[i].top - after[i].top;
      const scale = before[i].width / after[i].width;
      if (!dx && !dy && scale === 1) return;
      const order = goingLeft ? i : links.length - 1 - i;
      moves.push(node.animate([
        {translate: dx + 'px ' + dy + 'px', scale: scale + ' 1'},
        {translate: '0px 0px', scale: '1 1'}
      ], {duration: longMove ? 640 : 340, delay: node === line ? 35 : order*48,
          easing: ease, fill:'backwards'}));
    });
  }

  // The white and black copies must change letters on the very same frame.
  function typesetLogo(home) {
    const slots = [...home.querySelectorAll('.home-glyph use')].map(use => {
      const i = +use.parentNode.dataset.glyph;
      return {use, i, original:use.getAttribute('href')};
    });
    let start;
    let previous = -1;
    function step(now) {
      if (!home.isConnected) return;
      start ??= now;
      const elapsed = reduced.matches ? 700 : now - start;
      const phase = Math.floor(elapsed/65);
      if (phase !== previous) {
        previous = phase;
        for (const {use,i,original} of slots) {
          const name = (phase < 2 ? 'ppptfflio' : 'poottfiif')[i];
          const temp = elapsed < 150 + i * 51 && i !== 7;
          use.setAttribute('href', temp ? '#home-glyph-' + name : original);
        }
      }
      if (elapsed < 620) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  // Visual copies preserve the real text for selection and assistive technology.
  function rebuild(el, delay) {
    const text = el.textContent;
    if (!/^[A-Za-z .-]+$/.test(text)) return;
    const pieces = text.split(/(\s+)/).map(word => {
      if (!word.trim()) return word;
      const span = document.createElement('span');
      span.className = 'type-word';
      span.textContent = word;
      const echo = document.createElement('span');
      echo.setAttribute('aria-hidden','true');
      echo.textContent = word[0].repeat(Math.ceil(word.length/2)) +
        word[Math.floor(word.length/2)].repeat(word.length);
      span.append(echo);
      return span;
    });
    el.replaceChildren(...pieces);
    el.style.setProperty('--start', delay + 'ms');
    setTimeout(() => { el.textContent = text; }, delay + 640);
  }

  function roll(el, delay, next) {
    const current = el.getAttribute('aria-label') || el.textContent;
    const text = next ?? current;
    if (next === current) return;
    if (reduced.matches) {
      el.textContent = text;
      el.removeAttribute('aria-label');
      return;
    }
    const end = parseInt(text,10);
    const track = document.createElement('span');
    track.className = 'digit-track';
    track.setAttribute('aria-hidden','true');
    for (let i=next ? 1 : 4; i>=0; i--) {
      const step = document.createElement('span');
      step.textContent = next ? (i ? current : text) :
        String((end + i*3)%10).padStart(2,'0') + (text.endsWith('.') ? '.' : '');
      track.append(step);
    }
    const wrap = document.createElement('span');
    wrap.className = 'digit-window';
    wrap.append(track);
    el.setAttribute('aria-label',text);
    el.replaceChildren(wrap);
    const run = track.animate([{transform:'translateY(0)'},{transform:next ? 'translateY(-50%)' : 'translateY(-80%)'}],
      {duration:next ? 230 : 490,delay,easing:ease,fill:'both'});
    run.onfinish = () => {
      if (!el.contains(wrap)) return;
      el.textContent = text;
      el.removeAttribute('aria-label');
    };
  }

  function arrive(app, movingTitle) {
    if (reduced.matches) return;
    const home = app.querySelector('#home-page');
    if (home) typesetLogo(home);
    const infoDelay = movingTitle ? 405 : 0;
    if (movingTitle) {
      app.querySelector('.project-info').animate(
        [{opacity: 0}, {opacity: 1}],
        {duration: 320, delay: 410, fill: 'backwards', easing: ease}
      );
    }
    app.querySelectorAll('.work-head h1,.experience-aside h2,.project-title,.project-info h2,.home-work-link span:first-child')
      .forEach((el,i) => { if (!movingTitle || !el.matches('.project-title')) rebuild(el,infoDelay+i*48); });
    app.querySelectorAll('.experience-item,.experience-aside p,.project-info p,.home-copy > p,.work-index__list > div,.project-title')
      .forEach((el,i) => {
        if (el.querySelector('.type-word') || (movingTitle && el.matches('.project-title'))) return;
        el.animate([
        {opacity:0,transform:'translateY(9px)',clipPath:'inset(0 0 100% 0)'},
        {opacity:1,transform:'translateY(0)',clipPath:'inset(0 0 0 0)'}
        ],{duration:410,delay:infoDelay+50+i*48,easing:ease,fill:'backwards'});
      });
    app.querySelectorAll('.work-head__count,.work-group__button > span:first-child').forEach((el,i) => roll(el, i*55));
  }

  // Read actual character positions, including wrapped lines and proportional spaces.
  function measureTitle(element) {
    if (!element || reduced.matches || !Intl.Segmenter) return null;
    const node = element.firstChild;
    if (!node || node.nodeType !== Node.TEXT_NODE) return null;
    const style = getComputedStyle(element);
    const range = document.createRange();
    const positions = [];
    const segments = new Intl.Segmenter('zh', {granularity: 'grapheme'});
    for (const {segment, index} of segments.segment(node.data)) {
      if (!segment.trim()) continue;
      range.setStart(node, index);
      range.setEnd(node, index + segment.length);
      const rect = range.getBoundingClientRect();
      positions.push({
        char: segment, x: rect.left, y: rect.top, width: rect.width, height: rect.height,
        size: parseFloat(style.fontSize), weight: style.fontWeight, color: style.color
      });
    }
    return positions;
  }

  let flight;
  function cancelTitle() {
    if (!flight) return;
    flight.target.style.visibility = '';
    flight.layer.remove();
    flight = null;
  }

  function moveTitle(from, target, returning) {
    const to = measureTitle(target);
    if (!from || !to || from.length !== to.length || !to.length) return;
    const layer = document.createElement('div');
    layer.className = 'moving-title';
    layer.setAttribute('aria-hidden', 'true');
    document.body.append(layer);
    target.style.visibility = 'hidden';
    const active = {layer, target, scroll: scrollY};
    flight = active;
    const motions = to.map((end, i) => {
      const start = from[i];
      const order = returning ? to.length - i - 1 : i;
      const delay = order * 25;
      const glyph = document.createElement('span');
      const letter = document.createElement('span');
      letter.textContent = end.char;
      glyph.append(letter);
      layer.append(glyph);
      Object.assign(glyph.style, {
        left: end.x + 'px', top: end.y + 'px', fontSize: end.size + 'px',
        lineHeight: end.height + 'px', fontWeight: end.weight, color: end.color,
        width: end.width + 'px'
      });
      const dx = start.x - end.x;
      const dy = start.y - end.y;
      const scale = start.size / end.size;
      const lift = Math.min(42, Math.abs(dy) * .1 + 10);
      const shift = (i % 2 ? -1 : 1) * 0.18;
      letter.animate([
        {transform: 'translateX(0)'},
        {transform: 'translateX(' + shift + 'em)', offset: .25},
        {transform: 'translateX(0)'}
      ], {duration: 460, delay, easing: 'ease-out', fill: 'both'});
      const spread = (i - (to.length - 1) / 2) * Math.min(16, Math.max(5, end.size * .13));
      const offsetX = dx * .55 + spread;
      const offsetY = dy * .55 - lift - Math.sin(i * 1.1) * 12;
      return glyph.animate([
        {transform: 'translate(' + dx + 'px,' + dy + 'px) scale(' + scale + ')', color: start.color},
        {transform: 'translate(' + offsetX + 'px,' + offsetY + 'px) scale(' + (.45 + scale * .55) + ')', offset: .43},
        {transform: 'none', color: end.color}
      ], {duration: 625 + order * 14, delay, easing: 'cubic-bezier(.26,.04,.22,1)', fill: 'both'});
    });
    Promise.allSettled(motions.map(animation => animation.finished)).then(() => {
      if (flight === active) cancelTitle();
    });
  }

  window.addEventListener('resize', cancelTitle);
  window.addEventListener('scroll', () => {
    if (flight && scrollY !== flight.scroll) cancelTitle();
  }, {passive: true});
  reduced.addEventListener('change', cancelTitle);
  return {navigate, arrive, moveTitle, measureTitle, cancelTitle, roll};
})();
