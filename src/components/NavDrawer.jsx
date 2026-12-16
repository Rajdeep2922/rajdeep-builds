import { useEffect, useRef, useState } from 'react';
import { HERO_CONTENT } from '../data/heroContent';
import { ArrowUpRightIcon, MenuToggleIcon } from './Icons';
import './NavDrawer.css';

export function NavDrawer({
  panel,
  activeProjectIndex,
  onSelectPanel,
  onSelectHeroProject,
  onClose,
}) {
  const closeBtnRef = useRef(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!panel) return undefined;

    closeBtnRef.current?.focus();

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [panel, onClose]);

  useEffect(() => {
    if (!copied) return undefined;
    const t = window.setTimeout(() => setCopied(false), 1800);
    return () => window.clearTimeout(t);
  }, [copied]);

  if (!panel) return null;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(HERO_CONTENT.email);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="navsheet-backdrop"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <aside
        className="navsheet-panel"
        role="dialog"
        aria-modal="true"
        aria-label={
          panel === 'about'
            ? 'About Rajdeep Singh'
            : panel === 'work'
            ? 'Selected Projects'
            : 'Contact Rajdeep Singh'
        }
      >
        <div className="navsheet-header">
          <div className="navsheet-tabs" role="tablist" aria-label="Navigation panels">
            {[
              { id: 'about', label: 'ABOUT' },
              { id: 'work', label: 'WORK' },
              { id: 'contact', label: 'CONTACT' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={panel === tab.id}
                className={`navsheet-tab ${panel === tab.id ? 'is-active' : ''}`}
                onClick={() => onSelectPanel(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            className="navsheet-close"
            onClick={onClose}
            aria-label="Close panel"
          >
            <MenuToggleIcon open />
          </button>
        </div>

        <div className="navsheet-body">
          {panel === 'about' && (
            <div className="navsheet-section">
              <p className="navsheet-eyebrow">ABOUT · WEST BENGAL, IN</p>
              <h2 className="navsheet-title">{HERO_CONTENT.aboutHeadline}</h2>
              <p className="navsheet-copy">{HERO_CONTENT.aboutSummary}</p>
              <div className="navsheet-facts">
                <div className="navsheet-fact">
                  <span className="navsheet-fact__k">STATUS</span>
                  <span className="navsheet-fact__v">{HERO_CONTENT.availability}</span>
                </div>
                <div className="navsheet-fact">
                  <span className="navsheet-fact__k">EDUCATION</span>
                  <span className="navsheet-fact__v">BCA &apos;28 · ABS Academy</span>
                </div>
                <div className="navsheet-fact">
                  <span className="navsheet-fact__k">STACK</span>
                  <span className="navsheet-fact__v">MERN Web Platforms · Rust / Tauri Local AI</span>
                </div>
              </div>
              <div className="navsheet-actions">
                <button
                  type="button"
                  className="navsheet-primary-btn"
                  onClick={() => onSelectPanel('contact')}
                >
                  <span>Let&apos;s Talk</span>
                  <ArrowUpRightIcon />
                </button>
              </div>
            </div>
          )}

          {panel === 'work' && (
            <div className="navsheet-section">
              <p className="navsheet-eyebrow">PROJECTS</p>
              <div className="navsheet-work-list">
                {HERO_CONTENT.projects.map((project, idx) => {
                  const isFocused = activeProjectIndex === idx;
                  return (
                    <article
                      key={project.id}
                      className={`navsheet-work-item ${isFocused ? 'is-focused' : ''}`}
                    >
                      <div className="navsheet-work-item__top">
                        <span className="navsheet-work-item__code">{project.code}</span>
                        <span className="navsheet-work-item__period">{project.period}</span>
                      </div>
                      <div className="navsheet-work-item__head">
                        <h3 className="navsheet-work-item__title">{project.label}</h3>
                        {project.href ? (
                          <a
                            className="navsheet-work-item__ext"
                            href={project.href}
                            target="_blank"
                            rel="noreferrer"
                          >
                            <span>LIVE</span>
                            <ArrowUpRightIcon />
                          </a>
                        ) : (
                          <span className="navsheet-work-item__tag">LOCAL DESKTOP</span>
                        )}
                      </div>
                      <p className="navsheet-work-item__copy">{project.summary}</p>
                      <button
                        type="button"
                        className="navsheet-work-item__preview"
                        onClick={() => {
                          onSelectHeroProject?.(idx);
                          onClose();
                        }}
                      >
                        Focus preview in hero
                      </button>
                    </article>
                  );
                })}
              </div>
            </div>
          )}

          {panel === 'contact' && (
            <div className="navsheet-section">
              <p className="navsheet-eyebrow">CONTACT · {HERO_CONTENT.availability.toUpperCase()}</p>
              <h2 className="navsheet-title">Let&apos;s work together.</h2>
              <p className="navsheet-copy">
                Available for remote web and full-stack engineering internships. Reach out directly
                via email or connect on LinkedIn and GitHub.
              </p>

              <div className="navsheet-contact-rows">
                <div className="navsheet-contact-row">
                  <div>
                    <span className="navsheet-fact__k">EMAIL</span>
                    <a className="navsheet-contact-val" href={`mailto:${HERO_CONTENT.email}`}>
                      {HERO_CONTENT.email}
                    </a>
                  </div>
                  <button type="button" className="navsheet-copy-btn" onClick={handleCopyEmail}>
                    {copied ? 'COPIED' : 'COPY'}
                  </button>
                </div>

                <a
                  className="navsheet-contact-link"
                  href={HERO_CONTENT.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  <div>
                    <span className="navsheet-fact__k">LINKEDIN</span>
                    <span className="navsheet-contact-val">Rajdeep Singh</span>
                  </div>
                  <ArrowUpRightIcon />
                </a>

                <a
                  className="navsheet-contact-link"
                  href={HERO_CONTENT.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  <div>
                    <span className="navsheet-fact__k">GITHUB</span>
                    <span className="navsheet-contact-val">@Rajdeep2922</span>
                  </div>
                  <ArrowUpRightIcon />
                </a>
              </div>
            </div>
          )}
        </div>
      </aside>
    </div>
  );
}
