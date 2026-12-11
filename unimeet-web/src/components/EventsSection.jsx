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

  return (
    <section className="events-section" id="events">
      <div className="container">
        <div className="section-head section-head--compact">
          <div className="section-label">CAMPAIGN &amp; EVENTS</div>
          <h2>제1회 전국 대학생 망한 시간표 대회 🏆</h2>
          <p>
            내 시간표 처참함 지수를 테스트하고, 끔찍한 공강 시간을 유니밋 밥약·과팅으로 구제받으세요.
          </p>
        </div>

        <div className="contest-grid">
          <div className="panel-card">
            <span className="tag-live">INTERACTIVE · 내 시간표 진단기</span>
            <h3 className="panel-heading">해당하는 항목을 모두 클릭하세요</h3>

            <div className="checklist">
              {DISASTER_CHECKLIST.map((item) => {
                const isActive = selectedIds.includes(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={isActive}
                    className={`check-row ${isActive ? 'active' : ''}`}
                    onClick={() => toggleDisasterItem(item.id)}
                  >
                    <span>{item.label}</span>
                    <span className="check-pts">+{item.pts}점</span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              className="btn-store btn-black btn-full"
              onClick={runDisasterDiagnosis}
            >
              내 시간표 처참함 점수 확인하기
            </button>

            {diagnosisResult && (
              <div className="diagnosis-result">
                <div className="diagnosis-score">
                  처참함 지수 {diagnosisResult.score}점 / 100점
                </div>
                <div className="diagnosis-msg">{diagnosisResult.msg}</div>
                <a href="#download" className="btn-store btn-black btn-full btn-sm">
                  이 공강 시간, 유니밋에서 밥약·과팅 메이트 찾기 →
                </a>
              </div>
            )}
          </div>

          <div className="panel-card hof-panel">
            <div>
              <span className="tag-live tag-live--dark">
                HALL OF FAME · 실시간 투표
              </span>
              <h3 className="panel-heading">금주의 전설 시간표 TOP 3</h3>
              <p className="panel-subtext">
                가장 처참한 시간표에 &apos;위로하기&apos; 투표를 눌러주세요.
              </p>

              <div>
                {INITIAL_HOF_ENTRIES.map((entry) => {
                  const isVoted = !!votedMap[entry.id];
                  const count = isVoted ? entry.baseCount + 1 : entry.baseCount;
                  return (
                    <div key={entry.id} className="hof-card">
                      <div className="hof-header">
                        <span>
                          {entry.rank} {entry.title}
                        </span>
                        <button
                          type="button"
                          className={`vote-btn ${isVoted ? 'voted' : ''}`}
                          onClick={() => toggleVote(entry.id)}
                        >
                          {isVoted ? `위로완료 ${count}` : `위로하기 ${count}`}
                        </button>
                      </div>
                      <div className="hof-body">{entry.body}</div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="hof-footer">
              <button
                type="button"
                className="btn-store btn-white btn-full btn-sm"
                onClick={onOpenSubmit}
              >
                내 시간표 제보하고 아메리카노 기프티콘 받기
              </button>
            </div>
          </div>
        </div>

        <div className="event-board-header">
          <h3 className="event-board-title">유니밋 진행중 · 예정 이벤트</h3>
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
            <div key={ev.id} className="board-item">
              <div>
                <span
                  className={`status-pill ${
                    ev.status === 'live' ? 'status-live' : 'status-soon'
                  }`}
                >
                  {ev.statusLabel}
                </span>
                <h4 className="board-title">{ev.title}</h4>
                <p className="board-desc">{ev.desc}</p>
              </div>
              <div className="board-footer">{ev.footer}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
