// A stationary matrix with independently gated row and column signals.
function mountPrint(home) {
  const canvas = document.createElement('canvas');
  canvas.className = 'signal-print';
  canvas.setAttribute('aria-hidden','true');
  home.prepend(canvas);
  const ctx = canvas.getContext('2d');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  let width, height, tick = 0, timer;
  function paint() {
    ctx.clearRect(0,0,width,height);
    ctx.fillStyle = '#252932';
    const columns = [];
    const pulse = Math.floor(tick / 3);
    const fault = Math.floor(tick/29);
    const center = width * (.48 + .38 * Math.sin(fault * 4.2));
    const scan = height * (.52 + .36 * Math.cos(fault * 2.6));
    for (let x=5, i=0; x<width; x+=5,i++) {
      const cluster = .49 + .3*Math.sin(i*.39) + .21*Math.cos(i*.96);
      const weight = cluster * (.58 + .39*Math.cos(i*1.91 + Math.floor(tick/5)*.32));
      if (weight > .12) columns.push([x,weight]);
    }
    for (let y=5,j=0; y<height; y+=5,j++) {
      const signal = Math.sin(j*.34 + pulse*.26)*.54 + Math.sin(j*1.56)*.32 +
        Math.cos(j*.11-pulse*.11)*.29 + Math.sin(j*3.8 + tick*.82)*.16;
      if (signal < .13) continue;
      const strength = Math.min(1,signal);
      for (const [x,weight] of columns) {
        const gain = .62 + .35*Math.sin(x*.016 + j*.09 + pulse*.23);
        const alpha = weight*strength*gain;
        if (alpha < .07) continue;
        const active = tick%29 < 7 && Math.abs(y-scan)<28 && Math.abs(x-center)<175;
        ctx.globalAlpha = alpha*(active ? .82 : .5);
        const size = active && tick%3===1 ? 2.6 : .85;
        ctx.fillRect(x,y-(size-.85)/2,.85,size);
      }
      // Short streaks align vertically only during a local fault.
      if (tick%29 < 7 && Math.abs(y-scan)<185 && (j+tick)%3 && strength>.36) {
        const span = 2+strength*6;
        ctx.globalAlpha = .24*strength;
        ctx.fillRect(Math.round(center-span/2),y,span,.85);
      }
    }
    tick++;
  }
  function refresh() {
    clearInterval(timer);
    if (!home.isConnected || document.hidden) return;
    width = home.clientWidth;
    height = home.clientHeight;
    const scale = Math.min(2,window.devicePixelRatio || 1);
    canvas.width = Math.round(width*scale);
    canvas.height = Math.round(height*scale);
    ctx.setTransform(scale,0,0,scale,0,0);
    paint();
    if (!reduce.matches) timer = setInterval(paint,105);
  }
  const observer = new ResizeObserver(refresh);
  observer.observe(home);
  document.addEventListener('visibilitychange',refresh);
  reduce.addEventListener('change',refresh);
  return () => {
    clearInterval(timer);
    observer.disconnect();
    document.removeEventListener('visibilitychange',refresh);
    reduce.removeEventListener('change',refresh);
  };
}

// Collapse each trail into the centre of its letter in the handwritten mark.
function openSignature(home) {
  const row = document.createElement('div');
  row.className = 'opening-letters';
  row.setAttribute('aria-hidden','true');
  for (const char of 'ZZZZZZQQQQQQ') {
    const letter = document.createElement('span');
    letter.textContent = char;
    row.append(letter);
  }
  home.append(row);
  home.classList.add('is-opening');
  const mark = home.querySelector('.home-mark').getBoundingClientRect();
  const animations = [...row.children].map((el,i) => {
    const rect = el.getBoundingClientRect();
    const x = mark.left + mark.width * (i < 6 ? .23 : .74) - rect.left - rect.width/2;
    const y = mark.top + mark.height/2 - rect.top - rect.height/2;
    const lag = (i % 6) * 29 + (i >= 6 ? 35 : 0);
    return el.animate([
      {opacity: 0},
      {opacity: 1, offset: .24},
      {opacity: .16 + (i%6)*.145, transform: 'none', offset: .42},
      {opacity: .64, offset: .77},
      {opacity: 0, transform: 'translate('+x+'px,'+y+'px) scale('+mark.height/rect.height+')'}
    ], {duration: 860-lag, delay: lag, fill: 'both', easing: 'cubic-bezier(.44,.05,.32,1)'});
  });
  Promise.allSettled(animations.map(a => a.finished)).then(() => row.remove());
}

function setupPortrait(home, opening) {
  // Two seamless vertical repeats. Clip both the color and reversed type to the same strips.
  const black = 'var(--coal)', blue = 'var(--accent)';
  const core = [
    [35,2,40,15,blue],[24,17,38,5,blue],[16,22,40,10,blue],
    [24,32,43,9,black],[40,41,39,17,blue],[17,58,28,9,black],
    [22,67,33,6,blue],[22,73,53,14,blue],[39,87,29,13,blue]
  ];
  function windowFor(name, track) {
    const box = document.createElement('div');
    box.className = 'slice-window ' + name;
    box.setAttribute('aria-hidden','true');
    box.append(track);
    home.append(box);
  }
  const plane = home.querySelector('.home-blue-plane');
  const holder = document.createElement('div');
  holder.className = 'stationary-type';
  holder.append(plane.firstElementChild);
  plane.append(holder);
  windowFor('solid',plane);
  const bands = core.map(([, y, , , color], i) =>
    color + ' ' + y + '% ' + (core[i + 1]?.[1] ?? 100) + '%');
  plane.style.background = 'linear-gradient(to bottom,' + bands.join(',') + ') 0 0 / 100% 50% repeat-y';
  const clip = document.createElementNS('http://www.w3.org/2000/svg','clipPath');
  clip.id = 'blue-slices';
  clip.setAttribute('clipPathUnits','objectBoundingBox');
  for (const offset of [0,100]) {
    for (const [x,y,w,h] of core) {
      const rect = document.createElementNS(clip.namespaceURI,'rect');
      rect.setAttribute('x',x/100);
      rect.setAttribute('y',(offset+y)/200);
      rect.setAttribute('width',w/100);
      rect.setAttribute('height',h/200);
      clip.append(rect);
    }
  }
  home.querySelector('defs').append(clip);
  function layer(name, rows) {
    const track = document.createElement('div');
    track.className = 'slices';
    for (const offset of [0,100]) {
      for (const [ink,x,y,w,h] of rows) {
        const strip = document.createElement('i');
        strip.className = ink;
        strip.style.cssText = 'left:'+x+'%;top:'+(offset+y)/2+'%;width:'+w+'%;height:'+h/2+'%';
        track.append(strip);
      }
    }
    windowFor(name,track);
  }
  layer('back',[
    ['smoke',26,14,23,6],['tint',56,27,15,6],['smoke',53,77,19,7],
    ['tint',29,85,30,10],['smoke',12,57,25,6]
  ]);
  layer('face',[
    ['lines upper-lines',54,6,24,4],['lines',22,9,22,8],['shadow',62,21,22,5],['smoke',7,32,20,7],
    ['lines',1,49,34,5],['tint',60,54,27,10],['shadow',65,65,34,6],
    ['lines',9,81,20,4],['lines',64,89,29,9]
  ]);
  if (opening) openSignature(home);
  return mountPrint(home);
}
