export function createKiriSwing(layer: HTMLElement) {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  let frame = 0;
  let lastTime = 0;
  let angle = 0;
  let speed = 0;
  let flutter = 0;
  let flutterSpeed = 0;

  function paint() {
    layer.style.setProperty('--hang-sway', `${angle.toFixed(2)}deg`);
    layer.style.setProperty('--hang-flutter', `${flutter.toFixed(2)}deg`);
    layer.style.setProperty('--hang-lag', `${(-flutter * .19).toFixed(2)}px`);
  }

  function stop() {
    window.cancelAnimationFrame(frame);
    frame = 0;
    lastTime = 0;
    angle = speed = flutter = flutterSpeed = 0;
    paint();
  }

  function tick(now: number) {
    if (reduced.matches) { stop(); return; }
    const dt = Math.min((now - lastTime) / 1000, .032);
    lastTime = now;
    speed += (-130 * angle - 14 * speed) * dt;
    flutterSpeed += (-180 * flutter - 19 * flutterSpeed) * dt;
    angle = Math.max(-17, Math.min(17, angle + speed * dt));
    flutter = Math.max(-11, Math.min(11, flutter + flutterSpeed * dt));
    if (Math.abs(angle) + Math.abs(flutter) < .09 && Math.abs(speed) + Math.abs(flutterSpeed) < .9) {
      stop();
      return;
    }
    paint();
    frame = window.requestAnimationFrame(tick);
  }

  function move(dx: number, dy: number) {
    if (reduced.matches || (!dx && !dy)) return;
    const x = Math.max(-60, Math.min(60, dx));
    const y = Math.max(-60, Math.min(60, dy));
    if (x * angle < 0) {
      const reversal = Math.min(1, Math.abs(x) / 48);
      angle *= 1 - .8 * reversal;
      speed *= 1 - .9 * reversal;
    }
    angle = Math.max(-17, Math.min(17, angle + x * .09));
    speed = Math.max(-155, Math.min(155, speed + x * 3.2));
    flutter = Math.max(-11, Math.min(11, flutter + y * .08));
    flutterSpeed = Math.max(-105, Math.min(105, flutterSpeed + y * 2.7));
    paint();
    if (!frame) {
      lastTime = performance.now();
      frame = window.requestAnimationFrame(tick);
    }
  }

  return {
    lift() { stop(); move(0, -6); },
    move,
    release() { move(0, 13); },
    stop,
  };
}
