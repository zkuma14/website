import { HISTORY_MILESTONES } from '../data/unimeetData';

// Data is stored newest-first; the timeline reads left to right, oldest first.
const MILESTONES_OLDEST_FIRST = [...HISTORY_MILESTONES].reverse();

export default function HistorySection() {
  return (
    <section className="history-section" id="history">
      <div className="container">
        <div className="section-head">
          <h2 className="section-title">유니밋이 걸어온 길</h2>
          <p>상명대에서 시작해 수도권 대학으로 넓혀가고 있어요.</p>
        </div>

        <ol className="htimeline">
          {MILESTONES_OLDEST_FIRST.map((item) => (
            <li key={item.date} className="htimeline-item">
              <span className="htimeline-dot" aria-hidden="true" />
              <span className="timeline-date">{item.date}</span>
              <span className="htimeline-title">{item.title}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
