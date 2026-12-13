import { Fragment } from 'react';
import { SERVICES_FEATURES } from '../data/unimeetData';

const OTHER_TONES = ['meal', 'signal', 'subway', 'meeting'];

export default function ServicesSection({ onSelectService }) {
  return (
    <section className="services-section" id="services">
      <div className="container">
        <div className="section-head">
          <h2 className="section-title">네 가지 방법으로 만나요</h2>
          <p>각 기능을 누르면 이용 흐름을 자세히 볼 수 있어요.</p>
        </div>

        {SERVICES_FEATURES.map((feature) => {
          const infoBlock = (
            <div className="service-info">
              <span className={`chip chip--${feature.chip.tone}`}>{feature.chip.en}</span>
              <h3>
                {feature.titleLines.map((line, idx) => (
                  <Fragment key={line}>
                    {line}
                    {idx < feature.titleLines.length - 1 && <br />}
                  </Fragment>
                ))}
              </h3>
              <p>{feature.description}</p>
              <dl className="service-stats">
                {feature.stats.map((stat) => (
                  <div key={stat.label}>
                    <dt>{stat.label}</dt>
                    <dd>{stat.value}</dd>
                  </div>
                ))}
              </dl>
              <a
                href={`?service=${feature.key}`}
                className="btn btn-outline"
                onClick={(e) => {
                  e.preventDefault();
                  onSelectService(feature.key);
                }}
              >
                {feature.name} 자세히 보기
              </a>
            </div>
          );

          const visualBlock = feature.image ? (
            <div className={`service-cover tone--${feature.chip.tone}`}>
              <img
                src={feature.image}
                alt={feature.imageAlt}
                style={{ objectPosition: feature.imagePosition || 'center' }}
              />
            </div>
          ) : (
            <ul className="other-grid">
              {feature.otherItems.map((item, i) => (
                <li key={item.title} className={`other-item tone--${OTHER_TONES[i % 4]}`}>
                  <strong>{item.title}</strong>
                  <span>{item.desc}</span>
                </li>
              ))}
            </ul>
          );

          return (
            <article
              key={feature.key}
              id={`service-${feature.key}`}
              className={`service-row ${feature.visualFirst ? 'is-flipped' : ''}`}
            >
              {infoBlock}
              {visualBlock}
            </article>
          );
        })}
      </div>
    </section>
  );
}
