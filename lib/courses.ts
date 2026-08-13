export type CourseId = "start" | "pro";

export interface Course {
  id: CourseId;
  badge: string;
  name: string;
  tagline: string;
  audience: string;
  promise: string;
  capacity: number;
  mentorRatio: string;
  duration: string;
  when: string;
  price: number;
  earlyPrice?: number;
  curriculum: { step: string; title: string; desc: string }[];
  outcome: string;
  accent: "start" | "pro";
}

export const COURSES: Record<CourseId, Course> = {
  start: {
    id: "start",
    badge: "STARTER",
    name: "클로드코드 스타트반",
    tagline: "오늘, 첫 배포",
    audience: "코딩 경험이 거의 없는 실무자·창업자·기획자",
    promise: "원데이 안에 내 아이디어 하나를 실제 URL로 배포하고 집에 갑니다.",
    capacity: 12,
    mentorRatio: "멘토 1 : 6",
    duration: "6시간",
    when: "주말 1일 · 10:00–17:00",
    price: 190000,
    earlyPrice: 140000,
    curriculum: [
      { step: "01", title: "클로드코드 설치 · 환경 세팅", desc: "터미널이 처음이어도 괜찮게, 손에 맞는 개발 환경부터." },
      { step: "02", title: "바이브코딩 기본기", desc: "코드를 몰라도 대화만으로 만드는 감각을 몸에 익힙니다." },
      { step: "03", title: "내 도구 하나 완성", desc: "랜딩페이지·간단한 웹도구를 실제로 작동하게 만듭니다." },
      { step: "04", title: "실제 배포 (Vercel)", desc: "만든 결과물을 세상에 공개된 URL로 배포합니다." },
      { step: "05", title: "반복 워크플로우 세팅", desc: "집에 가서도 혼자 다시 만들 수 있는 나만의 루틴." },
    ],
    outcome: "배포된 웹사이트 1개 + 혼자 재현 가능한 셋업",
    accent: "start",
  },
  pro: {
    id: "pro",
    badge: "ADVANCED",
    name: "클로드코드 고도화반",
    tagline: "자동화까지, 시스템으로",
    audience: "스타트반 수료자 또는 이미 클로드코드를 쓰는 사람",
    promise: "실무 문제 하나를 스케줄·API·DB까지 연결된 자동화 시스템으로 구축합니다.",
    capacity: 6,
    mentorRatio: "멘토 1 : 3",
    duration: "8시간 집중",
    when: "평일 1일 · 10:00–18:00 (사전 30분 진단 통화)",
    price: 590000,
    curriculum: [
      { step: "01", title: "내 문제 스코핑", desc: "무엇을 자동화할지, 사전 통화로 범위부터 정확히 맞춥니다." },
      { step: "02", title: "스킬 · 서브에이전트 · MCP 설계", desc: "반복 작업을 재사용 가능한 구조로 설계합니다." },
      { step: "03", title: "외부 연동 (API · DB · 크론)", desc: "실데이터와 외부 서비스를 연결합니다." },
      { step: "04", title: "GitHub Actions 자동화", desc: "사람 없이도 도는 스케줄 파이프라인을 만듭니다." },
      { step: "05", title: "운영 · 디버깅 · 확장 전략", desc: "터졌을 때 고치고, 더 키우는 법까지." },
    ],
    outcome: "실제로 돌아가는 자동화 1종 + 유지보수 문서",
    accent: "pro",
  },
};

export const COURSE_LIST = [COURSES.start, COURSES.pro];

export function formatKRW(n: number): string {
  return n.toLocaleString("ko-KR") + "원";
}

// ── 회차(세션) 정의 ──────────────────────────────────
export interface SessionDef {
  id: string;
  course: CourseId;
  date: string; // ISO yyyy-mm-dd
  label: string; // 사람이 읽는 라벨
  capacity: number;
}

export const SESSIONS: SessionDef[] = [
  { id: "start-2026-09-06", course: "start", date: "2026-09-06", label: "9월 6일 (토) 10:00", capacity: 12 },
  { id: "start-2026-09-20", course: "start", date: "2026-09-20", label: "9월 20일 (토) 10:00", capacity: 12 },
  { id: "start-2026-10-11", course: "start", date: "2026-10-11", label: "10월 11일 (토) 10:00", capacity: 12 },
  { id: "start-2026-11-01", course: "start", date: "2026-11-01", label: "11월 1일 (토) 10:00", capacity: 12 },
  { id: "pro-2026-09-16", course: "pro", date: "2026-09-16", label: "9월 16일 (수) 10:00", capacity: 6 },
  { id: "pro-2026-10-14", course: "pro", date: "2026-10-14", label: "10월 14일 (수) 10:00", capacity: 6 },
  { id: "pro-2026-11-11", course: "pro", date: "2026-11-11", label: "11월 11일 (수) 10:00", capacity: 6 },
];

// 데모용 기본 예약(정원 실감을 위한 시드). 실제 신청분은 여기에 더해진다.
export const SEED_BOOKED: Record<string, number> = {
  "start-2026-09-06": 11,
  "start-2026-09-20": 7,
  "start-2026-10-11": 3,
  "pro-2026-09-16": 5,
  "pro-2026-10-14": 2,
};
