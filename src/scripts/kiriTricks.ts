export type KiriTrick = 'ladder' | 'plane';
type Direction = -1 | 1;
type Point = [number, number];

type Sprite = 'walk' | 'catch' | 'read';
interface ActorFrame {
  art: Sprite;
  frame: number;
  facing: Direction;
  lift: number;
  done?: boolean;
}

const mountTime = 480;
const pinTime = 3360;
const descendTime = 5500;
const stowTime = 8060;
const climbHeight = 48;
export const trickDuration = { ladder: 8400, plane: 3850 };
export const planeInHandMs = 3290;
const progress = (time: number, start: number, duration: number) =>
  Math.max(0, Math.min(1, (time - start) / duration));
const smooth = (t: number) => t * t * (3 - 2 * t);
// The native walking sprite's near cuff, measured in the displayed 108 × 102 frame.
const cuff = { x: 69, y: 80, length: 10 };
const railAngle = -40;
const pocketAngle = 60;
const pinAngle = -12;
const pressAngle = -30;

const turn = (from: number, to: number, t: number) => from + (to - from) * smooth(t);

function cubic(a: Point, b: Point, c: Point, d: Point, t: number): Point {
  const s = 1 - t;
  const coord = (i: 0 | 1) => s ** 3 * a[i] + 3 * s * s * t * b[i] + 3 * s * t * t * c[i] + t ** 3 * d[i];
  return [coord(0), coord(1)];
}

// Distances are measured from the character's centre, with positive Y above the ground.
function flight(u: number, reach: number): Point {
  const hand: Point = [19, 31];
  const crest: Point = [reach * .83, 88];
  const turn: Point = [reach * .61, 83];
  const exit: Point = [reach * .8, 78];
  if (u < .32) return cubic(hand, [42, 48], [reach * .63, 83], crest, u / .32);
  if (u < .55) return cubic(crest, [reach * 1.14, 99], [reach * .59, 128], turn, (u - .32) / .23);
  if (u < .74) return cubic(turn, [reach * .63, 61], [reach * 1.01, 75], exit, (u - .55) / .19);
  return cubic(exit, [reach * .63, 81], [36, 47], hand, (u - .74) / .26);
}

function flightTransform(u: number, reach: number, scale = 1) {
  const [x, y] = flight(u, reach);
  const before = flight(Math.max(0, u - .002), reach);
  const after = flight(Math.min(1, u + .002), reach);
  const angle = Math.atan2(before[1] - after[1], after[0] - before[0]);
  return `translate(${x}px,${-y}px) rotate(${angle}rad) scale(${scale})`;
}

