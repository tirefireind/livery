import React from 'react';

/**
 * TireFire title card. The mark strokes itself in on a black scrim, holds a
 * beat, then fades to the page.
 *
 * Plays once — it is not a spinner and must never front real work. The scrim is
 * black on purpose: the brand yellow (#eeb922) has almost no contrast against
 * cream (#f5f9ef), which is how the original read as a smudge behind a blur.
 *
 * In an SPA this mounts once and that's the end of it. Multi-page consumers
 * must gate it themselves — every internal link is a fresh load, so an ungated
 * overlay replays on every click and the flourish becomes a toll booth. Pass
 * `skip` from a sessionStorage flag read in <head>; see Loader.prompt.md.
 */
export function Loader({
  durationMs = 3400,
  scrim = 'var(--tfi-black)',
  skip = false,
  onDone,
  ...rest
}) {
  const [fading, setFading] = React.useState(false);
  const [gone, setGone] = React.useState(false);

  React.useEffect(() => {
    // Skipping renders nothing, so no transition ever lands — fire onDone here
    // or a consumer that reveals its content on onDone stays hidden forever.
    // Skipping the flourish must never cost more than playing it.
    if (skip) {
      onDone?.();
      return undefined;
    }
    // Fallback: if SMIL's endEvent never fires, the scrim must not strand the
    // page behind it.
    const t = setTimeout(() => setFading(true), durationMs + 200);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [durationMs, skip]);

  // Already played this session — render nothing rather than animating an
  // overlay the viewer shouldn't see.
  if (skip || gone) return null;

  const dur = `${durationMs / 1000}s`;
  // Draw for ~88% of the run, then hold the finished mark for the remainder.
  const keyTimes = '0; .88; 1';
  const keySplines = '.8 .3 .3 1; 0 0 0 0';

  const strokes = [
    { id: 'yellow-left', cls: 'yellow', d: 'M30,10 h63 a20,20 0 0 1 20,20 v120 a-20,20 0 0 1 -20,20 h-63 a-20,-20 0 0 1 -20,-20 v-120 a20,-20 0 0 1 20,-20 z', dash: '76 418', from: -494 },
    { id: 'yellow-right', cls: 'yellow', d: 'M187,10 h-55 a-20,20 0 0 0 -20,20 v120 a20,20 0 0 0 20,20 h55 a20,-20 0 0 0 20,-20 v-120 a-20,-20 0 0 0 -20,-20 z', dash: '183 295', from: -476 },
  ];

  return (
    <div
      onTransitionEnd={() => { setGone(true); onDone?.(); }}
      style={{
        position: 'fixed', inset: 0, zIndex: 9999,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        background: scrim,
        opacity: fading ? 0 : 1,
        pointerEvents: fading ? 'none' : 'auto',
        transition: 'opacity 0.4s ease',
      }}
      {...rest}
    >
      {/* Size the container, not the SVG — the SVG carries a viewBox and fills
          it. Pinning px on the SVG while the wrapper is smaller is how the mark
          ended up overflowing its box and sitting off-centre. */}
      <div style={{ width: 'min(240px, 45vw)', height: 'auto' }}>
        <svg viewBox="0 0 220 180" role="img" aria-label="TireFire Industries"
             style={{ width: '100%', height: 'auto', display: 'block', overflow: 'visible' }}>
          {strokes.map((s) => (
            <path key={s.id} id={s.id} className={s.cls} d={s.d}
                  strokeDasharray={s.dash} strokeWidth={15} fill="transparent" />
          ))}
          {strokes.map((s) => (
            <animate key={s.id} xlinkHref={`#${s.id}`} attributeName="stroke-dashoffset"
                     dur={dur} calcMode="spline" values={`${s.from}; 0; 0`}
                     keyTimes={keyTimes} keySplines={keySplines}
                     begin="0s" repeatCount="1"
                     onEnd={() => setFading(true)} />
          ))}
        </svg>
      </div>
    </div>
  );
}
