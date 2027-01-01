import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { useT } from '../i18n/translate';

const SIZE = 52;
const GRAVITY = 2200; // px per second, per second
const BOUNCE = 0.68;

// A Poké Ball that sits on top of the search panel. Drag to throw it, click to make it hop,
// double-click to send it home. Place it after the panel and its SunRise.
const PlayBall = () => {
  const t = useT();
  const marker = useRef(null);
  const ball = useRef(null);
  const art = useRef(null);
  const actions = useRef({});

  useEffect(() => {
    const anchor = marker.current.previousElementSibling; // SunRise, which never moves
    const panel = anchor.previousElementSibling;
    const node = ball.current;
    const state = { x: 0, y: 0, vx: 0, vy: 0, angle: 0, perch: 0, held: false, moved: 0, samples: [] };
    let frame = 0;

    // The panel's edges in page coordinates. It can stick to the top, so this is read every time.
    const shelf = () => {
      const box = panel.getBoundingClientRect();
      return { left: box.left + window.scrollX, right: box.right + window.scrollX, top: box.top + window.scrollY, width: box.width };
    };
    const draw = () => {
      node.style.transform = `translate(${state.x}px, ${state.y}px)`;
      art.current.style.transform = `rotate(${state.angle}deg)`;
    };
    // Where the panel's top is before it sticks. The ball waits there and scrolls with the page,
    // because there is no room above a panel stuck to the top of the window.
    const restTop = () => anchor.getBoundingClientRect().top + window.scrollY - parseFloat(getComputedStyle(panel).marginBottom) - panel.offsetHeight;
    // Resting on the panel: move with it when the layout changes.
    const settle = () => {
      if (state.perch === null || state.held || frame) return;
      const s = shelf();
      state.x = s.left + Math.min(state.perch, s.width - SIZE);
      state.y = restTop() - SIZE;
      draw();
    };
    const home = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      state.perch = shelf().width - SIZE - 24;
      state.angle = 0;
      settle();
    };

    const start = () => {
      if (frame) return;
      state.perch = null;
      let last = performance.now();
      const step = (now) => {
        const dt = Math.max(0, Math.min((now - last) / 1000, 0.03)); // a frame can be stamped just before `last`
        last = now;
        const s = shelf();
        const bottomBefore = state.y + SIZE;
        state.vy += GRAVITY * dt;
        state.x += state.vx * dt;
        state.y += state.vy * dt;
        state.angle += ((state.vx * dt) / (Math.PI * SIZE)) * 360;

        const maxX = document.documentElement.clientWidth - SIZE;
        if (state.x < 0 || state.x > maxX) {
          state.x = Math.max(0, Math.min(state.x, maxX));
          state.vx *= -BOUNCE;
        }
        if (state.y < window.scrollY && state.vy < 0) {
          state.y = window.scrollY;
          state.vy *= -BOUNCE;
        }

        // Land on the panel when coming from above it, otherwise on the bottom of the window.
        const middle = state.x + SIZE / 2;
        const onShelf = middle > s.left && middle < s.right && bottomBefore <= s.top + 2 && state.y + SIZE >= s.top;
        const floor = onShelf ? s.top : window.scrollY + window.innerHeight;
        let resting = false;
        if (state.y + SIZE >= floor) {
          state.y = floor - SIZE;
          state.vy = state.vy > 90 ? -state.vy * BOUNCE : 0;
          state.vx *= state.vy ? 0.9 : 0.97;
          resting = !state.vy && Math.abs(state.vx) < 12;
        }

        draw();
        if (resting) {
          frame = 0;
          state.vx = 0;
          if (onShelf) state.perch = state.x - s.left;
          return;
        }
        frame = requestAnimationFrame(step);
      };
      frame = requestAnimationFrame(step);
    };

    const hop = () => {
      state.vy = -650;
      state.vx = (Math.random() - 0.5) * 240;
      // Nudge it clear of the surface so it counts as coming from above.
      state.y -= 1;
      start();
    };

    actions.current = {
      down: (e) => {
        if (e.button) return;
        cancelAnimationFrame(frame);
        frame = 0;
        node.setPointerCapture(e.pointerId);
        Object.assign(state, { held: true, moved: 0, perch: null, grabX: e.pageX - state.x, grabY: e.pageY - state.y, lastX: e.pageX, lastY: e.pageY });
        state.samples = [{ x: e.pageX, y: e.pageY, at: e.timeStamp }];
      },
      move: (e) => {
        if (!state.held) return;
        state.moved += Math.abs(e.pageX - state.lastX) + Math.abs(e.pageY - state.lastY);
        state.angle += (e.pageX - state.lastX) * 2;
        state.lastX = e.pageX;
        state.lastY = e.pageY;
        state.x = e.pageX - state.grabX;
        state.y = e.pageY - state.grabY;
        state.samples = [...state.samples.filter((p) => e.timeStamp - p.at < 90), { x: e.pageX, y: e.pageY, at: e.timeStamp }];
        draw();
      },
      up: (e) => {
        if (!state.held) return;
        state.held = false;
        if (state.moved < 6) return hop();
        const from = state.samples.find((p) => e.timeStamp - p.at < 90) ?? { x: e.pageX, y: e.pageY, at: e.timeStamp };
        const seconds = Math.max((e.timeStamp - from.at) / 1000, 0.016);
        const limit = (v) => Math.max(-2600, Math.min(v, 2600));
        state.vx = limit((e.pageX - from.x) / seconds);
        state.vy = limit((e.pageY - from.y) / seconds);
        start();
      },
      key: (e) => {
        if (e.key !== 'Enter' && e.key !== ' ') return;
        e.preventDefault();
        hop();
      },
      home,
    };

    home();
    const observer = new ResizeObserver(settle);
    observer.observe(panel);
    observer.observe(document.body);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, []);

  const on = (name) => (e) => actions.current[name]?.(e);
  return (
    <>
      <span ref={marker} hidden />
      {createPortal(
        <button
          ref={ball}
          type="button"
          className="play-ball"
          aria-label={t('Poké Ball: drag to throw, click to bounce')}
          title={t('Poké Ball: drag to throw, click to bounce')}
          onPointerDown={on('down')}
          onPointerMove={on('move')}
          onPointerUp={on('up')}
          onPointerCancel={on('up')}
          onDoubleClick={on('home')}
          onKeyDown={on('key')}
        >
          <svg ref={art} viewBox="-26 -26 52 52" aria-hidden="true">
            <g stroke="#222224" strokeWidth="3">
              <circle r="24" fill="#fff" />
              <path d="M-24 0a24 24 0 0 1 48 0Z" fill="#dc0a2d" />
              <path d="M-24 0h48" />
              <circle r="8" fill="#fff" />
              <circle r="3" fill="#fff" strokeWidth="2" />
            </g>
          </svg>
        </button>,
        document.body,
      )}
    </>
  );
};

export default PlayBall;
