import { KPI_ITEMS } from '../data/unimeetData';

export default function AboutSection() {
  return (
    <section className="about-section" id="about">
      <div className="container">
        <div className="section-label">ABOUT US</div>
        <div className="about-grid">
          <h2 className="about-title">
            가장 안전하고 클린한
            <br />
            캠퍼스 소셜 시장을 만듭니다.
          </h2>
          <p className="about-desc">
            유니밋(UniMeet)은 100% 대학 웹메일 신원 검증 시스템을 기반으로, 자극적이고 불투명한 기존 만남 시장의 문제를 해결합니다. 같은 캠퍼스와 인근 대학 학우들이 신뢰할 수 있는 환경에서 일상적인 밥약부터 진지한 인연까지 자연스럽게 연결되도록 돕습니다.
          </p>
        </div>

        <div className="kpi-grid">
          {KPI_ITEMS.map((kpi) => (
            <div key={kpi.title} className="kpi-card">
              <div className="kpi-num">{kpi.value}</div>
              <div className="kpi-title">{kpi.title}</div>
              <div className="kpi-note">{kpi.note}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
