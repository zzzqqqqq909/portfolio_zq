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
    const before = line.isConnected && nodes.map(el => el.getBoundingClientRect());
    settle();
    update();
    if (!line.isConnected) nav.append(line);
    placeLine(nav);
    if (!before || reduced.matches) return;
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

  function arrive(app) {
    if (reduced.matches) return;
    const home = app.querySelector('#home-page');
    if (home) typesetLogo(home);
    app.querySelectorAll('.work-head h1,.experience-aside h2,.project-title,.project-info h2,.home-work-link span:first-child')
      .forEach((el,i) => rebuild(el,i*48));
    app.querySelectorAll('.experience-item,.experience-aside p,.project-info p,.home-copy > p,.work-index__list > div,.project-title')
      .forEach((el,i) => {
        if (el.querySelector('.type-word')) return;
        el.animate([
        {opacity:0,transform:'translateY(9px)',clipPath:'inset(0 0 100% 0)'},
        {opacity:1,transform:'translateY(0)',clipPath:'inset(0 0 0 0)'}
        ],{duration:410,delay:50+i*48,easing:ease,fill:'backwards'});
      });
    app.querySelectorAll('.work-head__count,.work-group__button > span:first-child').forEach((el,i) => roll(el, i*55));
  }

  // Slice the decoded first frame only. Do not duplicate videos or distort captions.
  function preview(box) {
    box.querySelectorAll('.scan-copy').forEach(el=>el.remove());
    if (reduced.matches) return;
    const media = box.querySelector('.work-preview__media');
    media.querySelectorAll('img, video').forEach(item => {
      const video = item.tagName === 'VIDEO';
      function scan() {
        if (!item.isConnected || reduced.matches) return;
        const rect = item.getBoundingClientRect();
        const base = media.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const canvas = document.createElement('canvas');
        canvas.className = 'scan-copy';
        canvas.setAttribute('aria-hidden','true');
        canvas.style.cssText = 'left:'+(rect.left-base.left)+'px;top:'+(rect.top-base.top)+
          'px;width:'+rect.width+'px;height:'+rect.height+'px';
        canvas.width = Math.round(rect.width);
        canvas.height = Math.round(rect.height);
        const ctx = canvas.getContext('2d');
        const w = canvas.width, h = canvas.height;
        const sw = item.naturalWidth || item.videoWidth, sh = item.naturalHeight || item.videoHeight;
        if (!sw || !sh) return;
        const css = getComputedStyle(item);
        const k = (css.objectFit === 'cover' ? Math.max : Math.min)(w/sw,h/sh);
        const x = css.objectPosition.startsWith('0%') ? 0 : (w-sw*k)/2;
        const y = css.objectPosition.endsWith('0%') ? 0 : (h-sh*k)/2;
        for (const [a,b,dx] of [[.08,.13,-.04],[.28,.35,.068],[.36,.375,-.02],[.57,.68,-.054],[.79,.82,.04]]) {
          ctx.save();
          ctx.beginPath();
          ctx.rect(0,h*a,w,h*(b-a));
          ctx.clip();
          ctx.drawImage(item,x+w*dx,y,sw*k,sh*k);
          ctx.restore();
        }
        media.append(canvas);
        const run = canvas.animate([{transform:'translateX(0)',opacity:1},
          {transform:'translateX(-2%)',opacity:.88,offset:.38},
          {transform:'translateX(1%)',opacity:.65,offset:.62},
          {transform:'translateX(0)',opacity:0}],{duration:245,easing:'steps(7)'});
        run.onfinish = () => canvas.remove();
      }
      if (video ? item.readyState >= 2 : item.complete) requestAnimationFrame(scan);
      else item.addEventListener(video ? 'loadeddata' : 'load',scan,{once:true});
    });
  }
  return {navigate,arrive,preview,roll};
})();
