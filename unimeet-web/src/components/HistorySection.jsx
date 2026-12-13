import { HISTORY_MILESTONES } from '../data/unimeetData';

export default function HistorySection() {
  return (
    <section className="history-section" id="history">
      <div className="container history-grid">
        <div className="section-head">
          <h2 className="section-title">유니밋이 지나온 역</h2>
          <p>상명대에서 출발해 수도권 대학으로 노선을 넓히고 있어요.</p>
        </div>

        <ol className="timeline">
          {HISTORY_MILESTONES.map((item) => (
            <li key={item.date} className="timeline-item">
              <span className="timeline-date">{item.date}</span>
              <span className="timeline-title">{item.title}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
