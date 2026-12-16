import { useEffect, useRef, useState } from 'react';
import { HERO_CONTENT } from '../data/heroContent';
import { ArrowUpRightIcon, MenuToggleIcon, MonogramMark } from './Icons';
import './Header.css';

const NAV_ITEMS = [
  { id: 'about', label: 'ABOUT', href: '#about' },
  { id: 'work', label: 'WORK', href: '#work' },
  { id: 'contact', label: 'CONTACT', href: '#contact' },
];

export function Header({ onNavigateSection, onOpenTalk }) {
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

  const handleLinkClick = (event, sectionId) => {
    setMenuOpen(false);
    const target = document.getElementById(sectionId);
    if (target) {
      event.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    if (onNavigateSection) {
      event.preventDefault();
      onNavigateSection(sectionId);
    }
  };

  const handleTalkClick = (event) => {
    setMenuOpen(false);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      event.preventDefault();
      contactEl.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    if (onOpenTalk) {
      event.preventDefault();
      onOpenTalk();
    }
  };

  return (
    <header className="cinema-header" data-cinema-chrome>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>

      <div className="cinema-header__inner">
        <a
          className="cinema-header__brand"
          href="#main-content"
          aria-label="Rajdeep Singh — Back to top"
        >
          <MonogramMark className="cinema-header__mark" />
        </a>

        <div className="cinema-header__actions">
          <nav className="cinema-header__nav" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                className="cinema-header__link"
                href={item.href}
                onClick={(e) => handleLinkClick(e, item.id)}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <a
            className="cinema-header__cta"
            href={`mailto:${HERO_CONTENT.email}`}
            onClick={handleTalkClick}
          >
            <span>LET&apos;S TALK</span>
            <ArrowUpRightIcon className="cinema-header__cta-icon" />
          </a>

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
      </div>

      {menuOpen && (
        <nav
          id="cinema-mobile-drawer"
          className="cinema-drawer"
          aria-label="Mobile menu"
        >
          <div className="cinema-drawer__inner">
            {NAV_ITEMS.map((item, idx) => (
              <a
                key={item.id}
                ref={idx === 0 ? firstLinkRef : undefined}
                className="cinema-drawer__link"
                href={item.href}
                onClick={(e) => handleLinkClick(e, item.id)}
              >
                <span>{item.label}</span>
                <ArrowUpRightIcon />
              </a>
            ))}

            <a
              className="cinema-drawer__cta"
              href={`mailto:${HERO_CONTENT.email}`}
              onClick={handleTalkClick}
            >
              <span>LET&apos;S TALK</span>
              <ArrowUpRightIcon />
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
