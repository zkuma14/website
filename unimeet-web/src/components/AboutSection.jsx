import { KPI_ITEMS } from '../data/unimeetData';

export default function AboutSection() {
  return (
    <section className="about-section" id="about">
      <div className="container about-grid">
        <h2 className="section-title">
          학교 인증을 마친
          <br />
          대학생끼리만 만나요.
        </h2>
        <div>
          <p className="about-desc">
            가입할 때 학교 웹메일(.ac.kr)로 재학생인지 확인해요. 광고 계정이나
            가짜 프로필 없이, 같은 캠퍼스와 근처 학교 학생들과 밥약부터 진지한
            인연까지 편하게 이어질 수 있어요.
          </p>
          <dl className="kpi-row">
            {KPI_ITEMS.map((kpi) => (
              <div key={kpi.title} className="kpi">
                <dt>{kpi.title}</dt>
                <dd>{kpi.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
