import React, { useState, useEffect } from 'react';
import './App.css';
import {
  PHONE_FEED_DATA,
  FEATURE_DETAILS,
  DISASTER_CHECKLIST,
  INITIAL_HOF_ENTRIES,
  EVENT_BOARD_ITEMS,
  HISTORY_MILESTONES,
} from './data/unimeetData';

export default function App() {
  // 로고 이미지 로드 실패 시 폴백 아이콘 처리
  const [logoError, setLogoError] = useState(false);

  // Hero 모바일 프리뷰 탭 상태
  const [activePhoneTab, setActivePhoneTab] = useState('meal');

  // 망한 시간표 진단기 상태
  const [selectedIds, setSelectedIds] = useState([]);
  const [diagnosisResult, setDiagnosisResult] = useState(null);

  // 명예의 전당 투표 상태 ({ [id]: boolean })
  const [votedMap, setVotedMap] = useState({});

  // 이벤트 보드 필터 상태 ('all' | 'live' | 'soon')
  const [eventFilter, setEventFilter] = useState('all');

  // 모달 상태 ({ type: 'feature' | 'submit' | 'terms' | 'privacy', key?: string } | null)
  const [modal, setModal] = useState(null);

  // ESC 키로 모달 닫기
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setModal(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // 체크리스트 토글
  const toggleDisasterItem = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  // 진단 점수 계산
  const runDisasterDiagnosis = () => {
    const rawScore = DISASTER_CHECKLIST.filter((item) =>
      selectedIds.includes(item.id)
    ).reduce((acc, cur) => acc + cur.pts, 0);

    const score = Math.min(rawScore, 100);
    let msg = '';

    if (score === 0) {
      msg =
        '축복받은 황금 시간표입니다! 여유로운 시간에 유니밋에서 새로운 캠퍼스 인연을 만나보세요.';
    } else if (score <= 35) {
      msg =
        '무난한 시간표지만 애매한 공강이 숨어 있네요. 유니밋 공강 밥약으로 알차게 채워보세요!';
    } else if (score <= 70) {
      msg =
        '상위 15% 고난도 시간표입니다. 혼자 버티면 학기 중 멘탈이 위험하니 밥약·과팅 메이트가 시급합니다.';
    } else {
      msg =
        '🚨 명예의 전당 박제 확정! 학교에서 위로금 줘야 하는 수준의 참사 시간표입니다.';
    }

    setDiagnosisResult({ score, msg });
  };

  // 명예의 전당 위로하기 토글
  const toggleVote = (id) => {
    setVotedMap((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  // 필터링된 이벤트 목록
  const filteredEvents =
    eventFilter === 'all'
      ? EVENT_BOARD_ITEMS
      : EVENT_BOARD_ITEMS.filter((item) => item.status === eventFilter);

  return (
    <>
      {/* Header */}
      <header>
        <div className="container nav-inner">
          <a href="#top" className="brand">
            {!logoError ? (
              <img
                src="https://raw.githubusercontent.com/zkuma14/zkuma14.github.io/main/Logo-Photoroom.png"
                alt="UniMeet"
                className="brand-logo"
                onError={() => setLogoError(true)}
              />
            ) : (
              <span className="brand-fallback">U</span>
            )}
            <span>UniMeet</span>
          </a>

          <nav className="nav-links">
            <a href="#about">About us</a>
            <a href="#services">서비스 기능</a>
            <a href="#events">망한 시간표 대회</a>
            <a href="#history">히스토리</a>
          </nav>

          <div className="nav-actions">
            <a href="#download" className="btn-nav">
              앱 다운로드
            </a>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero" id="top">
        <div className="container hero-grid">
          <div>
            <div className="eyebrow-pill">
              <span className="pulse-dot" />
              <span>대학생 인증 기반 캠퍼스 소셜 · 매칭 플랫폼</span>
            </div>

            <h1>
              연결로써 캠퍼스의
              <br />
              불편함을 해결하고,
              <br />
              대학 생활을 즐겁게.
            </h1>
            <div className="hero-en">
              Make campus life more connected, safe, and joyful.
            </div>

            <p className="hero-sub">
              익명 커뮤니티의 불신과 기존 데이팅 앱의 피로감을 없앴습니다.
              <br />
              학교 이메일(.ac.kr) 인증 하나로 공강 밥약, 2:2 과팅, 축제 주점 매칭까지 가장 안전한 캠퍼스 연결을 시작하세요.
            </p>

            <div className="store-row" id="download">
              <a
                href="https://play.google.com/store/apps/details?id=com.UniMeet.app"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-store btn-black"
              >
                <span>Google Play 다운로드</span>
              </a>
              <a
                href="https://apps.apple.com/kr/app/%EC%9C%A0%EB%8B%88%EB%B0%8B/id6759556710"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-store btn-white"
              >
                <span>App Store 다운로드</span>
              </a>
            </div>

            <div className="social-strip">
              <a
                href="https://www.instagram.com/unimeet_official?stkn=cnUxY3B1Nnc2amtl"
                target="_blank"
                rel="noopener noreferrer"
              >
                ↗ Instagram (@unimeet_official)
              </a>
              <span>·</span>
              <a href="#events">🔥 망한 시간표 대회 참여하기</a>
            </div>
          </div>

          {/* Interactive App Preview */}
          <div>
            <div className="phone-shell">
              <div className="phone-top">
                <span className="phone-brand">UniMeet Live</span>
                <span className="auth-badge">학교 웹메일 인증됨</span>
              </div>

              <div className="phone-tabs">
                <button
                  type="button"
                  className={`phone-tab ${activePhoneTab === 'meal' ? 'active' : ''}`}
                  onClick={() => setActivePhoneTab('meal')}
                >
                  공강 밥약
                </button>
                <button
                  type="button"
                  className={`phone-tab ${activePhoneTab === 'group' ? 'active' : ''}`}
                  onClick={() => setActivePhoneTab('group')}
                >
                  2:2 · 3:3 과팅
                </button>
                <button
                  type="button"
                  className={`phone-tab ${activePhoneTab === 'festival' ? 'active' : ''}`}
                  onClick={() => setActivePhoneTab('festival')}
                >
                  축제 주점
                </button>
              </div>

              <div>
                {PHONE_FEED_DATA[activePhoneTab].map((card) => (
                  <div key={card.id} className="phone-card">
                    <div className="phone-card-meta">
                      <span>{card.meta}</span>
                      <span>{card.time}</span>
                    </div>
                    <div className="phone-card-title">{card.title}</div>
                    <div className="phone-tags">
                      {card.tags.map((tag) => (
                        <span key={tag} className="phone-tag">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT US & Metrics */}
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
            <div className="kpi-card">
              <div className="kpi-num">7개교</div>
              <div className="kpi-title">서비스 운영 및 가입 대학</div>
              <div className="kpi-note">*서울 및 수도권 주요 대학 확장 중</div>
            </div>
            <div className="kpi-card">
              <div className="kpi-num">150+명</div>
              <div className="kpi-title">대학생 인증 누적 가입자</div>
              <div className="kpi-note">*학교 이메일(.ac.kr) 검증 완료 기준</div>
            </div>
            <div className="kpi-card">
              <div className="kpi-num">100%</div>
              <div className="kpi-title">실제 재학생 신원 검증률</div>
              <div className="kpi-note">*허위·광고성 계정 원천 차단</div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES / FEATURES */}
      <section className="services-section" id="services">
        <div className="container">
          <div className="section-head">
            <div className="section-label">SERVICES &amp; FEATURES</div>
            <h2>유니밋의 4가지 핵심 연결 기능</h2>
            <p>각 기능의 &apos;더 알아보기&apos;를 클릭해 상세 작동 방식을 확인해보세요.</p>
          </div>

          {/* Feature 1 */}
          <div className="service-row">
            <div className="service-info">
              <div className="service-badge">01 · CAMPUS DATING &amp; GROUP MATCHING</div>
              <h3>
                성별·인원·분위기까지 맞추는
                <br />
                1:1 소개팅 &amp; 2:2·3:3 과팅
              </h3>
              <p>
                성별 비율과 학번, 희망 상권(홍대·성수·건대·혜화 등)을 설정해 우리 팀과 결이 맞는 상대 팀과 매칭됩니다. 매칭 성사 즉시 전용 채팅방이 열려 일정과 장소를 빠르게 조율할 수 있습니다.
              </p>
              <div className="service-mini-stats">
                <div>
                  <div className="mini-stat-val">1:1 ~ 4:4</div>
                  <div className="mini-stat-lbl">유연한 인원 매칭</div>
                </div>
                <div>
                  <div className="mini-stat-val">100%</div>
                  <div className="mini-stat-lbl">학교 인증 배지</div>
                </div>
                <div>
                  <div className="mini-stat-val">21개 상권</div>
                  <div className="mini-stat-lbl">서울 핫플 위치 연동</div>
                </div>
              </div>
              <button
                type="button"
                className="btn-store btn-white"
                onClick={() => setModal({ type: 'feature', key: 'matching' })}
              >
                더 알아보기 →
              </button>
            </div>

            <div className="service-visual">
              <div className="visual-window">
                <div
                  style={{
                    fontSize: '12px',
                    fontWeight: 700,
                    color: 'var(--text-muted)',
                    marginBottom: '10px',
                  }}
                >
                  매칭 카드 미리보기
                </div>
                <div style={{ fontSize: '17px', fontWeight: 800, marginBottom: '6px' }}>
                  이번 주 금요일 2:2 과팅 구해요!
                </div>
                <div
                  style={{
                    fontSize: '13px',
                    color: 'var(--text-secondary)',
                    marginBottom: '14px',
                  }}
                >
                  상명대 · 문헌정보/컴과 22·23학번 | 희망 지역: 홍대·연남
                </div>
                <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                  <span className="phone-tag">#유머감각</span>
                  <span className="phone-tag">#술자리선호</span>
                  <span className="phone-tag">#웹메일인증완료</span>
                </div>
              </div>
            </div>
          </div>

          {/* Feature 2 */}
          <div className="service-row">
            <div className="service-visual">
              <div className="visual-window">
                <div
                  style={{
                    fontSize: '12px',
                    fontWeight: 700,
                    color: 'var(--text-muted)',
                    marginBottom: '10px',
                  }}
                >
                  실시간 공강 피드
                </div>
                <div style={{ fontSize: '17px', fontWeight: 800, marginBottom: '6px' }}>
                  화목 2시간 우주 공강, 같이 학식·맛집 가실 분
                </div>
                <div
                  style={{
                    fontSize: '13px',
                    color: 'var(--text-secondary)',
                    marginBottom: '14px',
                  }}
                >
                  캠퍼스 정문 5분 거리 | 모집 인원 2/3명
                </div>
                <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                  <span className="phone-tag">#공강밥약</span>
                  <span className="phone-tag">#카공메이트</span>
                  <span className="phone-tag">#즉석번개</span>
                </div>
              </div>
            </div>

            <div className="service-info">
              <div className="service-badge">02 · CAMPUS DINING &amp; STUDY MEETUP</div>
              <h3>
                애매한 우주 공강을 채우는
                <br />
                우리 학교 공강 밥약 · 스터디 번개
              </h3>
              <p>
                혼자 보내기 막막한 긴 공강 시간, 같은 캠퍼스 학우들과 부담 없이 점심을 함께하거나 시험 기간 카공·프로젝트 팀원을 빠르게 모집할 수 있습니다.
              </p>
              <div className="service-mini-stats">
                <div>
                  <div className="mini-stat-val">평균 15분</div>
                  <div className="mini-stat-lbl">공강 번개 성사 속도</div>
                </div>
                <div>
                  <div className="mini-stat-val">교내/인근</div>
                  <div className="mini-stat-lbl">캠퍼스 생활권 필터</div>
                </div>
                <div>
                  <div className="mini-stat-val">노쇼 방지</div>
                  <div className="mini-stat-lbl">매너 온도 · 신고 시스템</div>
                </div>
              </div>
              <button
                type="button"
                className="btn-store btn-white"
                onClick={() => setModal({ type: 'feature', key: 'dining' })}
              >
                더 알아보기 →
              </button>
            </div>
          </div>

          {/* Feature 3 */}
          <div className="service-row">
            <div className="service-info">
              <div className="service-badge">03 · FESTIVAL LIVE SIGNAL</div>
              <h3>
                대학 축제 현장의 설렘을 연결하는
                <br />
                주점 테이블 실시간 시그널 매칭
              </h3>
              <p>
                대학 축제 시즌, 현재 앉아 있는 주점 테이블 번호와 인원을 등록해 옆 테이블과 자연스럽게 합석 시그널을 주고받는 축제 전용 실시간 모드를 제공합니다.
              </p>
              <div className="service-mini-stats">
                <div>
                  <div className="mini-stat-val">실시간</div>
                  <div className="mini-stat-lbl">테이블 번호 시그널</div>
                </div>
                <div>
                  <div className="mini-stat-val">합석 매칭</div>
                  <div className="mini-stat-lbl">쌍방 수락 시 위치 공개</div>
                </div>
                <div>
                  <div className="mini-stat-val">시즌 한정</div>
                  <div className="mini-stat-lbl">대학별 축제 라운지</div>
                </div>
              </div>
              <button
                type="button"
                className="btn-store btn-white"
                onClick={() => setModal({ type: 'feature', key: 'festival' })}
              >
                더 알아보기 →
              </button>
            </div>

            <div className="service-visual">
              <div className="visual-window">
                <div
                  style={{
                    fontSize: '12px',
                    fontWeight: 700,
                    color: '#DC2626',
                    marginBottom: '10px',
                  }}
                >
                  🔥 축제 라이브 모드 ON
                </div>
                <div style={{ fontSize: '17px', fontWeight: 800, marginBottom: '6px' }}>
                  학생회관 앞 주점 4번 테이블 (남 3명)
                </div>
                <div
                  style={{
                    fontSize: '13px',
                    color: 'var(--text-secondary)',
                    marginBottom: '14px',
                  }}
                >
                  안주 넉넉합니다! 옆 테이블 합석 시그널 환영해요
                </div>
                <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                  <span className="phone-tag">#축제시그널</span>
                  <span className="phone-tag">#테이블합석</span>
                  <span className="phone-tag">#실시간채팅</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* VIRAL EVENT HUB */}
      <section className="events-section" id="events">
        <div className="container">
          <div className="section-head" style={{ marginBottom: '36px' }}>
            <div className="section-label">CAMPAIGN &amp; EVENTS</div>
            <h2>제1회 전국 대학생 망한 시간표 대회 🏆</h2>
            <p>
              내 시간표 처참함 지수를 테스트하고, 끔찍한 공강 시간을 유니밋 밥약·과팅으로 구제받으세요.
            </p>
          </div>

          <div className="contest-grid">
            {/* Interactive Calculator */}
            <div className="panel-card">
              <span className="tag-live">INTERACTIVE · 내 시간표 진단기</span>
              <h3 style={{ fontSize: '20px', fontWeight: 800, letterSpacing: '-0.5px' }}>
                해당하는 항목을 모두 클릭하세요
              </h3>

              <div className="checklist">
                {DISASTER_CHECKLIST.map((item) => {
                  const isActive = selectedIds.includes(item.id);
                  return (
                    <div
                      key={item.id}
                      className={`check-row ${isActive ? 'active' : ''}`}
                      onClick={() => toggleDisasterItem(item.id)}
                    >
                      <span>{item.label}</span>
                      <span style={{ fontSize: '12px', opacity: 0.75 }}>
                        +{item.pts}점
                      </span>
                    </div>
                  );
                })}
              </div>

              <button
                type="button"
                className="btn-store btn-black"
                style={{ width: '100%' }}
                onClick={runDisasterDiagnosis}
              >
                내 시간표 처참함 점수 확인하기
              </button>

              {diagnosisResult && (
                <div className="diagnosis-result">
                  <div
                    style={{
                      fontSize: '24px',
                      fontWeight: 800,
                      letterSpacing: '-0.8px',
                      marginBottom: '6px',
                    }}
                  >
                    처참함 지수 {diagnosisResult.score}점 / 100점
                  </div>
                  <div
                    style={{
                      fontSize: '14px',
                      color: 'var(--text-secondary)',
                      marginBottom: '16px',
                    }}
                  >
                    {diagnosisResult.msg}
                  </div>
                  <a
                    href="#download"
                    className="btn-store btn-black"
                    style={{ width: '100%', fontSize: '13px' }}
                  >
                    이 공강 시간, 유니밋에서 밥약·과팅 메이트 찾기 →
                  </a>
                </div>
              )}
            </div>

            {/* Hall of Fame */}
            <div
              className="panel-card"
              style={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <div>
                <span
                  className="tag-live"
                  style={{ background: '#111111', color: '#FFFFFF' }}
                >
                  HALL OF FAME · 실시간 투표
                </span>
                <h3 style={{ fontSize: '20px', fontWeight: 800, letterSpacing: '-0.5px' }}>
                  금주의 전설 시간표 TOP 3
                </h3>
                <p
                  style={{
                    fontSize: '13px',
                    color: 'var(--text-secondary)',
                    marginTop: '4px',
                    marginBottom: '16px',
                  }}
                >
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

              <div
                style={{
                  marginTop: '18px',
                  paddingTop: '16px',
                  borderTop: '1px solid var(--border-hairline)',
                }}
              >
                <button
                  type="button"
                  className="btn-store btn-white"
                  style={{ width: '100%', fontSize: '13px' }}
                  onClick={() => setModal({ type: 'submit' })}
                >
                  내 시간표 제보하고 아메리카노 기프티콘 받기
                </button>
              </div>
            </div>
          </div>

          {/* Ongoing & Upcoming Events Board */}
          <div className="event-board-header">
            <h3 style={{ fontSize: '22px', fontWeight: 800, letterSpacing: '-0.6px' }}>
              유니밋 진행중 · 예정 이벤트
            </h3>
            <div className="filter-tabs">
              <button
                type="button"
                className={`filter-btn ${eventFilter === 'all' ? 'active' : ''}`}
                onClick={() => setEventFilter('all')}
              >
                전체
              </button>
              <button
                type="button"
                className={`filter-btn ${eventFilter === 'live' ? 'active' : ''}`}
                onClick={() => setEventFilter('live')}
              >
                진행중
              </button>
              <button
                type="button"
                className={`filter-btn ${eventFilter === 'soon' ? 'active' : ''}`}
                onClick={() => setEventFilter('soon')}
              >
                오픈 예정
              </button>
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
                  <h4 style={{ fontSize: '16px', fontWeight: 800, marginBottom: '8px' }}>
                    {ev.title}
                  </h4>
                  <p
                    style={{
                      fontSize: '13px',
                      color: 'var(--text-secondary)',
                      marginBottom: '16px',
                    }}
                  >
                    {ev.desc}
                  </p>
                </div>
                <div
                  style={{
                    fontSize: '12px',
                    fontWeight: 700,
                    color: 'var(--text-muted)',
                  }}
                >
                  {ev.footer}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HISTORY / MILESTONES */}
      <section className="history-section" id="history">
        <div className="container">
          <div className="section-head" style={{ marginBottom: '36px' }}>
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

      {/* Corporate Footer */}
      <footer id="company">
        <div className="container">
          <div className="footer-top">
            <div className="corp-details">
              <p
                style={{
                  fontSize: '16px',
                  fontWeight: 800,
                  color: 'var(--text-primary)',
                  marginBottom: '10px',
                }}
              >
                유니밋 (UniMeet)
              </p>
              <p>
                대표자 : 박윤성 | 사업자등록번호 : 781-07-03672 | 통신판매업신고 : 제 2026-경기김포-0000 호
              </p>
              <p>주소 : 경기도 김포시</p>
              <p>문의 메일 : unimeetofficial@gmail.com | 대표 전화 : 010-2170-0354</p>
            </div>

            <div className="footer-social">
              <a
                href="https://play.google.com/store/apps/details?id=com.UniMeet.app"
                target="_blank"
                rel="noopener noreferrer"
              >
                Google Play
              </a>
              <a
                href="https://apps.apple.com/kr/app/%EC%9C%A0%EB%8B%88%EB%B0%8B/id6759556710"
                target="_blank"
                rel="noopener noreferrer"
              >
                App Store
              </a>
              <a
                href="https://www.instagram.com/unimeet_official?stkn=cnUxY3B1Nnc2amtl"
                target="_blank"
                rel="noopener noreferrer"
              >
                Instagram
              </a>
            </div>
          </div>

          <div className="footer-bottom">
            <span>© 2026 UniMeet. All rights reserved.</span>
            <div className="legal-btns">
              <button
                type="button"
                onClick={() => setModal({ type: 'terms' })}
              >
                이용약관
              </button>
              <button
                type="button"
                onClick={() => setModal({ type: 'privacy' })}
              >
                개인정보처리방침
              </button>
              <button
                type="button"
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              >
                TOP ↑
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Modals */}
      {modal?.type === 'feature' && (
        <div
          className="modal-overlay"
          onClick={(e) => e.target === e.currentTarget && setModal(null)}
        >
          <div className="modal-dialog">
            <h3>{FEATURE_DETAILS[modal.key].title}</h3>
            <p>{FEATURE_DETAILS[modal.key].desc}</p>
            <div style={{ display: 'flex', gap: '10px' }}>
              <a
                href="#download"
                className="btn-store btn-black"
                style={{ flex: 1, fontSize: '13px' }}
                onClick={() => setModal(null)}
              >
                앱에서 직접 사용하기
              </a>
              <button
                type="button"
                className="btn-store btn-white"
                style={{ fontSize: '13px' }}
                onClick={() => setModal(null)}
              >
                닫기
              </button>
            </div>
          </div>
        </div>
      )}

      {modal?.type === 'submit' && (
        <div
          className="modal-overlay"
          onClick={(e) => e.target === e.currentTarget && setModal(null)}
        >
          <div className="modal-dialog">
            <h3>🏆 망한 시간표 대회 응모 방법</h3>
            <p>
              1. 에브리타임 시간표 캡처 후 유니밋 공식 인스타그램(
              <strong>@unimeet_official</strong>) 스토리 태그 또는 DM으로 보내주세요.
              <br />
              <br />
              2. 유니밋 앱 가입 후 학교 웹메일 인증을 완료하면 커피 기프티콘 당첨 확률이 2배로 적용됩니다.
            </p>
            <div style={{ display: 'flex', gap: '10px' }}>
              <a
                href="https://www.instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-store btn-black"
                style={{ flex: 1, fontSize: '13px' }}
              >
                인스타그램으로 제보하기
              </a>
              <button
                type="button"
                className="btn-store btn-white"
                style={{ fontSize: '13px' }}
                onClick={() => setModal(null)}
              >
                닫기
              </button>
            </div>
          </div>
        </div>
      )}

      {modal?.type === 'terms' && (
        <div
          className="modal-overlay"
          onClick={(e) => e.target === e.currentTarget && setModal(null)}
        >
          <div className="modal-dialog">
            <h3>유니밋 서비스 이용약관</h3>
            <p>
              본 서비스는 대한민국 소재 대학교 재학생 및 졸업생 웹메일 인증을 완료한 회원을 대상으로 제공되는 캠퍼스 소셜·매칭 플랫폼입니다. 타인의 학적 정보를 도용하거나 건전한 커뮤니티 질서를 저해하는 행위는 즉시 영구 이용 제한 조치됩니다.
            </p>
            <button
              type="button"
              className="btn-store btn-white"
              style={{ width: '100%' }}
              onClick={() => setModal(null)}
            >
              닫기
            </button>
          </div>
        </div>
      )}

      {modal?.type === 'privacy' && (
        <div
          className="modal-overlay"
          onClick={(e) => e.target === e.currentTarget && setModal(null)}
        >
          <div className="modal-dialog">
            <h3>개인정보처리방침</h3>
            <p>
              유니밋(UniMeet)은 대학 신원 인증을 위한 학교 이메일 및 서비스 제공에 필요한 최소한의 프로필 정보만을 암호화하여 안전하게 보관하며, 회원 탈퇴 시 지체 없이 파기합니다. 개인정보 보호 문의: contact@unimeet.kr
            </p>
            <button
              type="button"
              className="btn-store btn-white"
              style={{ width: '100%' }}
              onClick={() => setModal(null)}
            >
              닫기
            </button>
          </div>
        </div>
      )}
    </>
  );
}