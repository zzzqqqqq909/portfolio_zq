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

function setupPortrait(home) {
  // Two seamless vertical repeats. Clip both the color and reversed type to the same strips.
  const black = 'var(--coal)', blue = 'var(--accent)', navy = 'var(--marine)';
  const core = [
    [34,3,35,4,black],[23,7,48,3,black],
    [39,11,43,4.5,blue],[18,15.5,55,6,blue],[11,21.5,42,3,navy],
    [27,25,55,4,black],[33,29,35,2.5,black],
    [12,34,48,4.5,blue],[24,38.5,61,5,blue],[19,43.5,52,3,blue],
    [9,48,40,4,black],[17,52,49,3.5,black],
    [36,55.5,55,5,blue],[24,60.5,48,4,navy],
    [14,66,57,4.5,blue],[10,70.5,36,3.5,blue],
    [31,74,49,5,black],[46,79,41,3,black],
    [19,83.5,55,6,blue],[23,89.5,37,3,blue],
    [12,94,44,4.5,black]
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
    ['smoke',16,6,32,5],['tint',55,9,32,5],['smoke',28,17,29,6],
    ['smoke',63,21,28,5],['tint',7,27,29,4],['smoke',43,30,31,6],
    ['tint',11,42,35,5],['smoke',55,46,28,6],['tint',29,53,34,5],
    ['smoke',8,58,30,6],['tint',61,65,32,5],['smoke',17,72,41,6],
    ['smoke',56,80,26,5],['tint',13,89,34,7],['smoke',44,95,28,5]
  ]);
  layer('face',[
    ['lines',54,5,25,4],['shadow',15,12,23,4],['light',56,17,27,4],
    ['shadow',67,23,30,4],['lines',18,26,26,4],['shadow',52,32,28,3.5],
    ['light',9,36,23,4],['shadow',60,42,30,4],['lines',5,49,30,4],
    ['shadow',66,57,27,4],['lines',10,63,22,4],['light',51,66,27,4],
    ['shadow',5,77,35,4],['lines',58,78,33,4],['shadow',11,86,24,4],
    ['lines',61,91,27,4],['light',30,94,26,4]
  ]);
  return mountPrint(home);
}
