import { HERO_SCREEN_IMAGE, SITE_LINKS } from '../data/unimeetData';

export default function HeroSection() {
  return (
    <section className="hero" id="top">
      <div className="container hero-grid">
        <div>
          <div className="eyebrow-pill">
            <span className="pulse-dot" />
            <span>대학생 인증 기반 캠퍼스 소셜 · 매칭 플랫폼</span>
          </div>

          <h1>
            연결로써 캠퍼스의
            <br />
            불편함을 해결하고,
            <br />
            대학 생활을 즐겁게.
          </h1>
          <div className="hero-en">
            Make campus life more connected, safe, and joyful.
          </div>

          <p className="hero-sub">
            대학생 기반 인증,
            <br />
            이성친구가 아니더라도 가벼운 동네친구부터 시작할 수 있습니다.
          </p>

          <div className="store-row" id="download">
            <a
              href={SITE_LINKS.playStore}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-store btn-black"
            >
              <span>Google Play 다운로드</span>
            </a>
            <a
              href={SITE_LINKS.appStore}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-store btn-white"
            >
              <span>App Store 다운로드</span>
            </a>
          </div>

          <div className="social-strip">
            <a
              href={SITE_LINKS.instagram}
              target="_blank"
              rel="noopener noreferrer"
            >
              ↗ Instagram (@unimeet_official)
            </a>
            <span>·</span>
            <a href="#events">🔥 망한 시간표 대회 참여하기</a>
          </div>
        </div>

        <div>
          <div className="phone-shell phone-shell--screen">
            <img
              src={HERO_SCREEN_IMAGE}
              alt="UniMeet Connect 실제 서비스 화면"
              className="phone-screen-img"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