export function createKiriTricks(strip: HTMLElement) {
  const layer = strip.querySelector<HTMLElement>('[data-kiri-tricks]')!;
  const stage = layer.querySelector<HTMLElement>('[data-kiri-stage]')!;
  const ladder = layer.querySelector<HTMLElement>('[data-kiri-ladder]')!;
  const plane = layer.querySelector<HTMLElement>('[data-kiri-plane]')!;
  const wakes = layer.querySelectorAll<HTMLElement>('.wake');
  const card = layer.querySelector<HTMLElement>('[data-kiri-card]')!;
  const gift = layer.querySelector<HTMLElement>('[data-kiri-gift]')!;
  const traveler = strip.querySelector<HTMLElement>('.pk__traveler')!;
  const grip = traveler.querySelector<HTMLElement>('[data-kiri-grip]')!;
  grip.style.left = `${cuff.x}px`;
  grip.style.top = `${cuff.y}px`;
  grip.style.width = `${cuff.length}px`;
  let kind: KiriTrick | undefined;
  let facing: Direction = 1;
  let fraction = 0;
  let anchor = '';

  function cancel() {
    delete layer.dataset.scene;
    delete layer.dataset.stage;
    gift.hidden = true;
    grip.hidden = true;
    card.style.removeProperty('--tape-press');
    kind = undefined;
  }

  function start(next: KiriTrick) {
    cancel();
    if (next === 'ladder' && !card.hidden) return;
    const bounds = strip.getBoundingClientRect();
    const actor = traveler.getBoundingClientRect();
    fraction = Math.max(0, Math.min(1, (actor.left - bounds.left) / Math.max(1, bounds.width - actor.width)));
    facing = fraction <= .5 ? 1 : -1;
    anchor = `${fraction * 100}% + ${(0.5 - fraction) * actor.width}px`;
    stage.style.left = `calc(${anchor})`;
    stage.style.scale = `${facing} 1`;
    if (next === 'ladder') {
      layer.style.setProperty('--grip-x', facing === 1 ? '4px' : '44px');
      layer.style.setProperty('--tape-origin', facing === 1 ? 'left' : 'right');
      placePaper(card, pinAngle);
    }
    layer.dataset.scene = next;
    kind = next;
  }

  function actor(art: Sprite, frame = 0, lift = 0, done = false): ActorFrame {
    return { art, frame, lift, facing, done };
  }

  function hold(angle: number) {
    grip.hidden = false;
    grip.style.transform = `translateY(-50%) rotate(${angle}deg)`;
  }

  function placePaper(sheet: HTMLElement, angle: number, unfold = 1) {
    const radians = angle * Math.PI / 180;
    const x = cuff.x + cuff.length * Math.cos(radians);
    const y = cuff.y + cuff.length * Math.sin(radians);
    sheet.style.left = `calc(${anchor} + ${facing * (x - 54)}px)`;
    sheet.style.top = `calc(100% - ${102 + climbHeight - y}px)`;
    sheet.style.setProperty('--paper-tilt', `${facing * (-3 - 14 * (1 - unfold))}deg`);
    sheet.style.setProperty('--paper-scale', String(.32 + .68 * unfold));
  }

  function pinPicture(pin: number): ActorFrame {
    let angle: number;
    if (pin < .2) {
      angle = turn(railAngle, pocketAngle, progress(pin, 0, .2));
    } else if (pin < .6) {
      const unfolding = progress(pin, .2, .4);
      angle = turn(pocketAngle, pinAngle, unfolding);
      gift.hidden = false;
      placePaper(gift, angle, smooth(unfolding));
    } else {
      gift.hidden = true;
      card.hidden = false;
      const pressure = progress(pin, .6, .14);
      card.style.setProperty('--tape-press', String(.12 + .88 * smooth(pressure)));
      angle = pin < .84 ? turn(pinAngle, pressAngle, pressure) : turn(pressAngle, railAngle, progress(pin, .84, .16));
    }
    hold(angle);
    return actor('walk', 0, -climbHeight);
  }

  function ladderFrame(time: number): ActorFrame {
    if (time < mountTime) {
      layer.dataset.stage = 'summon';
      const p = progress(time, 70, 330);
      ladder.style.scale = `1 ${p + Math.sin(p * Math.PI) * .19}`;
      return actor('walk');
    }
    ladder.style.scale = '1';
    if (time >= pinTime && time < descendTime) {
      layer.dataset.stage = 'pin';
      return pinPicture(progress(time, pinTime, descendTime - pinTime));
    }
    if (time >= descendTime) {
      gift.hidden = true;
      card.hidden = false;
      card.style.removeProperty('--tape-press');
    }
    if (time < stowTime) {
      const up = time < pinTime;
      layer.dataset.stage = up ? 'climb' : 'descend';
      const height = up
        ? smooth(progress(time, mountTime, pinTime - mountTime))
        : 1 - smooth(progress(time, descendTime, stowTime - descendTime));
      hold(railAngle);
      return actor('walk', 0, -climbHeight * height);
    }
    layer.dataset.stage = 'stow';
    grip.hidden = true;
    ladder.style.scale = `1 ${1 - progress(time, stowTime, 300)}`;
    return actor('walk');
  }

  function planeFrame(time: number) {
    if (time < 720) {
      layer.dataset.stage = 'fold';
      const p = progress(time, 0, 720);
      plane.style.transform = `translate(13px,-29px) rotate(${-30 + 16 * p}deg) scale(${.3 + .5 * p},${.8 - .15 * p})`;
      return actor('read', Math.floor(p * 8));
    }
    if (time < 1050) {
      layer.dataset.stage = 'throw';
      const p = progress(time, 720, 330);
      plane.style.transform = `translate(${13 + 6 * p}px,${-29 - 2 * p}px) rotate(${-14 - 23 * p}deg) scale(${.8 + .2 * p})`;
      return actor('catch', Math.floor(p * 5));
    }
    if (time < 3120) {
      layer.dataset.stage = 'loop';
      const u = progress(time, 1050, 2070);
      const width = strip.clientWidth;
      const origin = fraction * (width - traveler.offsetWidth) + traveler.offsetWidth / 2;
      const reach = Math.min(174, Math.max(42, (facing > 0 ? width - origin : origin) - 17));
      plane.style.transform = flightTransform(u, reach);
      wakes.forEach((wake, i) => {
        const delay = (i + 1) * .035;
        wake.style.transform = flightTransform(Math.max(0, u - delay), reach);
        wake.style.opacity = u < delay || u > .97 ? '0' : String(.59 - i * .16);
      });
      return actor('walk');
    }
    layer.dataset.stage = 'catch';
    const p = progress(time, 3120, 730);
    plane.style.transform = `translate(${19 - 5 * p}px,${-31 + 4 * p}px) rotate(145deg) scale(${1 - .8 * p})`;
    return actor('catch', 5 + Math.floor(p * 9));
  }

  function advance(time: number): ActorFrame {
    if (!kind) return actor('walk', 0, 0, true);
    const frame = kind === 'ladder' ? ladderFrame(time) : planeFrame(time);
    if (time < trickDuration[kind]) return frame;
    cancel();
    return actor('walk', 0, 0, true);
  }

  return { start, advance, cancel, hasDrawing: () => !card.hidden };
}
