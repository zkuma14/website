import { Fragment } from 'react';
import { SERVICES_FEATURES } from '../data/unimeetData';

export default function ServicesSection({ onSelectService }) {
  return (
    <section className="services-section" id="services">
      <div className="container">
        <div className="section-head">
          <div className="section-label">SERVICES &amp; FEATURES</div>
          <h2>유니밋의 핵심 연결 서비스</h2>
          <p>각 기능의 &apos;더 알아보기&apos;를 클릭하면 상세 페이지로 이동합니다.</p>
        </div>

        {SERVICES_FEATURES.map((feature) => {
          const infoBlock = (
            <div className="service-info">
              <div className="service-badge">{feature.badge}</div>
              <h3>
                {feature.titleLines.map((line, idx) => (
                  <Fragment key={line}>
                    {line}
                    {idx < feature.titleLines.length - 1 && <br />}
                  </Fragment>
                ))}
              </h3>
              <p>{feature.description}</p>
              <div className="service-mini-stats">
                {feature.stats.map((stat) => (
                  <div key={stat.label}>
                    <div className="mini-stat-val">{stat.value}</div>
                    <div className="mini-stat-lbl">{stat.label}</div>
                  </div>
                ))}
              </div>
              <a
                href={`?service=${feature.key}`}
                className="btn-store btn-white"
                onClick={(e) => {
                  e.preventDefault();
                  onSelectService(feature.key);
                }}
              >
                더 알아보기 →
              </a>
            </div>
          );

          const visualBlock = feature.image ? (
            <div className="service-cover-wrap">
              <img
                src={feature.image}
                alt={feature.imageAlt}
                className="service-cover-img"
                style={{ objectPosition: feature.imagePosition || 'center' }}
              />
            </div>
          ) : (
            <div className="service-visual">
              <div className="visual-window">
                <div className="visual-label">그 외 제공 · 예정 서비스</div>
                <div className="other-services-grid">
                  {feature.otherItems.map((item) => (
                    <div key={item.title} className="other-service-item">
                      <div className="other-service-title">{item.title}</div>
                      <div className="other-service-desc">{item.desc}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          );

          return (
            <div key={feature.key} className="service-row">
              {feature.visualFirst ? (
                <>
                  {visualBlock}
                  {infoBlock}
                </>
              ) : (
                <>
                  {infoBlock}
                  {visualBlock}
                </>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
