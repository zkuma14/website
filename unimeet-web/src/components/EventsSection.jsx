import { useState } from 'react';
import {
  DISASTER_CHECKLIST,
  INITIAL_HOF_ENTRIES,
  EVENT_BOARD_ITEMS,
} from '../data/unimeetData';

const EVENT_FILTERS = [
  { key: 'all', label: '전체' },
  { key: 'live', label: '진행중' },
  { key: 'soon', label: '오픈 예정' },
];

function getDiagnosisMessage(score) {
  if (score === 0) {
    return '축복받은 황금 시간표입니다! 여유로운 시간에 유니밋에서 새로운 캠퍼스 인연을 만나보세요.';
  }
  if (score <= 35) {
    return '무난한 시간표지만 애매한 공강이 숨어 있네요. 유니밋 공강 밥약으로 알차게 채워보세요!';
  }
  if (score <= 70) {
    return '상위 15% 고난도 시간표입니다. 혼자 버티면 학기 중 멘탈이 위험하니 밥약·과팅 메이트가 시급합니다.';
  }
  return '🚨 명예의 전당 박제 확정! 학교에서 위로금 줘야 하는 수준의 참사 시간표입니다.';
}

export default function EventsSection({ onOpenSubmit }) {
  const [selectedIds, setSelectedIds] = useState([]);
  const [diagnosisResult, setDiagnosisResult] = useState(null);
  const [votedMap, setVotedMap] = useState({});
  const [eventFilter, setEventFilter] = useState('all');

  const toggleDisasterItem = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const runDisasterDiagnosis = () => {
    const rawScore = DISASTER_CHECKLIST.filter((item) =>
      selectedIds.includes(item.id)
    ).reduce((acc, cur) => acc + cur.pts, 0);

    const score = Math.min(rawScore, 100);
    setDiagnosisResult({ score, msg: getDiagnosisMessage(score) });
  };

  const toggleVote = (id) => {
    setVotedMap((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const filteredEvents =
    eventFilter === 'all'
      ? EVENT_BOARD_ITEMS
      : EVENT_BOARD_ITEMS.filter((item) => item.status === eventFilter);

  const TONES = ['subway', 'signal', 'meeting', 'meal', 'signal'];

  return (
    <section className="events-section" id="events">
      <div className="container">
        <div className="section-head">
          <h2 className="section-title">제1회 전국 대학생 망한 시간표 대회</h2>
          <p>
            내 시간표가 얼마나 처참한지 진단해 보고, 남는 공강은 유니밋 밥약으로 채워보세요.
          </p>
        </div>

        <div className="contest-grid">
          <div className="timetable-panel">
            <h3 className="panel-heading">내 시간표 진단하기</h3>
            <p className="panel-sub">해당하는 칸을 모두 눌러주세요.</p>

            <div className="checklist">
              {DISASTER_CHECKLIST.map((item, i) => {
                const isActive = selectedIds.includes(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={isActive}
                    className={`check-row tone--${TONES[i % TONES.length]} ${isActive ? 'active' : ''}`}
                    onClick={() => toggleDisasterItem(item.id)}
                  >
                    <span>{item.label}</span>
                    <span className="check-pts">+{item.pts}</span>
                  </button>
                );
              })}
            </div>

            <button type="button" className="btn btn-pink btn-full" onClick={runDisasterDiagnosis}>
              처참함 점수 확인하기
            </button>

            {diagnosisResult && (
              <div className="diagnosis-result" role="status">
                <p className="diagnosis-score">
                  <strong>{diagnosisResult.score}</strong>
                  <span>/ 100점</span>
                </p>
                <p className="diagnosis-msg">{diagnosisResult.msg}</p>
                <a href="#download" className="btn btn-ink btn-full btn-small">
                  공강 밥약 메이트 찾으러 가기
                </a>
              </div>
            )}
          </div>

          <div className="hof-panel">
            <div>
              <h3 className="panel-heading">이번 주 전설의 시간표</h3>
              <p className="panel-sub">가장 처참한 시간표에 위로를 보내주세요.</p>

              <ol className="hof-list">
                {INITIAL_HOF_ENTRIES.map((entry) => {
                  const isVoted = !!votedMap[entry.id];
                  const count = isVoted ? entry.baseCount + 1 : entry.baseCount;
                  return (
                    <li key={entry.id} className="hof-card">
                      <span className="hof-rank" aria-hidden="true">{entry.rank}</span>
                      <div className="hof-text">
                        <strong>{entry.title}</strong>
                        <span>{entry.body}</span>
                      </div>
                      <button
                        type="button"
                        aria-pressed={isVoted}
                        className={`vote-btn ${isVoted ? 'voted' : ''}`}
                        onClick={() => toggleVote(entry.id)}
                      >
                        {isVoted ? '위로함' : '위로하기'} <span>{count}</span>
                      </button>
                    </li>
                  );
                })}
              </ol>
            </div>

            <button type="button" className="btn btn-outline btn-full" onClick={onOpenSubmit}>
              내 시간표 제보하고 기프티콘 받기
            </button>
          </div>
        </div>

        <div className="event-board-header">
          <h3 className="panel-heading">진행 중인 이벤트</h3>
          <div className="filter-tabs" role="tablist" aria-label="이벤트 상태 필터">
            {EVENT_FILTERS.map((filter) => (
              <button
                key={filter.key}
                type="button"
                role="tab"
                aria-selected={eventFilter === filter.key}
                className={`filter-btn ${eventFilter === filter.key ? 'active' : ''}`}
                onClick={() => setEventFilter(filter.key)}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>

        <div className="board-grid">
          {filteredEvents.map((ev) => (
            <article key={ev.id} className={`board-item is-${ev.status}`}>
              <div>
                <span className="status-pill">{ev.statusLabel}</span>
                <h4 className="board-title">{ev.title}</h4>
                <p className="board-desc">{ev.desc}</p>
              </div>
              <p className="board-footer">{ev.footer}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
