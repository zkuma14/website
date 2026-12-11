import { useState } from 'react';
import { SITE_LINKS } from '../data/unimeetData';

export default function Header() {
  const [logoError, setLogoError] = useState(false);

  return (
    <header>
      <div className="container nav-inner">
        <a href="#top" className="brand">
          {!logoError ? (
            <img
              src={SITE_LINKS.logo}
              alt="UniMeet"
              className="brand-logo"
              onError={() => setLogoError(true)}
            />
          ) : (
            <span className="brand-fallback">U</span>
          )}
          <span>UniMeet</span>
        </a>

        <nav className="nav-links" aria-label="주요 메뉴">
          <a href="#about">About us</a>
          <a href="#services">서비스 기능</a>
          <a href="#events">망한 시간표 대회</a>
          <a href="#history">히스토리</a>
        </nav>

        <div className="nav-actions">
          <a href="#download" className="btn-nav">
            앱 다운로드
          </a>
        </div>
      </div>
    </header>
  );
}
