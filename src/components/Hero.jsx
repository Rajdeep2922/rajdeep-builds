import { useCallback, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { HERO_CONTENT } from '../data/heroContent';
import { ArrowUpRightIcon, StepArrowIcon } from './Icons';
import './Hero.css';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const TOTAL_PROJECTS = HERO_CONTENT.projects.length;

export function Hero({
  ready = true,
  activeIndex = null,
  onSelectProject,
  onOpenWorkDetails,
  onChromeVisibilityChange,
}) {
  const stageRef = useRef(null);
  const timelineRef = useRef(null);
  const readyRef = useRef(ready);
  readyRef.current = ready;
  const planeRefs = useRef({});
  const introDoneRef = useRef(false);

  const activeProject =
    activeIndex !== null ? HERO_CONTENT.projects[activeIndex] : null;
  const activeId = activeProject?.id || 'all';

  const setPlaneRef = useCallback((key) => (el) => {
    if (el) planeRefs.current[key] = el;
  }, []);

  const handleSelectProject = useCallback(
    (index) => {
      onSelectProject?.((prev) => (prev === index ? null : index));
    },
    [onSelectProject]
  );

  const handleStepProject = useCallback(
    (delta) => {
      onSelectProject?.((prev) => {
        if (prev === null) return delta > 0 ? 0 : TOTAL_PROJECTS - 1;
        return (prev + delta + TOTAL_PROJECTS) % TOTAL_PROJECTS;
      });
    },
    [onSelectProject]
  );

  // One-shot GSAP transition when user manually selects a project preview; completely stationary afterward
  useEffect(() => {
    if (!introDoneRef.current && activeId === 'all') return;

    const planes = planeRefs.current;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const dur = mq.matches ? 0 : 1.05;
    const ease = 'power3.inOut';
    const isMob = typeof window !== 'undefined' && window.innerWidth < 768;

    const mlMain = planes.leftPrimary;
    const mmMain = planes.rightPrimary;
    const qcMain = planes.rightForeground;
    const leftBg = planes.backLeftPortal;
    const dashBg = planes.backRightDashboard;
    const darkBg = planes.backBottomDark;

    if (!mlMain || !mmMain || !qcMain) return;

    const mlVeil = mlMain.querySelector('.cinema-panel__veil');
    const mmVeil = mmMain.querySelector('.cinema-panel__veil');
    const qcVeil = qcMain.querySelector('.cinema-panel__veil');
    const darkVeil = darkBg?.querySelector('.cinema-panel__veil');

    if (activeId === 'all') {
      gsap.to(mlMain, { x: 0, y: 0, scale: 1, rotateY: 16, rotateZ: -0.5, opacity: 1, force3D: true, duration: dur, ease, overwrite: 'auto' });
      gsap.to(mmMain, { x: 0, y: 0, scale: 1, rotateY: -16, rotateZ: 0.5, opacity: 1, force3D: true, duration: dur, ease, overwrite: 'auto' });
      gsap.to(qcMain, { x: 0, y: 0, scale: 1, rotateY: -18, rotateZ: 0, opacity: 1, force3D: true, duration: dur, ease, overwrite: 'auto' });
      if (mlVeil) gsap.to(mlVeil, { opacity: 0.06, duration: dur, ease, overwrite: 'auto' });
      if (mmVeil) gsap.to(mmVeil, { opacity: 0.06, duration: dur, ease, overwrite: 'auto' });
      if (qcVeil) gsap.to(qcVeil, { opacity: 0.04, duration: dur, ease, overwrite: 'auto' });
      if (darkVeil) gsap.to(darkVeil, { opacity: 0.04, duration: dur, ease, overwrite: 'auto' });
      if (leftBg) gsap.to(leftBg, { x: 0, scale: 1, opacity: 0.8, force3D: true, duration: dur, ease, overwrite: 'auto' });
      if (dashBg) gsap.to(dashBg, { x: 0, scale: 1, opacity: 0.72, force3D: true, duration: dur, ease, overwrite: 'auto' });
      if (darkBg) gsap.to(darkBg, { x: 0, y: 0, scale: 1, rotateY: 18, opacity: 1, force3D: true, duration: dur, ease, overwrite: 'auto' });
    } else if (activeId === 'money-lender') {
      gsap.to(mlMain, { x: isMob ? 6 : 8, y: -2, scale: 1.025, rotateY: 11, rotateZ: 0, opacity: 1, force3D: true, duration: dur, ease, overwrite: 'auto' });
      gsap.to(mmMain, { x: isMob ? 4 : 8, y: 4, scale: 0.97, rotateY: -18, rotateZ: 0.5, opacity: 1, force3D: true, duration: dur, ease, overwrite: 'auto' });
      gsap.to(qcMain, { x: isMob ? 4 : 8, y: 6, scale: 0.96, rotateY: -20, rotateZ: 0, opacity: 1, force3D: true, duration: dur, ease, overwrite: 'auto' });
      if (mlVeil) gsap.to(mlVeil, { opacity: 0, duration: dur, ease, overwrite: 'auto' });
      if (mmVeil) gsap.to(mmVeil, { opacity: 0.42, duration: dur, ease, overwrite: 'auto' });
      if (qcVeil) gsap.to(qcVeil, { opacity: 0.48, duration: dur, ease, overwrite: 'auto' });
      if (darkVeil) gsap.to(darkVeil, { opacity: 0, duration: dur, ease, overwrite: 'auto' });
      if (leftBg) gsap.to(leftBg, { x: -6, scale: 1.03, opacity: 0.92, force3D: true, duration: dur, ease, overwrite: 'auto' });
      if (dashBg) gsap.to(dashBg, { scale: 0.97, opacity: 0.36, force3D: true, duration: dur, ease, overwrite: 'auto' });
      if (darkBg) gsap.to(darkBg, { x: isMob ? 6 : 14, y: -4, scale: 1.04, rotateY: 12, opacity: 1, force3D: true, duration: dur, ease, overwrite: 'auto' });
    } else if (activeId === 'meetmind-ai') {
      gsap.to(mlMain, { x: isMob ? -4 : -8, y: 4, scale: 0.97, rotateY: 18, rotateZ: -0.5, opacity: 1, force3D: true, duration: dur, ease, overwrite: 'auto' });
      gsap.to(mmMain, { x: isMob ? -4 : -6, y: -2, scale: 1.025, rotateY: -11, rotateZ: 0, opacity: 1, force3D: true, duration: dur, ease, overwrite: 'auto' });
      gsap.to(qcMain, { x: isMob ? 4 : 8, y: 6, scale: 0.96, rotateY: -20, rotateZ: 0, opacity: 1, force3D: true, duration: dur, ease, overwrite: 'auto' });
      if (mlVeil) gsap.to(mlVeil, { opacity: 0.42, duration: dur, ease, overwrite: 'auto' });
      if (mmVeil) gsap.to(mmVeil, { opacity: 0, duration: dur, ease, overwrite: 'auto' });
      if (qcVeil) gsap.to(qcVeil, { opacity: 0.48, duration: dur, ease, overwrite: 'auto' });
      if (darkVeil) gsap.to(darkVeil, { opacity: 0.46, duration: dur, ease, overwrite: 'auto' });
      if (leftBg) gsap.to(leftBg, { scale: 0.97, opacity: 0.38, force3D: true, duration: dur, ease, overwrite: 'auto' });
      if (dashBg) gsap.to(dashBg, { x: -6, scale: 1.02, opacity: 0.86, force3D: true, duration: dur, ease, overwrite: 'auto' });
      if (darkBg) gsap.to(darkBg, { x: isMob ? -4 : -8, y: 6, scale: 0.96, rotateY: 20, opacity: 1, force3D: true, duration: dur, ease, overwrite: 'auto' });
    } else if (activeId === 'quick-chat') {
      gsap.to(mlMain, { x: isMob ? -4 : -10, y: 6, scale: 0.96, rotateY: 19, rotateZ: -0.5, opacity: 1, force3D: true, duration: dur, ease, overwrite: 'auto' });
      gsap.to(mmMain, { x: isMob ? -4 : -8, y: -6, scale: 0.96, rotateY: -18, rotateZ: 0.5, opacity: 1, force3D: true, duration: dur, ease, overwrite: 'auto' });
      gsap.to(qcMain, {
        x: isMob ? -14 : -24,
        y: isMob ? -6 : -12,
        scale: isMob ? 1.1 : 1.06,
        rotateY: -10,
        rotateZ: 0,
        opacity: 1,
        force3D: true,
        duration: dur,
        ease,
        overwrite: 'auto',
      });
      if (mlVeil) gsap.to(mlVeil, { opacity: 0.48, duration: dur, ease, overwrite: 'auto' });
      if (mmVeil) gsap.to(mmVeil, { opacity: 0.48, duration: dur, ease, overwrite: 'auto' });
      if (qcVeil) gsap.to(qcVeil, { opacity: 0, duration: dur, ease, overwrite: 'auto' });
      if (darkVeil) gsap.to(darkVeil, { opacity: 0.48, duration: dur, ease, overwrite: 'auto' });
      if (leftBg) gsap.to(leftBg, { scale: 0.96, opacity: 0.38, force3D: true, duration: dur, ease, overwrite: 'auto' });
      if (dashBg) gsap.to(dashBg, { scale: 0.96, opacity: 0.38, force3D: true, duration: dur, ease, overwrite: 'auto' });
      if (darkBg) gsap.to(darkBg, { x: isMob ? -4 : -8, y: 6, scale: 0.96, rotateY: 20, opacity: 1, force3D: true, duration: dur, ease, overwrite: 'auto' });
    }
  }, [activeId]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        onChromeVisibilityChange?.(false);
        introDoneRef.current = false;

        const tl = gsap.timeline({
          paused: !readyRef.current,
          onComplete: () => {
            // Settles cleanly into a completely stationary resting composition
            introDoneRef.current = true;
            onChromeVisibilityChange?.(true);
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
          // Scene 3 — Project world (1.1s – 2.75s): GPU-composited velvety settling curves (no raster clipPath pop)
          .fromTo(
            '[data-scene-proj="left"]',
            { x: -34, y: 14, scale: 0.965, opacity: 0 },
            { x: 0, y: 0, scale: 1, opacity: 1, force3D: true, duration: 1.25, ease: 'expo.out' },
            1.1
          )
          .fromTo(
            '[data-scene-proj="right"]',
            { x: 34, y: 14, scale: 0.965, opacity: 0 },
            { x: 0, y: 0, scale: 1, opacity: 1, force3D: true, duration: 1.25, ease: 'expo.out' },
            1.22
          )
          .fromTo(
            '[data-scene-proj="back"]',
            { y: 12, scale: 0.955, opacity: 0 },
            { y: 0, scale: 1, opacity: 1, force3D: true, duration: 1.15, stagger: 0.12, ease: 'expo.out' },
            1.28
          )
          .fromTo(
            '[data-scene-proj="qc-left"]',
            { x: -28, y: 18, scale: 0.965, opacity: 0 },
            { x: 0, y: 0, scale: 1, opacity: 1, force3D: true, duration: 1.18, ease: 'expo.out' },
            1.42
          )
          .fromTo(
            '[data-scene-proj="qc"]',
            { x: 28, y: 18, scale: 0.965, opacity: 0 },
            { x: 0, y: 0, scale: 1, opacity: 1, force3D: true, duration: 1.18, ease: 'expo.out' },
            1.42
          )
          // Scene 4 — Identity reveal (2.05s – 3.0s): bottom mist + RAJDEEP SINGH. climax
          .fromTo(
            '[data-scene-plinth]',
            { opacity: 0 },
            { opacity: 1, duration: 0.72, ease: 'power2.out' },
            2.05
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
          // Scene 5 — Final calm state (3.1s – 3.5s): reveal minimal navbar + minimal footer switcher
          .call(() => onChromeVisibilityChange?.(true), null, 3.1)
          .fromTo(
            '[data-scene-hud]',
            { y: 8, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.38, ease: 'power2.out' },
            3.1
          );
      });

      mm.add('(prefers-reduced-motion: reduce)', () => {
        if (!readyRef.current) return;
        introDoneRef.current = true;
        onChromeVisibilityChange?.(true);
        gsap.set(
          '[data-scene-glow], [data-scene-reticle], [data-scene-portrait-rise], [data-scene-portrait-scale], [data-scene-aura], [data-scene-proj], [data-scene-plinth], [data-scene-name-word], [data-scene-dot], [data-scene-hud]',
          { clearProps: 'all' }
        );
      });

      return () => {
        mm.revert();
      };
    },
    { scope: stageRef }
  );

  // Start Hero entrance exactly once when coordinated intro begins transitioning
  useEffect(() => {
    if (!ready) return;

    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) {
      introDoneRef.current = true;
      onChromeVisibilityChange?.(true);
      gsap.set(
        '[data-scene-glow], [data-scene-reticle], [data-scene-portrait-rise], [data-scene-portrait-scale], [data-scene-aura], [data-scene-proj], [data-scene-plinth], [data-scene-name-word], [data-scene-dot], [data-scene-hud]',
        { clearProps: 'all' }
      );
      return;
    }

    const tl = timelineRef.current;
    if (tl && !introDoneRef.current && tl.paused() && tl.progress() === 0) {
      tl.play();
    }
  }, [ready, onChromeVisibilityChange]);

  const handleFooterKeyDown = (event) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      handleStepProject(1);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      handleStepProject(-1);
    } else if (event.key === 'Escape' && activeIndex !== null) {
      onSelectProject?.(null);
    }
  };

  return (
    <section
      ref={stageRef}
      className="cinema-stage"
      data-focused-project={activeId}
      aria-label="Rajdeep Singh — Portfolio Opening"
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
          <circle
            cx="400"
            cy="278"
            r="224"
            stroke="rgba(25,22,20,0.22)"
            strokeWidth="1"
          />
          <path
            d="M400 41 L402.8 51.2 L413 54 L402.8 56.8 L400 67 L397.2 56.8 L387 54 L397.2 51.2 Z"
            fill="#191614"
            fillOpacity="0.72"
          />
        </svg>
      </div>

      {/* Layer 1: Stationary Multi-Depth Perspective Project World Behind Portrait */}
      <div className="cinema-world" aria-hidden="true">
        <div className="cinema-plane cinema-plane--back-left" data-scene-proj="back">
          <div ref={setPlaneRef('backLeftPortal')} className="cinema-panel cinema-panel--dark">
            <img
              src={HERO_CONTENT.planes.backLeftPortal.src}
              alt=""
              loading="eager"
              decoding="sync"
            />
          </div>
        </div>

        <div className="cinema-plane cinema-plane--back-dash" data-scene-proj="back">
          <div ref={setPlaneRef('backRightDashboard')} className="cinema-panel cinema-panel--soft">
            <img
              src={HERO_CONTENT.planes.backRightDashboard.src}
              alt=""
              loading="eager"
              decoding="sync"
            />
          </div>
        </div>

        <div className="cinema-plane cinema-plane--back-dark" data-scene-proj="qc-left">
          <div
            ref={setPlaneRef('backBottomDark')}
            className="cinema-panel cinema-panel--dark cinema-panel--interactive"
            onClick={() => handleSelectProject(0)}
          >
            <img
              src={HERO_CONTENT.planes.backBottomDark.src}
              alt=""
              loading="eager"
              decoding="sync"
            />
            <div className="cinema-panel__veil cinema-panel__veil--dark" aria-hidden="true" />
          </div>
        </div>

        <div className="cinema-plane cinema-plane--ml" data-scene-proj="left">
          <div
            ref={setPlaneRef('leftPrimary')}
            className="cinema-panel cinema-panel--window cinema-panel--light cinema-panel--interactive"
            onClick={() => handleSelectProject(0)}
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
              <img src={HERO_CONTENT.planes.leftPrimary.src} alt="" loading="eager" decoding="sync" />
            </div>
            <div className="cinema-panel__veil" aria-hidden="true" />
          </div>
        </div>

        <div className="cinema-plane cinema-plane--mm" data-scene-proj="right">
          <div
            ref={setPlaneRef('rightPrimary')}
            className="cinema-panel cinema-panel--window cinema-panel--light cinema-panel--interactive"
            onClick={() => handleSelectProject(1)}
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
                decoding="sync"
              />
            </div>
            <div className="cinema-panel__veil" aria-hidden="true" />
          </div>
        </div>

        <div className="cinema-plane cinema-plane--qc" data-scene-proj="qc">
          <div
            ref={setPlaneRef('rightForeground')}
            className="cinema-panel cinema-panel--window cinema-panel--qc-dark cinema-panel--interactive"
            onClick={() => handleSelectProject(2)}
          >
            <img
              src={HERO_CONTENT.planes.rightForeground.src}
              alt=""
              loading="eager"
              decoding="sync"
            />
            <div className="cinema-panel__veil cinema-panel__veil--dark" aria-hidden="true" />
          </div>
        </div>
      </div>

      {/* Layer 2: Dominant Centered Portrait Cutout (Stationary) */}
      <div className="cinema-portrait-stage">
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

      {/* Layer 3: Warm Atmospheric Bottom Espresso Mist Plinth */}
      <div className="cinema-mist-clouds" data-scene-plinth aria-hidden="true" />
      <div className="cinema-plinth" data-scene-plinth aria-hidden="true" />

      {/* Layer 4: Original RAJDEEP SINGH. Signature + Minimal Project Preview Footer */}
      <div className="cinema-foreground">
        <div className="cinema-signature">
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

        <footer
          className="cinema-footer-minimal"
          data-scene-hud
          aria-label="Project preview controls"
          onKeyDown={handleFooterKeyDown}
        >
          <div className="cinema-footer-nav">
            <button
              type="button"
              className="cinema-footer-arrow"
              aria-label="Previous project preview"
              onClick={() => handleStepProject(-1)}
            >
              <StepArrowIcon direction="left" />
            </button>

            <div className="cinema-footer-dots" role="group" aria-label="Switch project preview">
              {HERO_CONTENT.projects.map((project, idx) => (
                <button
                  key={project.id}
                  type="button"
                  className={`cinema-footer-dot ${activeIndex === idx ? 'is-active' : ''}`}
                  aria-pressed={activeIndex === idx}
                  aria-label={`Focus ${project.label} preview`}
                  onClick={() => handleSelectProject(idx)}
                />
              ))}
            </div>

            <button
              type="button"
              className="cinema-footer-arrow"
              aria-label="Next project preview"
              onClick={() => handleStepProject(1)}
            >
              <StepArrowIcon direction="right" />
            </button>
          </div>

          <div className="cinema-footer-selected" aria-live="polite">
            {activeProject &&
              (activeProject.href ? (
                <a
                  className="cinema-footer-link"
                  href={activeProject.href}
                  target="_blank"
                  rel="noreferrer"
                >
                  <span>{activeProject.label}</span>
                  <ArrowUpRightIcon />
                </a>
              ) : (
                <button
                  type="button"
                  className="cinema-footer-link"
                  onClick={onOpenWorkDetails}
                >
                  <span>{activeProject.label}</span>
                  <ArrowUpRightIcon />
                </button>
              ))}
          </div>
        </footer>
      </div>
    </section>
  );
}
