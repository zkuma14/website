import { useState } from 'react';
import { SITE_LINKS } from '../data/unimeetData';

const NAV_ITEMS = [
  { href: '#about', label: '유니밋 소개' },
  { href: '#services', label: '서비스' },
  { href: '#events', label: '망한 시간표 대회' },
  { href: '#history', label: '지나온 역' },
];

export default function Header() {
  const [logoError, setLogoError] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="container nav-inner">
        <a href="#top" className="brand">
          {!logoError ? (
            <img
              src={SITE_LINKS.logo}
              alt=""
              className="brand-logo"
              onError={() => setLogoError(true)}
            />
          ) : (
            <span className="brand-fallback">U</span>
          )}
          <span>UniMeet</span>
        </a>

        <nav
          id="site-nav"
          className={`nav-links ${menuOpen ? 'is-open' : ''}`}
          aria-label="주요 메뉴"
        >
          {NAV_ITEMS.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <a href="#download" className="btn btn-ink btn-small">
            앱 받기
          </a>
          <button
            type="button"
            className="menu-toggle"
            aria-expanded={menuOpen}
            aria-controls="site-nav"
            aria-label={menuOpen ? '메뉴 닫기' : '메뉴 열기'}
            onClick={() => setMenuOpen((v) => !v)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  );
}
