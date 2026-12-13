import { HERO_SCREEN_IMAGE, SERVICES_FEATURES, SITE_LINKS } from '../data/unimeetData';

export default function HeroSection() {
  return (
    <section className="hero" id="top">
      <svg
        className="hero-ribbon"
        viewBox="0 0 1440 720"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="ribbon-grad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#FF3D8B" />
            <stop offset="0.45" stopColor="#FF9F2E" />
            <stop offset="0.7" stopColor="#FF3D8B" />
            <stop offset="1" stopColor="#3D7BFF" />
          </linearGradient>
        </defs>
        <path
          pathLength="1"
          d="M -60 640 C 260 700, 560 640, 820 520 C 1060 410, 1240 250, 1180 130 C 1120 20, 930 60, 940 200 C 950 360, 1200 470, 1500 420"
        />
      </svg>

      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="verified-badge">
            <svg viewBox="0 0 16 16" aria-hidden="true">
              <path d="M8 1.5 9.8 3l2.3-.2.6 2.2 2 1.2-.9 2.1.9 2.1-2 1.2-.6 2.2-2.3-.2L8 14.5 6.2 13l-2.3.2-.6-2.2-2-1.2.9-2.1-.9-2.1 2-1.2.6-2.2 2.3.2Z" />
              <path d="m5.4 8.1 1.8 1.8 3.5-3.6" className="check" />
            </svg>
            학교 웹메일로 인증한 대학생만
          </p>

          <h1>
            인증된 대학생끼리,
            <br />
            부담 없이 연결돼요.
          </h1>

          <p className="hero-sub">
            연애가 아니어도 괜찮아요. 동네 친구, 밥 친구, 취향 맞는 친구부터 가볍게
            시작하세요. 서로 수락해야만 대화가 열려요.
          </p>

          <div className="store-row" id="download">
            <a
              href={SITE_LINKS.playStore}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ink"
            >
              Google Play에서 받기
            </a>
            <a
              href={SITE_LINKS.appStore}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline"
            >
              App Store에서 받기
            </a>
          </div>
        </div>

        <div className="hero-phone">
          <img
            src={HERO_SCREEN_IMAGE}
            alt="유니밋 앱 Connect 화면: 지하철 시그널, 시그널, 유니밋 주점, 밥 친구 매칭 메뉴"
          />
        </div>
      </div>

      <div className="container">
        <nav className="service-strip" aria-label="유니밋 서비스 바로가기">
          {SERVICES_FEATURES.map((feature) => (
            <a key={feature.key} href={`#service-${feature.key}`} className="strip-item">
              <span className={`chip chip--${feature.chip.tone}`}>{feature.chip.en}</span>
              <span className="strip-name">{feature.name}</span>
            </a>
          ))}
        </nav>
      </div>
    </section>
  );
}
