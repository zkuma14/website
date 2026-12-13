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
      <header className="site-header">
        <div className="container nav-inner">
          <a href="?" className="brand" onClick={handleBackClick}>
            <img
              src={SITE_LINKS.logo}
              alt=""
              className="brand-logo"
            />
            <span>UniMeet</span>
          </a>
          <span className="prototype-badge">{service.name} 미리보기</span>
          <div className="nav-actions">
            <a href="?" className="btn btn-ink btn-small" onClick={handleBackClick}>
              메인으로
            </a>
          </div>
        </div>
      </header>

      <main className="prototype-main">
        <div className="container prototype-container">
          <div className="prototype-hero">
            <span className={`chip chip--${service.chip.tone}`}>{service.chip.en}</span>
            <h1 className="prototype-title">{service.name}</h1>
            <p className="prototype-desc">{service.prototypeSummary}</p>
          </div>

          {service.image ? (
            <div className={`prototype-media-card tone--${service.chip.tone}`}>
              <img
                src={service.image}
                alt={service.imageAlt}
                className="prototype-cover-img"
                style={{ objectPosition: service.imagePosition || 'center' }}
              />
            </div>
          ) : (
            <ul className="other-grid prototype-other">
              {service.otherItems.map((item, i) => (
                <li key={item.title} className={`other-item tone--${['meal', 'signal', 'subway', 'meeting'][i % 4]}`}>
                  <strong>{item.title}</strong>
                  <span>{item.desc}</span>
                </li>
              ))}
            </ul>
          )}

          <div className="prototype-steps-card">
            <h2 className="prototype-steps-title">이렇게 이용해요</h2>
            <ol className="timeline timeline--steps">
              {service.prototypeSteps.map((step) => (
                <li key={step} className="timeline-item"><span className="timeline-title">{step}</span></li>
              ))}
            </ol>

            <div className="prototype-actions">
              <a
                href={SITE_LINKS.playStore}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ink"
              >
                Google Play에서 보기
              </a>
              <a
                href={SITE_LINKS.appStore}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline"
              >
                App Store에서 보기
              </a>
              <a
                href="?"
                className="btn btn-ghost"
                onClick={handleBackClick}
              >
                메인 페이지로 돌아가기
              </a>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
