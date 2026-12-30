import { useEffect, useMemo, useRef, useState } from 'react';

function getMotionPreference() {
  if (typeof window === 'undefined' || !window.matchMedia) {
    return { reduceMotion: false, finePointer: false };
  }
  return {
    reduceMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    finePointer: window.matchMedia('(hover: hover) and (pointer: fine)').matches,
  };
}

/**
 * Adds the 3D page-style reveal when the element scrolls into view.
 * After the reveal, elements with a `tilt` prop also get pointer-driven 3D tilt.
 * tilt: "hero" | "card" | "project"
 */
export default function Reveal({
  as: Tag = 'div',
  className = '',
  delay,
  tilt,
  style,
  children,
  ...rest
}) {
  const ref = useRef(null);
  const motion = useMemo(getMotionPreference, []);
  const [visible, setVisible] = useState(false);
  const [done, setDone] = useState(false);
  const [tilting, setTilting] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    if (motion.reduceMotion || !('IntersectionObserver' in window)) {
      setVisible(true);
      setDone(true);
      return undefined;
    }

    let timer = 0;
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          obs.unobserve(el);
          el.classList.add('is-visible');
          setVisible(true);

          let delayMs = 0;
          try {
            delayMs = parseFloat(window.getComputedStyle(el).transitionDelay) * 1000 || 0;
          } catch (e) {}
          timer = window.setTimeout(() => setDone(true), delayMs + 950);
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
    };
  }, [motion]);

  const canTilt = done && Boolean(tilt) && motion.finePointer && !motion.reduceMotion;
  const classes = [
    className,
    !done && 'reveal',
    visible && !done && 'is-visible',
    canTilt && (tilt === 'hero' ? 'tilt-hero' : 'tilt-card'),
    canTilt && tilting && 'is-tilting',
  ].filter(Boolean).join(' ');

  const mergedStyle = delay === undefined ? style : { ...style, '--delay': delay };

  function resetTilt() {
    setTilting(false);
    const el = ref.current;
    if (!el) return;
    if (tilt === 'hero') {
      el.style.setProperty('--rx', '0deg');
      el.style.setProperty('--ry', '0deg');
    } else {
      el.style.setProperty('--tilt-x', '0deg');
      el.style.setProperty('--tilt-y', '0deg');
      el.style.setProperty('--mx', '50%');
      el.style.setProperty('--my', '50%');
      if (tilt === 'project') {
        el.style.setProperty('--mock-x', '0px');
        el.style.setProperty('--mock-y', '0px');
      }
    }
  }

  const tiltHandlers = canTilt ? {
    onPointerEnter: (event) => {
      if (event.pointerType !== 'touch') setTilting(true);
    },
    onPointerMove: (event) => {
      if (event.pointerType === 'touch') return;
      const el = event.currentTarget;
      const rect = el.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const px = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
      const py = Math.max(0, Math.min(1, (event.clientY - rect.top) / rect.height));

      if (tilt === 'hero') {
        el.style.setProperty('--ry', ((px - 0.5) * 10).toFixed(2) + 'deg');
        el.style.setProperty('--rx', ((0.5 - py) * 8).toFixed(2) + 'deg');
      } else {
        el.style.setProperty('--tilt-x', ((0.5 - py) * 5.5).toFixed(2) + 'deg');
        el.style.setProperty('--tilt-y', ((px - 0.5) * 6.5).toFixed(2) + 'deg');
        el.style.setProperty('--mx', (px * 100).toFixed(1) + '%');
        el.style.setProperty('--my', (py * 100).toFixed(1) + '%');
        if (tilt === 'project') {
          el.style.setProperty('--mock-x', ((0.5 - px) * 10).toFixed(1) + 'px');
          el.style.setProperty('--mock-y', ((0.5 - py) * 8).toFixed(1) + 'px');
        }
      }
    },
    onPointerLeave: resetTilt,
    onPointerCancel: resetTilt,
  } : {};

  return (
    <Tag ref={ref} className={classes} style={mergedStyle} {...rest} {...tiltHandlers}>
      {children}
    </Tag>
  );
}
