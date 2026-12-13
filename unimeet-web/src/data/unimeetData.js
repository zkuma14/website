import heroConnectImg from '../assets/hero-connect.jpg';
import serviceMbtiImg from '../assets/service-mbti.webp';
import servicePubImg from '../assets/service-pub.webp';
import serviceSubwayImg from '../assets/service-subway.webp';
import unimeetLogoImg from '../assets/unimeet-logo.png';

export const HERO_SCREEN_IMAGE = heroConnectImg;

export const SITE_LINKS = {
  logo: unimeetLogoImg,
  playStore: 'https://play.google.com/store/apps/details?id=com.UniMeet.app',
  appStore: 'https://apps.apple.com/kr/app/%EC%9C%A0%EB%8B%88%EB%B0%8B/id6759556710',
  instagram: 'https://www.instagram.com/unimeet_official?stkn=cnUxY3B1Nnc2amtl',
};

export const COMPANY_INFO = {
  name: '유니밋 (UniMeet)',
  ceo: '박윤성',
  businessNumber: '781-07-03672',
  commerceNumber: '제 2026-경기김포-0000 호',
  address: '경기도 김포시',
  email: 'unimeetofficial@gmail.com',
  phone: '010-2170-0354',
};

export const KPI_ITEMS = [
  {
    value: '7개교',
    title: '서비스 운영 및 가입 대학',
    note: '*서울 및 수도권 주요 대학 확장 중',
  },
  {
    value: '150+명',
    title: '대학생 인증 누적 가입자',
    note: '*학교 이메일(.ac.kr) 검증 완료 기준',
  },
  {
    value: '100%',
    title: '실제 재학생 신원 검증률',
    note: '*허위·광고성 계정 원천 차단',
  },
];

export const SERVICES_FEATURES = [
  {
    key: 'subway',
    chip: { en: 'Subway', tone: 'subway' },
    routeLabel: '지하철 시그널',
    name: '지하철 시그널',
    titleLines: ['가벼운 동네 남사친·여사친', '집에서 20분 거리'],
    description:
      '지하철역에 자신의 시그널을 등록하고, 같은 노선·인근 역에 있는 인증된 대학생들과 가볍게 동네·통학 친구를 만들어 보세요.',
    stats: [
      { value: '1 ~ 9호선', label: '동네 기반 매칭' },
      { value: '100%', label: '학교 인증 배지' },
      { value: '첫 등록 무료', label: '부담 없는 만남' },
    ],
    image: serviceSubwayImg,
    imageAlt: '지하철 시그널 서비스 표지 이미지',
    imagePosition: 'center 25%',
    prototypeSummary:
      '내가 자주 이용하는 지하철 노선과 역에 시그널을 등록하면, 집에서 20분 거리 내 인증된 대학생들과 가볍게 동네친구·통학친구를 시작할 수 있는 프로토타입 기능입니다.',
    prototypeSteps: [
      '학교 웹메일 인증 완료 후 자주 이용하는 1~9호선 및 역 선택',
      '인근 역 및 같은 노선 내 시그널을 등록한 대학생 확인',
      '첫 등록 무료로 부담 없이 시그널 전송 후 대화 시작',
    ],
  },
  {
    key: 'mbti',
    visualFirst: true,
    chip: { en: 'Signal', tone: 'signal' },
    routeLabel: 'MBTI 시그널',
    name: 'MBTI 시그널',
    titleLines: ['MBTI 궁합으로', '결이 맞는 친구 찾기'],
    description:
      '내 MBTI와 잘 맞는 성향을 골라 결이 통하는 캠퍼스·동네 친구를 찾아보세요. 서로 수락했을 때만 인스타나 연락처를 주고받아요.',
    stats: [
      { value: '16가지', label: 'MBTI 성향 매칭' },
      { value: '대화 코드', label: '취향·성향 필터' },
      { value: '부담 제로', label: '가벼운 첫 인사' },
    ],
    image: serviceMbtiImg,
    imageAlt: 'MBTI 시그널 서비스 표지 이미지',
    imagePosition: 'center 20%',
    prototypeSummary:
      '자신의 MBTI와 선호하는 성향·대화 스타일을 바탕으로 이성친구뿐 아니라 동네친구·취향 친구까지 자연스럽게 연결되고 연락처를 교환할 수 있는 프로토타입 기능입니다.',
    prototypeSteps: [
      '내 MBTI 및 관심사·대화 스타일 키워드 설정',
      '성향 궁합이 잘 맞는 동네·캠퍼스 유저 카드 확인',
      '시그널 수락 후 인스타·연락처 교환 및 대화 시작',
    ],
  },
  {
    key: 'pub',
    chip: { en: 'Meeting', tone: 'meeting' },
    routeLabel: '유니밋 주점',
    name: '유니밋 주점',
    titleLines: ['매칭 카드 기반', '주점 실시간 테이블 매칭'],
    description:
      '대학 축제 주점이나 캠퍼스 인근 모임 자리에서 매칭 카드를 통해 테이블 인원과 분위기를 공유하고, 옆 테이블과 쌍방 수락으로 안전하게 합석·교류할 수 있습니다.',
    stats: [
      { value: '실시간', label: '테이블 번호 시그널' },
      { value: '합석 매칭', label: '쌍방 수락 시 위치 공개' },
      { value: '시즌 한정', label: '대학별 축제 라운지' },
    ],
    image: servicePubImg,
    imageAlt: '유니밋 주점 서비스 표지 이미지',
    imagePosition: 'center 55%',
    prototypeSummary:
      '축제 주점이나 대학가 모임 현장에서 매칭 카드로 우리 테이블 정보를 등록하고, 주변 테이블과 시그널을 주고받아 쌍방 수락 시 위치와 채팅이 열리는 프로토타입 기능입니다.',
    prototypeSteps: [
      '현재 모임 장소·테이블 인원 및 매칭 카드 등록',
      '주변 테이블 리스트 확인 후 합석 시그널 보내기',
      '쌍방 수락 시 위치 공개 및 전용 채팅방 오픈',
    ],
  },
  {
    key: 'others',
    visualFirst: true,
    chip: { en: 'Meal', tone: 'meal' },
    routeLabel: '밥 친구 · 카공',
    name: '그 외 서비스',
    titleLines: ['밥 친구, 카공 메이트까지', '하나씩 늘려가는 중이에요'],
    description:
      '지하철 시그널, MBTI 시그널, 유니밋 주점 외에도 공강 밥약, 동네 친구 번개, 스터디·카공 메이트 등 대학 생활에 필요한 다양한 연결 기능을 준비하고 있습니다.',
    stats: [
      { value: '밥 친구', label: '공강·동네 식사 매칭' },
      { value: '카공·스터디', label: '시험기간 메이트' },
      { value: '지속 확장', label: '캠퍼스 맞춤 기능' },
    ],
    otherItems: [
      { title: '밥 친구 매칭', desc: '혼밥하기 아쉬운 공강·저녁 시간 동네 밥약' },
      { title: '동네 친구 번개', desc: '이성친구가 아니어도 가볍게 만나는 산책·카페' },
      { title: '카공 · 스터디', desc: '시험기간·프로젝트 함께할 캠퍼스 메이트' },
      { title: '캠퍼스 이벤트', desc: '망한 시간표 대회 등 대학생 참여형 콘텐츠' },
    ],
    prototypeSummary:
      '핵심 3가지 시그널 외에도 대학생들의 일상 속 가벼운 연결을 돕기 위해 밥 친구 매칭, 동네 친구 번개, 스터디 메이트 등 다양한 부가 서비스를 순차적으로 확장하고 있습니다.',
    prototypeSteps: [
      '밥 친구 매칭: 같은 캠퍼스·동네에서 부담 없이 한 끼 함께하기',
      '동네 친구 번개: 집 근처 카페, 산책, 취미 활동 가볍게 모이기',
      '카공·스터디 메이트: 도서관·카페에서 함께 집중할 학우 찾기',
    ],
  },
];

