import { SERVICES_FEATURES, SITE_LINKS } from '../data/unimeetData';

export default function ServicePrototypePage({ serviceKey, onBack }) {
  const service =
    SERVICES_FEATURES.find((item) => item.key === serviceKey) ||
    SERVICES_FEATURES[0];

  const handleBackClick = (e) => {
    e.preventDefault();
    onBack();
  };

  return (
    <div className="prototype-page">
      <header>
        <div className="container nav-inner">
          <a href="?" className="brand" onClick={handleBackClick}>
            <img
              src={SITE_LINKS.logo}
              alt="UniMeet"
              className="brand-logo"
            />
            <span>UniMeet</span>
          </a>
          <span className="prototype-badge">PROTOTYPE · {service.name}</span>
          <div className="nav-actions">
            <a href="?" className="btn-nav" onClick={handleBackClick}>
              메인으로
            </a>
          </div>
        </div>
      </header>

      <main className="prototype-main">
        <div className="container prototype-container">
          <div className="prototype-hero">
            <div className="service-badge">{service.badge}</div>
            <h1 className="prototype-title">{service.name}</h1>
            <p className="prototype-desc">{service.prototypeSummary}</p>
          </div>

          {service.image ? (
            <div className="prototype-media-card">
              <img
                src={service.image}
                alt={service.imageAlt}
                className="prototype-cover-img"
                style={{ objectPosition: service.imagePosition || 'center' }}
              />
            </div>
          ) : (
            <div className="prototype-other-card">
              <div className="other-services-grid">
                {service.otherItems.map((item) => (
                  <div key={item.title} className="other-service-item">
                    <div className="other-service-title">{item.title}</div>
                    <div className="other-service-desc">{item.desc}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="prototype-steps-card">
            <h2 className="prototype-steps-title">이용 흐름 (프로토타입)</h2>
            <ol className="prototype-steps-list">
              {service.prototypeSteps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>

            <div className="prototype-actions">
              <a
                href={SITE_LINKS.playStore}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-store btn-black"
              >
                Google Play에서 보기
              </a>
              <a
                href={SITE_LINKS.appStore}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-store btn-white"
              >
                App Store에서 보기
              </a>
              <a
                href="?"
                className="btn-store btn-white"
                onClick={handleBackClick}
              >
                ← 메인 페이지로 돌아가기
              </a>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
