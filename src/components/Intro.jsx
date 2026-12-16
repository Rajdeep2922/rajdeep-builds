import { useCallback, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import './Intro.css';

gsap.registerPlugin(useGSAP);

export const INTRO_SESSION_KEY = 'rajdeep_portfolio_intro_seen';

export function hasCompletedIntro() {
  if (typeof window === 'undefined') return false;
  try {
    return window.sessionStorage.getItem(INTRO_SESSION_KEY) === '1';
  } catch {
    return false;
  }
}

export function markIntroCompleted() {
  if (typeof window === 'undefined') return;
  try {
    window.sessionStorage.setItem(INTRO_SESSION_KEY, '1');
  } catch {
    // Ignore storage failures in restricted contexts
  }
}

// Per-letter landmark points struck sequentially by the moving orb (R -> A -> J -> D -> E -> E -> P)
const LETTER_SLOTS = [
  { char: 'R', strikeDy: 14, enterRot: -12, origin: '26% 65%', dissolveX: -26, dissolveY: -18 },
  { char: 'A', strikeDy: -16, enterRot: 10, origin: '50% 24%', dissolveX: -16, dissolveY: -24 },
  { char: 'J', strikeDy: 18, enterRot: -10, origin: '48% 82%', dissolveX: -8, dissolveY: -20 },
  { char: 'D', strikeDy: -12, enterRot: 8, origin: '24% 38%', dissolveX: 0, dissolveY: -28 },
  { char: 'E', strikeDy: 14, enterRot: -9, origin: '30% 68%', dissolveX: 8, dissolveY: -20 },
  { char: 'E', strikeDy: -14, enterRot: 9, origin: '30% 34%', dissolveX: 16, dissolveY: -24 },
  { char: 'P', strikeDy: 10, enterRot: 11, origin: '42% 48%', dissolveX: 26, dissolveY: -18 },
];

// Deterministic elliptical dust constellation (central focus cone + full desktop spread)
const DUST_PARTICLES = Array.from({ length: 76 }, (_, i) => {
  const angle = ((i * 137.508) % 360) * (Math.PI / 180);
  const inCenterBand = i % 2 === 0;
  const ring = 0.24 + ((i * 19) % 100) / 132;
  const spreadX = inCenterBand ? 215 : 590;
  const spreadY = inCenterBand ? 310 : 285;
  const cx = Math.round(720 + Math.cos(angle) * spreadX * ring);
  const cy = Math.round(450 + Math.sin(angle) * spreadY * ring);
  const isAmber = i % 5 === 2;
  const isCross = i === 7 || i === 23 || i === 41 || i === 59;
  return {
    id: i,
    cx,
    cy,
    r: isAmber ? 1.25 : i % 3 === 0 ? 1.4 : 0.85,
    opacity: Number((0.28 + ((i * 7) % 10) * 0.042).toFixed(2)),
    isAmber,
    isCross,
  };
});

// Soft dust motes emitted during Scene 04 dissolve
const DISSOLVE_MOTES = Array.from({ length: 42 }, (_, i) => {
  const angle = ((i * 131 + 18) % 360) * (Math.PI / 180);
  const left = 4 + ((i * 2.2) % 92);
  const top = 16 + ((i * 17) % 68);
  const dist = 42 + (i % 5) * 18;
  return {
    id: i,
    left: `${left.toFixed(1)}%`,
    top: `${top.toFixed(1)}%`,
    dx: Math.round(Math.cos(angle) * dist),
    dy: Math.round(Math.sin(angle) * dist * 0.65 - 26),
    variant: i % 4 === 1 ? 'amber' : i % 3 === 0 ? 'tiny' : 'ivory',
  };
});

// Build smooth SVG spline passing cleanly through each letter strike point in viewport pixel coordinates
function buildSmoothCurve(points) {
  if (points.length < 2) return '';
  let d = `M ${points[0].x.toFixed(1)} ${points[0].y.toFixed(1)}`;
  for (let i = 1; i < points.length - 1; i++) {
    const mx = ((points[i].x + points[i + 1].x) / 2).toFixed(1);
    const my = ((points[i].y + points[i + 1].y) / 2).toFixed(1);
    d += ` Q ${points[i].x.toFixed(1)} ${points[i].y.toFixed(1)}, ${mx} ${my}`;
  }
  const last = points[points.length - 1];
  d += ` L ${last.x.toFixed(1)} ${last.y.toFixed(1)}`;
  return d;
}

export function Intro({ onTransitionStart, onComplete }) {
  const rootRef = useRef(null);
  const backdropRef = useRef(null);
  const plasterVeilRef = useRef(null);
  const ribbonSvgRef = useRef(null);
  const ribbonPathRef = useRef(null);
  const sparkRef = useRef(null);
  const haloRef = useRef(null);
  const wordHaloRef = useRef(null);
  const dustRef = useRef(null);
  const subRef = useRef(null);
  const skipRef = useRef(null);
  const timelineRef = useRef(null);
  const exitStartedRef = useRef(false);

  const onTransitionStartRef = useRef(onTransitionStart);
  const onCompleteRef = useRef(onComplete);
  onTransitionStartRef.current = onTransitionStart;
  onCompleteRef.current = onComplete;

  const finishIntro = useCallback(() => {
    markIntroCompleted();
    onCompleteRef.current?.();
  }, []);

  const triggerSkip = useCallback(() => {
    if (exitStartedRef.current) return;
    exitStartedRef.current = true;

    timelineRef.current?.kill();
    onTransitionStartRef.current?.();

    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const root = rootRef.current;
    if (!root) {
      finishIntro();
      return;
    }

    if (reduced) {
      gsap.to(root, {
        opacity: 0,
        duration: 0.2,
        ease: 'power2.out',
        onComplete: finishIntro,
      });
      return;
    }

    const mobile = window.innerWidth < 768;
    const scaleDist = mobile ? 0.5 : 1;
    const slots = root.querySelectorAll('[data-intro-slot]');
    const motes = root.querySelectorAll('[data-intro-mote]');
    const sheens = root.querySelectorAll('[data-intro-sheen]');

    const exitTl = gsap.timeline({ onComplete: finishIntro });
    timelineRef.current = exitTl;

    exitTl
      .to(
        [
          skipRef.current,
          subRef.current,
          sparkRef.current,
          haloRef.current,
          ribbonPathRef.current,
          wordHaloRef.current,
          sheens,
          dustRef.current,
        ],
        {
          autoAlpha: 0,
          duration: 0.2,
          ease: 'power2.out',
        },
        0
      )
      .to(
        slots,
        {
          y: -16 * scaleDist,
          scale: 1.03,
          filter: 'blur(8px)',
          autoAlpha: 0,
          duration: 0.42,
          stagger: { amount: 0.08, from: 'center' },
          ease: 'power2.out',
        },
        0
      )
      .fromTo(
        motes,
        { autoAlpha: 0.8, scale: 0.9, x: 0, y: 0 },
        {
          x: (_, el) => Number(el.dataset.dx || 0) * scaleDist,
          y: (_, el) => Number(el.dataset.dy || 0) * scaleDist,
          scale: 0.15,
          autoAlpha: 0,
          duration: 0.46,
          ease: 'power2.out',
        },
        0
      )
      .to(
        backdropRef.current,
        { opacity: 0, duration: 0.48, ease: 'power2.inOut' },
        0.04
      )
      .to(
        plasterVeilRef.current,
        { opacity: 0, duration: 0.36, ease: 'power2.out' },
        0.08
      );
  }, [finishIntro]);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        triggerSkip();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [triggerSkip]);

  useGSAP(
    () => {
      let cancelled = false;
      const mm = gsap.matchMedia();

      const setupAfterFonts = async () => {
        try {
          if (document.fonts?.ready) {
            await document.fonts.ready;
          }
        } catch {
          // Proceed safely if Font Loading API unavailable
        }
        if (cancelled || !rootRef.current) return;

        mm.add('(prefers-reduced-motion: reduce)', () => {
          const root = rootRef.current;
          if (!root) return undefined;

          const glyphs = root.querySelectorAll('[data-intro-glyph]');
          const tl = gsap.timeline({ onComplete: finishIntro });
          timelineRef.current = tl;

          tl.fromTo(
            [glyphs, subRef.current],
            { autoAlpha: 0 },
            { autoAlpha: 1, duration: 0.22, ease: 'power1.out' },
            0
          )
            .fromTo(
              skipRef.current,
              { autoAlpha: 0 },
              { autoAlpha: 1, duration: 0.2, ease: 'power1.out' },
              0.04
            )
            .call(() => {
              exitStartedRef.current = true;
              onTransitionStartRef.current?.();
            }, null, 0.56)
            .to(
              [glyphs, subRef.current, skipRef.current],
              { autoAlpha: 0, duration: 0.22, ease: 'power1.out' },
              0.58
            )
            .to(
              backdropRef.current,
              { opacity: 0, duration: 0.26, ease: 'power1.out' },
              0.62
            );

          return () => tl.kill();
        });

        mm.add(
          {
            isDesktop: '(prefers-reduced-motion: no-preference) and (min-width: 768px)',
            isMobile: '(prefers-reduced-motion: no-preference) and (max-width: 767px)',
          },
          (context) => {
            const { isMobile } = context.conditions;
            const root = rootRef.current;
            const pathEl = ribbonPathRef.current;
            const svgEl = ribbonSvgRef.current;
            if (!root || !pathEl || !svgEl) return undefined;

            const vw = window.innerWidth;
            const vh = window.innerHeight;
            const cx0 = vw / 2;
            const cy0 = vh / 2;
            const scaleDist = isMobile ? 0.55 : 1;

            svgEl.setAttribute('viewBox', `0 0 ${vw} ${vh}`);

            const slots = Array.from(root.querySelectorAll('[data-intro-slot]'));
            const glyphs = Array.from(root.querySelectorAll('[data-intro-glyph]'));
            const sheens = Array.from(root.querySelectorAll('[data-intro-sheen]'));
            const motes = Array.from(root.querySelectorAll('[data-intro-mote]'));
            const dustDots = Array.from(root.querySelectorAll('[data-intro-dust-dot]'));

            // Measure exact viewport pixel coordinates of every letter center for the orb's kinetic path
            const strikePoints = slots.map((slot, idx) => {
              const r = slot.getBoundingClientRect();
              return {
                x: r.left + r.width / 2,
                y: r.top + r.height / 2 + LETTER_SLOTS[idx].strikeDy * scaleDist,
                rawX: r.left + r.width / 2,
                rawY: r.top + r.height / 2,
              };
            });

            // Orbit start at center -> arc into R -> sweep every letter landmark R..P -> lift to center above word
            const p0 = { x: cx0, y: cy0 };
            const curveMid = {
              x: (cx0 + strikePoints[0].x) / 2 - (isMobile ? 12 : 24),
              y: cy0 - (isMobile ? 22 : 38),
            };
            const releasePoint = { x: cx0, y: strikePoints[3].rawY - (isMobile ? 22 : 34) };
            const allWaypoints = [p0, curveMid, ...strikePoints, releasePoint];

            pathEl.setAttribute('d', buildSmoothCurve(allWaypoints));
            const totalLen = pathEl.getTotalLength();
            const tailLen = isMobile ? 56 : 112;

            // Locate leftmost turnaround (at R approach) so R < A < J < D < E < E < P stays monotonic
            let turnaroundDist = 0;
            let minX = Infinity;
            for (let d = 0; d <= totalLen * 0.45; d += 4) {
              const pt = pathEl.getPointAtLength(d);
              if (pt.x < minX) {
                minX = pt.x;
                turnaroundDist = d;
              }
            }

            let searchStart = turnaroundDist;
            const forwardLimit = totalLen * 0.88;
            const letterDistances = strikePoints.map((sp) => {
              let bestDist = searchStart;
              let bestSq = Infinity;
              for (let d = searchStart; d <= forwardLimit; d += 4) {
                const pt = pathEl.getPointAtLength(d);
                const dx = pt.x - sp.x;
                const dy = pt.y - sp.y;
                const sq = dx * dx + dy * dy;
                if (sq < bestSq) {
                  bestSq = sq;
                  bestDist = d;
                }
              }
              searchStart = bestDist;
              return bestDist;
            });

            // Initialize orb dead centered
            gsap.set([sparkRef.current, haloRef.current], {
              x: cx0,
              y: cy0,
              xPercent: -50,
              yPercent: -50,
            });
            gsap.set(pathEl, {
              strokeDasharray: `${tailLen} ${totalLen * 2}`,
              strokeDashoffset: tailLen,
              opacity: 1,
            });

            const orbProgress = { dist: 0 };
            const travelStart = 0.34;
            const travelDur = 1.56;
            const travelEase = gsap.parseEase('power1.out');

            // Invert easing curve once so every letter strikes on the exact frame the orb passes it
            const timeAtDistance = (targetD) => {
              const targetRatio = Math.max(0, Math.min(1, targetD / totalLen));
              let lo = 0;
              let hi = 1;
              for (let k = 0; k < 14; k++) {
                const mid = (lo + hi) / 2;
                if (travelEase(mid) < targetRatio) lo = mid;
                else hi = mid;
              }
              return travelStart + ((lo + hi) / 2) * travelDur;
            };

            const tl = gsap.timeline({ onComplete: finishIntro });
            timelineRef.current = tl;

            tl.fromTo(
              skipRef.current,
              { autoAlpha: 0, y: 6 },
              { autoAlpha: 1, y: 0, duration: 0.38, ease: 'power2.out' },
              0.14
            );

            // Scene 01 — The Spark Charges at Center (0.03s – 0.34s)
            tl.fromTo(
              haloRef.current,
              { autoAlpha: 0, scale: 0.4 },
              { autoAlpha: 1, scale: 1.08, duration: 0.22, ease: 'power2.out' },
              0.03
            )
              .fromTo(
                sparkRef.current,
                { autoAlpha: 0, scale: 0.35 },
                { autoAlpha: 1, scale: 1.32, duration: 0.22, ease: 'power3.out' },
                0.03
              )
              .to(
                [sparkRef.current, haloRef.current],
                { scale: 0.84, duration: 0.1, ease: 'power2.in' },
                0.24
              );

            // Scene 02 — Orb Sweeps R -> A -> J -> D -> E -> E -> P, Trailing Light & Catalyzing Letters
            tl.to(
              orbProgress,
              {
                dist: totalLen,
                duration: travelDur,
                ease: 'power1.out',
                onUpdate: () => {
                  const d = orbProgress.dist;
                  const pt = pathEl.getPointAtLength(d);
                  gsap.set([sparkRef.current, haloRef.current], { x: pt.x, y: pt.y });
                  // Comet tail clears naturally past end of path
                  pathEl.style.strokeDashoffset = String(tailLen - d * 1.07);
                },
              },
              travelStart
            );

            // Subtle dynamic orb pulse along sweep + catalytic letter ignition on impact
            letterDistances.forEach((d, idx) => {
              const cfg = LETTER_SLOTS[idx];
              const sp = strikePoints[idx];
              const strikeAt = timeAtDistance(d);
              const localDx = (sp.x - sp.rawX) * 0.4;
              const localDy = cfg.strikeDy * scaleDist * 0.55;

              // Each glyph springs cleanly into view from the orb's contact point
              tl.fromTo(
                glyphs[idx],
                {
                  autoAlpha: 0,
                  x: localDx,
                  y: localDy,
                  scale: 0.26,
                  rotation: cfg.enterRot,
                  transformOrigin: cfg.origin,
                  filter: 'brightness(1.45)',
                },
                {
                  autoAlpha: 1,
                  x: 0,
                  y: 0,
                  scale: 1,
                  rotation: 0,
                  filter: 'brightness(1)',
                  duration: 0.58,
                  ease: 'expo.out',
                },
                strikeAt
              );

              // Subtle orb strike ripple at moment of contact
              tl.to(
                sparkRef.current,
                { scale: 1.38, duration: 0.08, ease: 'power2.out' },
                strikeAt
              ).to(
                sparkRef.current,
                { scale: 0.9, duration: 0.1, ease: 'power2.inOut' },
                strikeAt + 0.08
              );
            });

            // Once orb completes P and lifts above center (1.92s), burst cleanly into the ambient halo
            const endOrbAt = travelStart + travelDur;
            tl.to(
              pathEl,
              { opacity: 0, duration: 0.22, ease: 'power2.out' },
              endOrbAt - 0.14
            )
              .to(
                sparkRef.current,
                { scale: 2.0, autoAlpha: 0, duration: 0.26, ease: 'power3.out' },
                endOrbAt - 0.04
              )
              .to(
                haloRef.current,
                { scale: 2.2, autoAlpha: 0, duration: 0.38, ease: 'power2.out' },
                endOrbAt - 0.04
              )
              .fromTo(
                wordHaloRef.current,
                { autoAlpha: 0, scale: 0.82 },
                { autoAlpha: 1, scale: 1, duration: 0.64, ease: 'power2.out' },
                endOrbAt - 0.06
              );

            // Scene 03 — Identity Reveal (1.96s – 2.90s): Sheen Sweep, Dust Constellation & Subtitle
            tl.set(sheens, { autoAlpha: 1, backgroundPosition: '130% 0%' }, 1.98)
              .to(
                sheens,
                {
                  backgroundPosition: '-130% 0%',
                  duration: 0.56,
                  stagger: 0.025,
                  ease: 'power2.inOut',
                },
                2.0
              )
              .to(
                sheens,
                { autoAlpha: 0, duration: 0.16, ease: 'power1.out' },
                2.54
              )
              .fromTo(
                dustRef.current,
                { autoAlpha: 0, scale: 0.94 },
                { autoAlpha: 1, scale: 1, duration: 0.62, ease: 'power2.out' },
                1.98
              )
              .to(
                dustDots,
                {
                  y: isMobile ? -4 : -8,
                  duration: 0.92,
                  stagger: { amount: 0.24, from: 'random' },
                  ease: 'sine.out',
                },
                2.0
              )
              .fromTo(
                subRef.current,
                { autoAlpha: 0, y: isMobile ? 8 : 12 },
                { autoAlpha: 1, y: 0, duration: 0.44, ease: 'power3.out' },
                2.08
              );

            // Scene 04 — Soft Dust Dissolve Into Existing Hero (2.90s – 3.92s)
            tl.call(() => {
              if (!exitStartedRef.current) {
                exitStartedRef.current = true;
                onTransitionStartRef.current?.();
              }
            }, null, 2.9)
              .to(
                [subRef.current, skipRef.current, wordHaloRef.current],
                { autoAlpha: 0, y: -6, duration: 0.24, ease: 'power2.out' },
                2.9
              )
              .to(
                slots,
                {
                  x: (idx) => LETTER_SLOTS[idx].dissolveX * scaleDist,
                  y: (idx) => LETTER_SLOTS[idx].dissolveY * scaleDist,
                  scale: 1.05,
                  filter: 'blur(9px)',
                  autoAlpha: 0,
                  duration: 0.68,
                  stagger: { amount: 0.14, from: 'center' },
                  ease: 'power2.inOut',
                },
                2.9
              )
              .fromTo(
                motes,
                { autoAlpha: 0.88, scale: 1, x: 0, y: 0 },
                {
                  immediateRender: false,
                  x: (_, el) => Number(el.dataset.dx || 0) * scaleDist,
                  y: (_, el) => Number(el.dataset.dy || 0) * scaleDist,
                  scale: 0.14,
                  autoAlpha: 0,
                  duration: 0.84,
                  stagger: { amount: 0.14, from: 'center' },
                  ease: 'power2.out',
                },
                2.92
              )
              .to(
                dustRef.current,
                { autoAlpha: 0, scale: 1.07, duration: 0.64, ease: 'power2.out' },
                2.96
              )
              .to(
                plasterVeilRef.current,
                { opacity: 0.72, duration: 0.36, ease: 'power2.inOut' },
                3.0
              )
              .to(
                backdropRef.current,
                { opacity: 0, duration: 0.84, ease: 'power2.inOut' },
                3.04
              )
              .to(
                plasterVeilRef.current,
                { opacity: 0, duration: 0.44, ease: 'power2.out' },
                3.44
              );

            return () => tl.kill();
          }
        );
      };

      setupAfterFonts();

      return () => {
        cancelled = true;
        timelineRef.current?.kill();
        mm.revert();
      };
    },
    { scope: rootRef }
  );

  return (
    <div
      ref={rootRef}
      className="intro-stage"
      role="region"
      aria-label="Portfolio opening title sequence"
    >
      <div ref={backdropRef} className="intro-backdrop" aria-hidden="true" />
      <div ref={plasterVeilRef} className="intro-plaster-veil" aria-hidden="true" />

      {/* Restrained Star-Like Constellation Layer */}
      <svg
        ref={dustRef}
        className="intro-dust"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        {DUST_PARTICLES.map((p) => (
          <g key={p.id} data-intro-dust-dot>
            {p.isCross ? (
              <path
                d={`M${p.cx} ${p.cy - 3} V${p.cy + 3} M${p.cx - 3} ${p.cy} H${p.cx + 3}`}
                stroke={p.isAmber ? '#C48341' : '#EAE4DC'}
                strokeOpacity={p.opacity + 0.14}
                strokeWidth="0.9"
              />
            ) : (
              <circle
                cx={p.cx}
                cy={p.cy}
                r={p.r}
                fill={p.isAmber ? '#C48341' : '#EAE4DC'}
                fillOpacity={p.opacity}
              />
            )}
          </g>
        ))}
      </svg>

      {/* Luminous Comet Tail Tracing Behind Moving Spark */}
      <svg ref={ribbonSvgRef} className="intro-ribbon-svg" aria-hidden="true">
        <defs>
          <linearGradient id="introCometGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#C48341" stopOpacity="0.45" />
            <stop offset="55%" stopColor="#EAE4DC" stopOpacity="0.88" />
            <stop offset="100%" stopColor="#FAF6EF" stopOpacity="1" />
          </linearGradient>
        </defs>
        <path ref={ribbonPathRef} className="intro-ribbon-path" />
      </svg>

      {/* Travelling Origin Spark & Halo */}
      <div className="intro-origin" aria-hidden="true">
        <div ref={haloRef} className="intro-origin__halo" />
        <div ref={sparkRef} className="intro-origin__spark" />
      </div>

      {/* Satoshi Bold Clean Kinetic Word Reveal */}
      <div className="intro-center">
        <div className="intro-word-stage">
          <div ref={wordHaloRef} className="intro-word-halo" aria-hidden="true" />

          <h1 className="intro-word" aria-label="Rajdeep">
            {LETTER_SLOTS.map((item, idx) => (
              <span
                key={`${item.char}-${idx}`}
                className="intro-char-slot"
                data-intro-slot
              >
                <span className="intro-char-glyph" data-intro-glyph aria-hidden="true">
                  {item.char}
                </span>
                <span className="intro-char-sheen" data-intro-sheen aria-hidden="true">
                  {item.char}
                </span>
              </span>
            ))}
          </h1>

          {/* Fine Dispersion Dust Motes for Scene 04 Dissolve */}
          <div className="intro-motes" aria-hidden="true">
            {DISSOLVE_MOTES.map((mote) => (
              <span
                key={mote.id}
                className={`intro-mote intro-mote--${mote.variant}`}
                style={{ left: mote.left, top: mote.top }}
                data-intro-mote
                data-dx={mote.dx}
                data-dy={mote.dy}
              />
            ))}
          </div>

          <p ref={subRef} className="intro-sub">
            Full-Stack Developer
          </p>
        </div>
      </div>

      {/* Subtle Skip Control */}
      <button
        ref={skipRef}
        type="button"
        className="intro-skip"
        onClick={triggerSkip}
        aria-label="Skip intro sequence"
      >
        <span>SKIP INTRO</span>
        <svg width="12" height="10" viewBox="0 0 12 10" fill="none" aria-hidden="true">
          <path
            d="M1 5H10.5M7 1.5L10.5 5L7 8.5"
            stroke="currentColor"
            strokeWidth="1.15"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
    </div>
  );
}