export const DISASTER_CHECKLIST = [
  { id: 1, label: '월요일 1교시(09:00) 전공 필수 배정', pts: 25 },
  { id: 2, label: "하루 4시간 이상 '우주 공강' 존재", pts: 30 },
  { id: 3, label: '금공강 실패 + 금요일 저녁 18시 종료', pts: 20 },
  { id: 4, label: '점심시간 없이 5~6연강 강행군', pts: 25 },
  { id: 5, label: '캠퍼스 끝과 끝 건물 10분 컷 언덕 등반', pts: 15 },
];

export const INITIAL_HOF_ENTRIES = [
  {
    id: 1,
    rank: '🥇',
    title: '상명대 컴과 22학번 · 처참함 100점',
    body: '월수금 9시 1교시 + 화목 5시간 우주 공강 + 금요일 18시 하교',
    baseCount: 142,
  },
  {
    id: 2,
    rank: '🥈',
    title: '홍익대 미대 24학번 · 처참함 95점',
    body: '화요일 9시부터 18시까지 점심시간 없는 9연강 달성',
    baseCount: 118,
  },
  {
    id: 3,
    rank: '🥉',
    title: '건국대 공대 23학번 · 처참함 85점',
    body: '왕복 3시간 통학러인데 주 5일 전부 1교시 배정',
    baseCount: 96,
  },
];

export const EVENT_BOARD_ITEMS = [
  {
    id: 1,
    status: 'live',
    statusLabel: '진행중',
    title: '망한 시간표 대회 시즌 1',
    desc: '시간표 인증 및 제보 시 매주 추첨을 통해 스타벅스 기프티콘과 유니밋 매칭권을 증정합니다.',
    footer: '상시 접수 · 인스타그램 & 앱 내 배너',
  },
  {
    id: 2,
    status: 'live',
    statusLabel: '진행중',
    title: '우리 학교 친구 초대 시그널 이벤트',
    desc: '카카오톡 초대 링크로 학과 동기 2명 가입 시 2:2 과팅 우선 매칭권을 즉시 지급합니다.',
    footer: '앱 내 마이페이지 초대 코드 발급',
  },
  {
    id: 3,
    status: 'soon',
    statusLabel: '오픈 예정',
    title: '대학 축제 주점 테이블 매칭 시즌',
    desc: '축제 기간 교내 주점 테이블 번호 기반 실시간 합석 시그널 전용 라운지가 오픈됩니다.',
    footer: '대학별 축제 일정에 맞춰 순차 오픈',
  },
];

export const HISTORY_MILESTONES = [
  {
    date: '2026. 12',
    title: '캠퍼스 이벤트 실시',
  },
  {
    date: '2026. 10',
    title: '수도권 대학 확장(국민대, 한성대, 서경대)',
  },
  {
    date: '2026. 05',
    title: '상명대학교 서울캠퍼스 런칭 직후 100+ 다운로드 돌파',
  },
  {
    date: '2026. 03',
    title: '사업자등록 및 통신판매업 신고 완료 · Google Play / Apple App Store 정식 출시',
  },
];
