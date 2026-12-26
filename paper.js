(() => {
  const paper = document.querySelector('.paper');
  const print = paper.querySelector('.paper__print');
  const ctx = print.getContext('2d');
  const motion = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');

  // Rows share a rhythm. Only short runs of typeset marks resolve at a time.
  const alphabet = ['·', ':', '⁝', '¦', '≡', '+', '/', '×', '0', '1', '=', '–'];
  const inks = ['#ce351d', '#007252'];
  let width, height, timer;
  function drawPrint() {
    if (document.getElementById("home-page")) return;
    const time = motion.matches ? performance.now() / 1000 : 0;
    ctx.clearRect(0, 0, width, height);
    const pitch = width < 620 ? 8 : 9;
    ctx.font = '7px Menlo, monospace';
    for (let row = 0; row * pitch < height; row++) {
      const y = row * pitch + 6;
      const band = Math.sin(y * .047 + time * .65) + .67 * Math.sin(y * .207 - time * .93)
        + .45 * Math.sin(y * .081 + time * .33);
      if (band < .22) continue;
      for (let col = 0; col * pitch < width; col += 4) {
        const x = col * pitch + 3;
        const wave = Math.cos(x * .009 + Math.sin(y * .023) + time * .71)
          + .5 * Math.sin(x * .028 - time * .88) + .35 * Math.cos(x * .004 - y * .03);
        const strength = Math.max(0, band + wave * .79 - .85);
        if (!strength) continue;
        const ink = Math.sin(x * .014 + y * .017 + time * .42);
        ctx.fillStyle = inks[ink > 0 ? 0 : 1];
        const phase = row * 13.3 + col * 2.17;
        const step = Math.floor(time * 3 + phase);
        for (let n = 0; n < 4; n++) {
          const pattern = Math.abs(Math.sin(phase + n * 1.2 + step * .42));
          const glyph = (step + n * 7 + row * col) % alphabet.length;
          ctx.globalAlpha = Math.min(1, strength * .78) * (.07 + .305 * pattern) * (width < 620 ? .72 : 1);
          ctx.fillText(alphabet[glyph], x + n * pitch, y);
        }
      }
    }
  }

  function refresh() {
    clearInterval(timer);
    reset();
    if (document.hidden) return;
    width = paper.clientWidth;
    height = paper.clientHeight;
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    print.width = Math.round(width * ratio);
    print.height = Math.round(height * ratio);
    ctx.scale(ratio, ratio);
    drawPrint();
    if (motion.matches) timer = setInterval(drawPrint, 110);
  }

  const xAxis = paper.querySelector('.paper__axis--x');
  const yAxis = paper.querySelector('.paper__axis--y');
  const trace = paper.querySelector('.paper__trace');
  const segments = [];
  const interval = 185;
  const delay = 95;
  const lifetime = 1950;
  let axisX, axisY, pointer, anchor, previous, frame;

  // Keep the active patch small and snap it to the same 5px grid as the homepage.
  const wake = document.createElement('canvas');
  wake.className = 'paper__wake';
  paper.insertBefore(wake,trace);
  const dots = wake.getContext('2d');
  const radius = 120;
  const side = radius*2;
  wake.width = wake.height = side*2;
  dots.scale(2,2);
  let lastWake = 0;
  function drawWake(now, idle) {
    if (idle > 820) {
      wake.hidden = true;
      return;
    }
    if (now - lastWake < 32) return;
    lastWake = now;
    wake.hidden = false;
    const x = Math.round(pointer.x/5)*5;
    const y = Math.round(pointer.y/5)*5;
    const phase = Math.floor(now/96);
    wake.style.transform = 'translate3d('+(x-radius)+'px,'+(y-radius)+'px,0)';
    dots.clearRect(0,0,side,side);
    const fade = Math.min(1,(820-idle)/620);
    for (let j=-radius;j<radius;j+=5) {
      const stripe = Math.cos((y+j)*.19 + phase*.83);
      for (let i=-radius;i<radius;i+=5) {
        const distance = (i*i+j*j)/(radius*radius);
        if (distance >= 1) continue;
        const value = Math.sin((x+i)*.73+(y+j)*.41+phase*.7);
        if (value + stripe*.54 < .09) continue;
        const strength = (1-distance)**2 * fade;
        const stretch = stripe>.7 && value>.76;
        dots.fillStyle = stretch ? '#1647de' : '#232a38';
        dots.globalAlpha = strength*(.21+.38*value);
        dots.fillRect(radius+i,radius+j,stretch ? 2+strength*6 : 1,1);
      }
    }
  }

  function reset() {
    wake.hidden = true;
    cancelAnimationFrame(frame);
    frame = 0;
    segments.length = 0;
    trace.replaceChildren();
    xAxis.style.opacity = yAxis.style.opacity = '0';
  }

  function move(event) {
    if (!motion.matches || event.pointerType === 'touch') return;
    const now = performance.now();
    const point = { x: event.clientX, y: event.clientY, time: now };
    if (!frame || now - pointer.time > 320) {
      anchor = point;
      axisX = point.x;
      axisY = point.y;
      previous = now;
    } else {
      const dx = pointer.x - anchor.x, dy = pointer.y - anchor.y;
      const vx = point.x - pointer.x, vy = point.y - pointer.y;
      const distance = Math.hypot(dx, dy), speed = Math.hypot(vx, vy);
      // Keep a fast reversal even if it occurs between regular samples.
      if (distance > 24 && speed > 2 && dx * vx + dy * vy < .64 * distance * speed) {
        capture(pointer);
      }
    }
    pointer = point;
    if (!frame) frame = requestAnimationFrame(tick);
  }

  // Both endpoints are immutable mouse samples. Reveal each chord after a delay.
  function capture(end) {
    const start = anchor;
    anchor = end;
    if (Math.hypot(end.x - start.x, end.y - start.y) < 3) return;
    const line = document.createElementNS(trace.namespaceURI, 'line');
    line.setAttribute('x1', start.x);
    line.setAttribute('y1', start.y);
    line.setAttribute('x2', end.x);
    line.setAttribute('y2', end.y);
    line.setAttribute('pathLength', 1);
    line.setAttribute('stroke-dasharray', '1 1');
    trace.append(line);
    const duration = Math.min(interval, end.time - start.time);
    segments.push({ line, time: end.time + interval + delay - duration, duration });
  }

  function tick(now) {
    const idle = now - pointer.time;
    if (idle > lifetime + interval + delay) return reset();
    drawWake(now,idle);
    const follow = 1 - Math.exp(-Math.max(0, now - previous) / 56);
    previous = now;
    axisX += (pointer.x - axisX) * follow;
    axisY += (pointer.y - axisY) * follow;
    xAxis.style.transform = 'translateX(' + Math.round(axisX) + 'px)';
    yAxis.style.transform = 'translateY(' + Math.round(axisY) + 'px)';
    const fade = Math.max(0, Math.min(1, (1390 - idle) / 900));
    xAxis.style.opacity = yAxis.style.opacity = String(.135 * fade * fade);

    if (pointer !== anchor && (pointer.time - anchor.time >= interval || idle > 55)) capture(pointer);
    while (segments.length && now - segments[0].time > lifetime) segments.shift().line.remove();
    for (const segment of segments) {
      const age = Math.max(0, now - segment.time);
      const progress = Math.min(1, age / Math.max(1, segment.duration));
      segment.line.setAttribute('stroke-dashoffset', 1 - progress);
      segment.line.style.opacity = String(.58 * (1 - age / lifetime));
    }
    frame = requestAnimationFrame(tick);
  }

  window.addEventListener('pointermove', move, { passive: true });
  document.documentElement.addEventListener('pointerleave', reset);
  window.addEventListener('blur', reset);
  document.addEventListener('visibilitychange', refresh);
  motion.addEventListener('change', refresh);
  new ResizeObserver(refresh).observe(paper);
  refresh();
})();
