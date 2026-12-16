import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { HERO_CONTENT } from '../data/heroContent';
import { ArrowUpRightIcon, PauseGlyphIcon, ReplayIcon } from './Icons';
import './Hero.css';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const CYCLE_ORDER = ['money-lender', 'meetmind-ai', 'quick-chat', null];

export function Hero({ ready = true, onChromeVisibilityChange }) {
  const stageRef = useRef(null);
  const timelineRef = useRef(null);
  const readyRef = useRef(ready);
  readyRef.current = ready;
  const floatTweensRef = useRef([]);
  const planeRefs = useRef({});
  const worldParallaxRef = useRef(null);
  const portraitRigRef = useRef(null);
  const nameLayerRef = useRef(null);
  const introDoneRef = useRef(false);

  const [activeIndex, setActiveIndex] = useState(null);
  const [userLocked, setUserLocked] = useState(false);
  const [paused, setPaused] = useState(false);

  const activeProject =
    activeIndex !== null ? HERO_CONTENT.projects[activeIndex] : null;
  const activeId = activeProject?.id || 'all';

  const setPlaneRef = useCallback((key) => (el) => {
    if (el) planeRefs.current[key] = el;
  }, []);

  const handleSelectProject = useCallback((index) => {
    setUserLocked(true);
    setActiveIndex((prev) => (prev === index ? null : index));
  }, []);

  const handleTogglePause = useCallback(() => {
    setPaused((prev) => {
      const next = !prev;
      floatTweensRef.current.forEach((tw) => {
        if (!tw) return;
        if (next) tw.pause();
        else tw.resume();
      });
      return next;
    });
  }, []);

  const handleReplay = useCallback(() => {
    if (!timelineRef.current) return;
    introDoneRef.current = false;
    setActiveIndex(null);
    setUserLocked(false);
    setPaused(false);
    floatTweensRef.current.forEach((tw) => tw?.pause(0));
    const panels = Object.values(planeRefs.current).filter(Boolean);
    if (panels.length) {
      const veils = panels.map((p) => p.querySelector('.cinema-panel__veil')).filter(Boolean);
      gsap.set([...panels, ...veils], { clearProps: 'all' });
    }
    onChromeVisibilityChange?.(false);
    timelineRef.current.restart();
  }, [onChromeVisibilityChange]);

  // Automatic gentle cinematic project cycle once intro settles (stops if Paused or manual-locked)
  useEffect(() => {
    if (paused || userLocked) return undefined;

    let cycleStep = 0;
    const timer = window.setInterval(() => {
      if (!introDoneRef.current) return;
      const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
      if (mq.matches) return;

      cycleStep = (cycleStep + 1) % CYCLE_ORDER.length;
      const targetId = CYCLE_ORDER[cycleStep];
      if (!targetId) {
        setActiveIndex(null);
      } else {
        const idx = HERO_CONTENT.projects.findIndex((p) => p.id === targetId);
        if (idx >= 0) setActiveIndex(idx);
      }
    }, 6800);

    return () => window.clearInterval(timer);
  }, [paused, userLocked]);

  // Gradual GSAP depth/opacity/position transitions across genuine project visuals (no brightness jumps)
  useEffect(() => {
    if (!introDoneRef.current && activeId === 'all') return;

    const planes = planeRefs.current;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const dur = mq.matches ? 0 : 1.15;
    const ease = 'power2.inOut';
    const isMob = typeof window !== 'undefined' && window.innerWidth < 768;

    const mlMain = planes.leftPrimary;
    const mmMain = planes.rightPrimary;
    const qcMain = planes.rightForeground;
    const leftBg = planes.backLeftPortal;
    const dashBg = planes.backRightDashboard;
    const darkBg = planes.backBottomDark;

    const mlVeil = mlMain.querySelector('.cinema-panel__veil');
    const mmVeil = mmMain.querySelector('.cinema-panel__veil');
    const qcVeil = qcMain.querySelector('.cinema-panel__veil');
    const darkVeil = darkBg?.querySelector('.cinema-panel__veil');

    if (!mlMain || !mmMain || !qcMain) return;

    if (activeId === 'all') {
      gsap.to(mlMain, { x: 0, y: 0, scale: 1, rotateY: 16, opacity: 1, duration: dur, ease, overwrite: 'auto' });
      gsap.to(mmMain, { x: 0, y: 0, scale: 1, rotateY: -16, opacity: 1, duration: dur, ease, overwrite: 'auto' });
      gsap.to(qcMain, { x: 0, y: 0, scale: 1, rotateY: -18, opacity: 1, duration: dur, ease, overwrite: 'auto' });
      if (mlVeil) gsap.to(mlVeil, { opacity: 0.06, duration: dur, ease, overwrite: 'auto' });
      if (mmVeil) gsap.to(mmVeil, { opacity: 0.06, duration: dur, ease, overwrite: 'auto' });
      if (qcVeil) gsap.to(qcVeil, { opacity: 0.04, duration: dur, ease, overwrite: 'auto' });
      if (darkVeil) gsap.to(darkVeil, { opacity: 0.04, duration: dur, ease, overwrite: 'auto' });
      if (leftBg) gsap.to(leftBg, { x: 0, scale: 1, opacity: 0.8, duration: dur, ease, overwrite: 'auto' });
      if (dashBg) gsap.to(dashBg, { x: 0, scale: 1, opacity: 0.72, duration: dur, ease, overwrite: 'auto' });
      if (darkBg) gsap.to(darkBg, { x: 0, y: 0, scale: 1, rotateY: 18, opacity: 1, duration: dur, ease, overwrite: 'auto' });
    } else if (activeId === 'money-lender') {
      gsap.to(mlMain, { x: isMob ? 6 : 8, y: -2, scale: 1.025, rotateY: 11, opacity: 1, duration: dur, ease, overwrite: 'auto' });
      gsap.to(mmMain, { x: isMob ? 4 : 8, y: 4, scale: 0.97, rotateY: -18, opacity: 1, duration: dur, ease, overwrite: 'auto' });
      gsap.to(qcMain, { x: isMob ? 4 : 8, y: 6, scale: 0.96, rotateY: -20, opacity: 1, duration: dur, ease, overwrite: 'auto' });
      if (mlVeil) gsap.to(mlVeil, { opacity: 0, duration: dur, ease, overwrite: 'auto' });
      if (mmVeil) gsap.to(mmVeil, { opacity: 0.48, duration: dur, ease, overwrite: 'auto' });
      if (qcVeil) gsap.to(qcVeil, { opacity: 0.54, duration: dur, ease, overwrite: 'auto' });
      if (darkVeil) gsap.to(darkVeil, { opacity: 0, duration: dur, ease, overwrite: 'auto' });
      if (leftBg) gsap.to(leftBg, { x: -6, scale: 1.03, opacity: 0.92, duration: dur, ease, overwrite: 'auto' });
      if (dashBg) gsap.to(dashBg, { scale: 0.97, opacity: 0.36, duration: dur, ease, overwrite: 'auto' });
      if (darkBg) gsap.to(darkBg, { x: isMob ? 6 : 14, y: -4, scale: 1.04, rotateY: 12, opacity: 1, duration: dur, ease, overwrite: 'auto' });
    } else if (activeId === 'meetmind-ai') {
      gsap.to(mlMain, { x: isMob ? -4 : -8, y: 4, scale: 0.97, rotateY: 18, opacity: 1, duration: dur, ease, overwrite: 'auto' });
      gsap.to(mmMain, { x: isMob ? -4 : -6, y: -2, scale: 1.025, rotateY: -11, opacity: 1, duration: dur, ease, overwrite: 'auto' });
      gsap.to(qcMain, { x: isMob ? 4 : 8, y: 6, scale: 0.96, rotateY: -20, opacity: 1, duration: dur, ease, overwrite: 'auto' });
      if (mlVeil) gsap.to(mlVeil, { opacity: 0.48, duration: dur, ease, overwrite: 'auto' });
      if (mmVeil) gsap.to(mmVeil, { opacity: 0, duration: dur, ease, overwrite: 'auto' });
      if (qcVeil) gsap.to(qcVeil, { opacity: 0.54, duration: dur, ease, overwrite: 'auto' });
      if (darkVeil) gsap.to(darkVeil, { opacity: 0.52, duration: dur, ease, overwrite: 'auto' });
      if (leftBg) gsap.to(leftBg, { scale: 0.97, opacity: 0.38, duration: dur, ease, overwrite: 'auto' });
      if (dashBg) gsap.to(dashBg, { x: -6, scale: 1.02, opacity: 0.86, duration: dur, ease, overwrite: 'auto' });
      if (darkBg) gsap.to(darkBg, { x: isMob ? -4 : -8, y: 6, scale: 0.96, rotateY: 20, opacity: 1, duration: dur, ease, overwrite: 'auto' });
    } else if (activeId === 'quick-chat') {
      gsap.to(mlMain, { x: isMob ? -4 : -10, y: 6, scale: 0.96, rotateY: 19, opacity: 1, duration: dur, ease, overwrite: 'auto' });
      gsap.to(mmMain, { x: isMob ? -4 : -8, y: -6, scale: 0.96, rotateY: -18, opacity: 1, duration: dur, ease, overwrite: 'auto' });
      gsap.to(qcMain, {
        x: isMob ? -14 : -24,
        y: isMob ? -6 : -12,
        scale: isMob ? 1.1 : 1.06,
        rotateY: -10,
        opacity: 1,
        duration: dur,
        ease,
        overwrite: 'auto',
      });
      if (mlVeil) gsap.to(mlVeil, { opacity: 0.54, duration: dur, ease, overwrite: 'auto' });
      if (mmVeil) gsap.to(mmVeil, { opacity: 0.54, duration: dur, ease, overwrite: 'auto' });
      if (qcVeil) gsap.to(qcVeil, { opacity: 0, duration: dur, ease, overwrite: 'auto' });
      if (darkVeil) gsap.to(darkVeil, { opacity: 0.54, duration: dur, ease, overwrite: 'auto' });
      if (leftBg) gsap.to(leftBg, { scale: 0.96, opacity: 0.38, duration: dur, ease, overwrite: 'auto' });
      if (dashBg) gsap.to(dashBg, { scale: 0.96, opacity: 0.38, duration: dur, ease, overwrite: 'auto' });
      if (darkBg) gsap.to(darkBg, { x: isMob ? -4 : -8, y: 6, scale: 0.96, rotateY: 20, opacity: 1, duration: dur, ease, overwrite: 'auto' });
    }
  }, [activeId]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        onChromeVisibilityChange?.(false);
        introDoneRef.current = false;

        // Subtle continuous ambient background breath (starts only after intro completes)
        const f1 = gsap.to('[data-float-left]', {
          y: -7,
          duration: 5.5,
          ease: 'sine.inOut',
          yoyo: true,
          repeat: -1,
          paused: true,
        });
        const f2 = gsap.to('[data-float-right]', {
          y: 7,
          duration: 6.2,
          ease: 'sine.inOut',
          yoyo: true,
          repeat: -1,
          paused: true,
        });
        const f3 = gsap.to('[data-float-deep]', {
          y: -5,
          duration: 7.1,
          ease: 'sine.inOut',
          yoyo: true,
          repeat: -1,
          paused: true,
        });
        floatTweensRef.current = [f1, f2, f3];

        const tl = gsap.timeline({
          paused: !readyRef.current,
          onComplete: () => {
            introDoneRef.current = true;
            onChromeVisibilityChange?.(true);
            floatTweensRef.current.forEach((tw) => tw?.play());
          },
        });
        timelineRef.current = tl;

        // Scene 1 — Atmosphere (0.0s – 0.5s): warm glow & reticle wake gently
        tl.fromTo(
          '[data-scene-glow]',
          { opacity: 0, scale: 0.96 },
          { opacity: 1, scale: 1, duration: 0.5, ease: 'power2.out' },
          0
        )
          .fromTo(
            '[data-scene-reticle]',
            { opacity: 0, scale: 0.95 },
            { opacity: 1, scale: 1, duration: 0.55, ease: 'power2.out' },
            0.08
          )
          // Scene 2 — Portrait entrance (0.5s – 1.6s): deliberate rise from below viewport
          .fromTo(
            '[data-scene-portrait-rise]',
            { yPercent: 40, opacity: 0 },
            { yPercent: 0, opacity: 1, duration: 1.1, ease: 'expo.out' },
            0.5
          )
          .fromTo(
            '[data-scene-portrait-scale]',
            { scale: 1.07 },
            { scale: 1, duration: 1.15, ease: 'power3.out' },
            0.5
          )
          .fromTo(
            '[data-scene-aura]',
            { opacity: 0, scale: 0.9 },
            { opacity: 1, scale: 1, duration: 0.9, ease: 'power2.out' },
            0.65
          )
          // Scene 3 — Project world (1.2s – 2.4s): Money Lender left, MeetMind right, depth planes & Quick Chat
          .fromTo(
            '[data-scene-proj="left"]',
            { x: -56, opacity: 0, clipPath: 'inset(0 28% 0 0)' },
            { x: 0, opacity: 1, clipPath: 'inset(0 0% 0 0)', clearProps: 'clipPath', duration: 0.82, ease: 'power3.out' },
            1.2
          )
          .fromTo(
            '[data-scene-proj="right"]',
            { x: 56, opacity: 0, clipPath: 'inset(0 0 0 28%)' },
            { x: 0, opacity: 1, clipPath: 'inset(0 0% 0 0%)', clearProps: 'clipPath', duration: 0.82, ease: 'power3.out' },
            1.36
          )
          .fromTo(
            '[data-scene-proj="back"]',
            { scale: 0.92, opacity: 0 },
            { scale: 1, opacity: 1, duration: 0.68, stagger: 0.1, ease: 'power2.out' },
            1.54
          )
          .fromTo(
            '[data-scene-proj="qc-left"]',
            { x: -46, opacity: 0 },
            { x: 0, opacity: 1, duration: 0.62, ease: 'power3.out' },
            1.78
          )
          .fromTo(
            '[data-scene-proj="qc"]',
            { x: 46, opacity: 0 },
            { x: 0, opacity: 1, duration: 0.62, ease: 'power3.out' },
            1.78
          )
          // Scene 4 — Identity reveal (2.2s – 3.1s): bottom mist, hairline + RAJDEEP SINGH. climax
          .fromTo(
            '[data-scene-plinth]',
            { opacity: 0 },
            { opacity: 1, duration: 0.72, ease: 'power2.out' },
            2.05
          )
          .fromTo(
            '[data-scene-bottom-rule]',
            { scaleX: 0, opacity: 0, transformOrigin: 'center center' },
            { scaleX: 1, opacity: 1, duration: 0.6, ease: 'power2.out' },
            2.15
          )
          .fromTo(
            '[data-scene-name-word]',
            { yPercent: 108, opacity: 0 },
            {
              yPercent: 0,
              opacity: 1,
              duration: 0.74,
              stagger: 0.1,
              ease: 'power4.out',
            },
            2.2
          )
          .fromTo(
            '[data-scene-dot]',
            { scale: 0, opacity: 0 },
            { scale: 1, opacity: 1, duration: 0.32, ease: 'power3.out' },
            2.78
          )
          // Scene 5 — Final composition (3.1s – 3.5s): quiet nav + minimal bottom controls
          .call(() => onChromeVisibilityChange?.(true), null, 3.1)
          .fromTo(
            '[data-scene-hud]',
            { y: 8, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.38, stagger: 0.05, ease: 'power2.out' },
            3.1
          );
      });

      // Desktop pointer depth parallax (portrait almost stationary; background shifts gently)
      mm.add('(prefers-reduced-motion: no-preference) and (min-width: 768px) and (pointer: fine)', () => {
        const stage = stageRef.current;
        if (!stage) return undefined;

        const worldX = gsap.quickTo(worldParallaxRef.current, 'x', { duration: 1.05, ease: 'power3.out' });
        const worldY = gsap.quickTo(worldParallaxRef.current, 'y', { duration: 1.05, ease: 'power3.out' });
        const portraitX = gsap.quickTo(portraitRigRef.current, 'x', { duration: 0.9, ease: 'power3.out' });
        const portraitY = gsap.quickTo(portraitRigRef.current, 'y', { duration: 0.9, ease: 'power3.out' });
        const nameX = gsap.quickTo(nameLayerRef.current, 'x', { duration: 0.85, ease: 'power3.out' });

        const onMove = (event) => {
          if (!introDoneRef.current) return;
          const rect = stage.getBoundingClientRect();
          if (!rect.width || !rect.height) return;
          const nx = (event.clientX - rect.left) / rect.width - 0.5;
          const ny = (event.clientY - rect.top) / rect.height - 0.5;

          worldX(nx * -22);
          worldY(ny * -10);
          portraitX(nx * 6);
          portraitY(ny * 3);
          nameX(nx * 5);
        };

        const onLeave = () => {
          worldX(0);
          worldY(0);
          portraitX(0);
          portraitY(0);
          nameX(0);
        };

        stage.addEventListener('pointermove', onMove);
        stage.addEventListener('pointerleave', onLeave);

        return () => {
          stage.removeEventListener('pointermove', onMove);
          stage.removeEventListener('pointerleave', onLeave);
        };
      });

      mm.add('(prefers-reduced-motion: reduce)', () => {
        if (!readyRef.current) return;
        introDoneRef.current = true;
        onChromeVisibilityChange?.(true);
        gsap.set(
          '[data-scene-glow], [data-scene-reticle], [data-scene-portrait-rise], [data-scene-portrait-scale], [data-scene-aura], [data-scene-proj], [data-scene-plinth], [data-scene-bottom-rule], [data-scene-name-word], [data-scene-dot], [data-scene-hud]',
          { clearProps: 'all' }
        );
      });

      return () => {
        floatTweensRef.current.forEach((tw) => tw?.kill());
        floatTweensRef.current = [];
        mm.revert();
      };
    },
    { scope: stageRef }
  );

  // Start Hero entrance exactly once when coordinated intro begins its transition
  useEffect(() => {
    if (!ready) return;

    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) {
      introDoneRef.current = true;
      onChromeVisibilityChange?.(true);
      gsap.set(
        '[data-scene-glow], [data-scene-reticle], [data-scene-portrait-rise], [data-scene-portrait-scale], [data-scene-aura], [data-scene-proj], [data-scene-plinth], [data-scene-bottom-rule], [data-scene-name-word], [data-scene-dot], [data-scene-hud]',
        { clearProps: 'all' }
      );
      return;
    }

    const tl = timelineRef.current;
    if (tl && !introDoneRef.current && tl.paused() && tl.progress() === 0) {
      tl.play();
    }
  }, [ready, onChromeVisibilityChange]);

  return (
    <section
      ref={stageRef}
      className="cinema-stage"
      data-focused-project={activeId}
      aria-label="Rajdeep Singh — Cinematic Portfolio Opening"
    >
      {/* Layer 0: Warm Sunlit Limestone Sky, Sunlight Beam, Subtle Grain & Architectural Halo */}
      <div className="cinema-atmosphere" data-scene-glow aria-hidden="true" />
      <div className="cinema-grain" aria-hidden="true" />

      <div className="cinema-reticle" aria-hidden="true">
        <svg className="cinema-reticle__svg" data-scene-reticle viewBox="0 0 800 600" fill="none">
          <defs>
            <linearGradient id="reticleVFade" x1="0" y1="0" x2="0" y2="600" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#191614" stopOpacity="0" />
              <stop offset="16%" stopColor="#191614" stopOpacity="0.09" />
              <stop offset="78%" stopColor="#191614" stopOpacity="0.07" />
              <stop offset="100%" stopColor="#191614" stopOpacity="0" />
            </linearGradient>
          </defs>
          <line x1="400" y1="0" x2="400" y2="560" stroke="url(#reticleVFade)" strokeWidth="1" />
          {/* Large architectural halo ring framing portrait center */}
          <circle
            cx="400"
            cy="278"
            r="224"
            stroke="rgba(25,22,20,0.22)"
            strokeWidth="1"
          />
          {/* Top 4-point registration star crosshair right over crown */}
          <path
            d="M400 41 L402.8 51.2 L413 54 L402.8 56.8 L400 67 L397.2 56.8 L387 54 L397.2 51.2 Z"
            fill="#191614"
            fillOpacity="0.72"
          />
        </svg>
      </div>

      {/* Layer 1: Multi-Depth Perspective Project World Behind Portrait */}
      <div ref={worldParallaxRef} className="cinema-world" aria-hidden="true">
        {/* Back-Left Depth: Genuine Dark Money Lender Live Landing Portal */}
        <div className="cinema-plane cinema-plane--back-left" data-scene-proj="back">
          <div data-float-deep>
            <div ref={setPlaneRef('backLeftPortal')} className="cinema-panel cinema-panel--dark">
              <img
                src={HERO_CONTENT.planes.backLeftPortal.src}
                alt=""
                loading="eager"
                decoding="async"
              />
            </div>
          </div>
        </div>

        {/* Back-Right Depth: MeetMind AI System Readiness Dashboard */}
        <div className="cinema-plane cinema-plane--back-dash" data-scene-proj="back">
          <div data-float-deep>
            <div ref={setPlaneRef('backRightDashboard')} className="cinema-panel cinema-panel--soft">
              <img
                src={HERO_CONTENT.planes.backRightDashboard.src}
                alt=""
                loading="eager"
                decoding="async"
              />
            </div>
          </div>
        </div>

        {/* Lower-Left Foreground Depth: Dark Money Lender preview balancing Quick Chat */}
        <div className="cinema-plane cinema-plane--back-dark" data-scene-proj="qc-left">
          <div data-float-left>
            <div ref={setPlaneRef('backBottomDark')} className="cinema-panel cinema-panel--dark">
              <img
                src={HERO_CONTENT.planes.backBottomDark.src}
                alt=""
                loading="eager"
                decoding="async"
              />
              <div className="cinema-panel__veil cinema-panel__veil--dark" aria-hidden="true" />
            </div>
          </div>
        </div>

        {/* Primary Left Projection: Light Money Lender Portfolio Overview */}
        <div className="cinema-plane cinema-plane--ml" data-scene-proj="left">
          <div data-float-left>
            <div
              ref={setPlaneRef('leftPrimary')}
              className="cinema-panel cinema-panel--window cinema-panel--light"
            >
              <div className="cinema-window-bar">
                <span className="cinema-window-dots">
                  <i />
                  <i />
                  <i />
                </span>
                <span className="cinema-window-title">Money Lender</span>
              </div>
              <div className="cinema-panel__media">
                <img src={HERO_CONTENT.planes.leftPrimary.src} alt="" loading="eager" decoding="async" />
              </div>
              <div className="cinema-panel__veil" aria-hidden="true" />
            </div>
          </div>
        </div>

        {/* Primary Right Projection: MeetMind AI Local Meeting Intelligence */}
        <div className="cinema-plane cinema-plane--mm" data-scene-proj="right">
          <div data-float-right>
            <div
              ref={setPlaneRef('rightPrimary')}
              className="cinema-panel cinema-panel--window cinema-panel--light"
            >
              <div className="cinema-window-bar">
                <span className="cinema-window-dots">
                  <i />
                  <i />
                  <i />
                </span>
                <span className="cinema-window-title">MeetMind AI · Local Meeting Intelligence</span>
              </div>
              <div className="cinema-panel__media">
                <img
                  src={HERO_CONTENT.planes.rightPrimary.src}
                  alt=""
                  loading="eager"
                  decoding="async"
                />
              </div>
              <div className="cinema-panel__veil" aria-hidden="true" />
            </div>
          </div>
        </div>

        {/* Foreground-Right Overlapping Projection: Quick Chat Dark Workspace */}
        <div className="cinema-plane cinema-plane--qc" data-scene-proj="qc">
          <div data-float-right>
            <div
              ref={setPlaneRef('rightForeground')}
              className="cinema-panel cinema-panel--window cinema-panel--qc-dark"
            >
              <img
                src={HERO_CONTENT.planes.rightForeground.src}
                alt=""
                loading="eager"
                decoding="async"
              />
              <div className="cinema-panel__veil cinema-panel__veil--dark" aria-hidden="true" />
            </div>
          </div>
        </div>
      </div>

      {/* Layer 2: Dominant Centered Portrait Cutout */}
      <div className="cinema-portrait-stage">
        <div ref={portraitRigRef} className="cinema-portrait-parallax">
          <div className="cinema-portrait-offset">
            <div className="cinema-portrait-rise" data-scene-portrait-rise>
              <div className="cinema-portrait-aura" data-scene-aura aria-hidden="true" />
              <div className="cinema-portrait-shadow">
                <img
                  src={HERO_CONTENT.portrait.src}
                  alt={HERO_CONTENT.portrait.alt}
                  width={HERO_CONTENT.portrait.width}
                  height={HERO_CONTENT.portrait.height}
                  fetchPriority="high"
                  loading="eager"
                  decoding="sync"
                  className="cinema-portrait-img"
                  data-scene-portrait-scale
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Layer 3: Warm Atmospheric Bottom Espresso Mist Plinth */}
      <div className="cinema-mist-clouds" data-scene-plinth aria-hidden="true" />
      <div className="cinema-plinth" data-scene-plinth aria-hidden="true" />

      {/* Layer 4: Monumental Name Over Lower Torso + Crosshair Rule + Minimal HUD */}
      <div className="cinema-foreground">
        <div ref={nameLayerRef} className="cinema-signature">
          <h1 className="cinema-signature__title">
            <span className="cinema-signature__mask">
              <span className="cinema-signature__word" data-scene-name-word>
                {HERO_CONTENT.firstName}
              </span>
            </span>{' '}
            <span className="cinema-signature__mask">
              <span className="cinema-signature__word" data-scene-name-word>
                {HERO_CONTENT.lastName}
                <span className="cinema-signature__dot" data-scene-dot>
                  .
                </span>
              </span>
            </span>
          </h1>
        </div>

        {/* Center horizontal hairline + symmetrical + tick */}
        <div className="cinema-bottom-divider" data-scene-bottom-rule aria-hidden="true">
          <span className="cinema-bottom-divider__line" />
          <svg className="cinema-bottom-divider__tick" width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M8 1V15M1 8H15" stroke="rgba(234,228,220,0.72)" strokeWidth="1" />
          </svg>
          <span className="cinema-bottom-divider__line" />
        </div>

        <footer className="cinema-hud" data-scene-hud aria-label="Supporting details and project switcher">
          <div className="cinema-hud__caption">
            <span className="cinema-hud__chevron" aria-hidden="true">
              &gt;
            </span>
            <span className="cinema-hud__meta">
              {activeProject ? activeProject.subtitle : HERO_CONTENT.locationNote}
            </span>
            {activeProject?.href && (
              <a
                className="cinema-hud__ext"
                href={activeProject.href}
                target="_blank"
                rel="noreferrer"
                aria-label={`Open ${activeProject.label} live application`}
              >
                <ArrowUpRightIcon />
              </a>
            )}
          </div>

          <div className="cinema-hud__controls" role="group" aria-label="Project selector and playback controls">
            <div className="cinema-hud__tabs">
              {HERO_CONTENT.projects.map((project, idx) => (
                <button
                  key={project.id}
                  type="button"
                  className={`cinema-hud__tab ${activeIndex === idx ? 'is-active' : ''}`}
                  aria-pressed={activeIndex === idx}
                  onClick={() => handleSelectProject(idx)}
                >
                  <span className="cinema-hud__code">{project.code}</span>
                  <span className="cinema-hud__label">{project.label}</span>
                </button>
              ))}
            </div>

            <div className="cinema-hud__actions">
              <button
                type="button"
                className="cinema-hud__pill"
                onClick={handleTogglePause}
                aria-pressed={paused}
                title={paused ? 'Resume background motion & cycle' : 'Pause background motion & cycle'}
              >
                <PauseGlyphIcon paused={paused} />
                <span>{paused ? 'PLAY' : 'PAUSE'}</span>
              </button>

              <button
                type="button"
                className="cinema-hud__pill"
                onClick={handleReplay}
                title="Replay opening sequence"
                aria-label="Replay opening sequence"
              >
                <ReplayIcon />
                <span>REPLAY</span>
              </button>
            </div>
          </div>
        </footer>
      </div>
    </section>
  );
}
