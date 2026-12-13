import { HERO_SCREEN_IMAGE, SERVICES_FEATURES, SITE_LINKS } from '../data/unimeetData';

export default function HeroSection() {
  return (
    <section className="hero" id="top">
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
            집에서 20분,
            <br />
            같은 노선 위
            <br />
            대학생 친구.
          </h1>

          <p className="hero-sub">
            연애가 아니어도 괜찮아요. 통학 친구, 밥 친구, 카공 메이트처럼 가볍게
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
        <nav className="route" aria-label="유니밋 서비스 노선">
          <ol className="route-stops">
            {SERVICES_FEATURES.map((feature, i) => (
              <li key={feature.key} style={{ '--i': i }}>
                <a href={`#service-${feature.key}`} className="route-stop">
                  <span className="route-dot" aria-hidden="true" />
                  <span className={`chip chip--${feature.chip.tone}`}>{feature.chip.en}</span>
                  <span className="route-name">{feature.routeLabel}</span>
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </div>
    </section>
  );
}
