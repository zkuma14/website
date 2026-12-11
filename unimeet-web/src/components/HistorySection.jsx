import { HISTORY_MILESTONES } from '../data/unimeetData';

export default function HistorySection() {
  return (
    <section className="history-section" id="history">
      <div className="container">
        <div className="section-head section-head--compact">
          <div className="section-label">HISTORY</div>
          <h2>유니밋이 걸어온 길</h2>
          <p>
            대학생의 실제 캠퍼스 불편함을 기술과 데이터로 해결하며 빠르게 성장하고 있습니다.
          </p>
        </div>

        <div className="timeline-list">
          {HISTORY_MILESTONES.map((item) => (
            <div key={item.date} className="timeline-item">
              <div className="timeline-date">{item.date}</div>
              <div className="timeline-title">{item.title}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
