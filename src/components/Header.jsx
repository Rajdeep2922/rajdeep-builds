import { useEffect, useRef, useState } from 'react';
import { HERO_CONTENT } from '../data/heroContent';
import { ArrowUpRightIcon, MenuToggleIcon, MonogramMark } from './Icons';
import './Header.css';

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleRef = useRef(null);
  const firstLinkRef = useRef(null);

  useEffect(() => {
    if (!menuOpen) return undefined;

    firstLinkRef.current?.focus();

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <header className="cinema-header" data-cinema-chrome>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>

      <div className="cinema-header__inner">
        <div className="cinema-header__brand">
          <MonogramMark className="cinema-header__mark" />
          <div className="cinema-header__status">
            <span className="cinema-header__dot" aria-hidden="true" />
            <span>{HERO_CONTENT.availability}</span>
          </div>
        </div>

        <nav className="cinema-header__nav" aria-label="Primary links">
          <a
            className="cinema-header__link"
            href={HERO_CONTENT.moneyLenderUrl}
            target="_blank"
            rel="noreferrer"
          >
            <span>Money Lender</span>
            <ArrowUpRightIcon />
          </a>

          <a
            className="cinema-header__link"
            href={HERO_CONTENT.linkedinUrl}
            target="_blank"
            rel="noreferrer"
          >
            <span>LinkedIn</span>
            <ArrowUpRightIcon />
          </a>

          <a className="cinema-header__link" href={`mailto:${HERO_CONTENT.email}`}>
            <span>Email</span>
          </a>
        </nav>

        <button
          ref={toggleRef}
          type="button"
          className="cinema-header__toggle"
          aria-expanded={menuOpen}
          aria-controls="cinema-mobile-drawer"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <MenuToggleIcon open={menuOpen} />
        </button>
      </div>

      {menuOpen && (
        <nav
          id="cinema-mobile-drawer"
          className="cinema-drawer"
          aria-label="Mobile menu"
        >
          <div className="cinema-drawer__inner">
            <div className="cinema-drawer__meta">
              <span className="cinema-header__dot" aria-hidden="true" />
              <span>{HERO_CONTENT.availability}</span>
            </div>

            <a
              ref={firstLinkRef}
              className="cinema-drawer__link"
              href={HERO_CONTENT.moneyLenderUrl}
              target="_blank"
              rel="noreferrer"
              onClick={() => setMenuOpen(false)}
            >
              <span>Money Lender App</span>
              <ArrowUpRightIcon />
            </a>

            <a
              className="cinema-drawer__link"
              href={HERO_CONTENT.quickChatUrl}
              target="_blank"
              rel="noreferrer"
              onClick={() => setMenuOpen(false)}
            >
              <span>Quick Chat</span>
              <ArrowUpRightIcon />
            </a>

            <a
              className="cinema-drawer__link"
              href={HERO_CONTENT.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              onClick={() => setMenuOpen(false)}
            >
              <span>LinkedIn</span>
              <ArrowUpRightIcon />
            </a>

            <a
              className="cinema-drawer__cta"
              href={`mailto:${HERO_CONTENT.email}`}
              onClick={() => setMenuOpen(false)}
            >
              Email {HERO_CONTENT.email}
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
