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
  curriculum: { time: string; title: string; desc: string; isBreak?: boolean }[];
  outcome: string;
  accent: "start" | "pro";
  recommendFor: { icon: string; text: string }[];
  takeaways: { icon: string; text: string }[];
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
    mentorRatio: "멘토 1 : 10",
    duration: "6시간",
    when: "주말 1일 · 10:00–17:00",
    price: 200000,
    curriculum: [
      { time: "10:00–10:30", title: "오리엔테이션 · 환경 세팅", desc: "터미널이 처음이어도 괜찮게, 클로드코드 설치부터 손에 맞는 개발 환경까지." },
      { time: "10:30–12:00", title: "바이브코딩 기본기", desc: "코드를 몰라도 대화만으로 만드는 감각을 몸에 익힙니다." },
      { time: "12:00–13:00", title: "점심 식사", desc: "", isBreak: true },
      { time: "13:00–15:00", title: "내 프로젝트 하나 완성", desc: "랜딩페이지·간단한 웹도구를 실제로 작동하게 만듭니다." },
      { time: "15:00–16:00", title: "실제 배포 (Vercel)", desc: "만든 결과물을 세상에 공개된 URL로 배포합니다." },
      { time: "16:00–16:40", title: "1:1 맞춤 피드백", desc: "멘토가 내 결과물을 직접 봐주고 개선점을 짚어줍니다." },
      { time: "16:40–17:00", title: "다음 단계 로드맵 · Q&A", desc: "집에 가서도 혼자 이어갈 수 있는 나만의 루틴을 정리합니다." },
    ],
    outcome: "배포된 웹사이트 1개 + 1:1 피드백 + 혼자 재현 가능한 셋업",
    accent: "start",
    recommendFor: [
      { icon: "🙋", text: "코딩 경험이 전혀 없는 실무자·창업자·기획자" },
      { icon: "🤔", text: "AI로 뭔가 만들고는 싶은데 뭐부터 할지 모르는 분" },
      { icon: "💡", text: "외주 없이 내 아이디어를 직접 구현해보고 싶은 분" },
    ],
    takeaways: [
      { icon: "🚀", text: "실제로 배포된 웹사이트 1개" },
      { icon: "💬", text: "대화만으로 만드는 바이브코딩 감각" },
      { icon: "🔁", text: "집에 가서도 혼자 재현 가능한 나만의 루틴" },
    ],
  },
  pro: {
    id: "pro",
    badge: "ADVANCED",
    name: "클로드코드 고도화반",
    tagline: "자동화까지, 시스템으로",
    audience: "스타트반 수료자 또는 이미 클로드코드를 쓰는 사람",
    promise: "실무 문제 하나를 스케줄·API·DB까지 연결된 자동화 시스템으로 구축합니다.",
    capacity: 6,
    mentorRatio: "멘토 1 : 1",
    duration: "8시간 집중",
    when: "평일 1일 · 10:00–18:00 (사전 30분 진단 통화)",
    price: 700000,
    curriculum: [
      { time: "사전 · 30분", title: "내 문제 스코핑", desc: "무엇을 자동화할지, 사전 진단 통화로 범위부터 정확히 맞춥니다." },
      { time: "10:00–11:30", title: "스킬 · 서브에이전트 · MCP 설계", desc: "반복 작업을 재사용 가능한 구조로 설계합니다." },
      { time: "11:30–13:00", title: "외부 연동 (API · DB · 크론)", desc: "실데이터와 외부 서비스를 연결합니다." },
      { time: "13:00–14:00", title: "점심 식사", desc: "", isBreak: true },
      { time: "14:00–16:00", title: "GitHub Actions 자동화", desc: "사람 없이도 도는 스케줄 파이프라인을 만듭니다." },
      { time: "16:00–17:00", title: "운영 · 디버깅 · 확장 전략", desc: "터졌을 때 고치고, 더 키우는 법까지." },
      { time: "17:00–18:00", title: "1:1 코드 리뷰 · 확장 로드맵", desc: "내가 만든 시스템을 멘토와 함께 점검하고 다음 확장 방향을 정합니다." },
    ],
    outcome: "실제로 돌아가는 자동화 1종 + 1:1 코드 리뷰 + 유지보수 문서",
    accent: "pro",
    recommendFor: [
      { icon: "🎓", text: "스타트반을 수료했거나 클로드코드를 이미 써본 분" },
      { icon: "⚙️", text: "반복 업무를 자동화 시스템으로 넘기고 싶은 분" },
      { icon: "🧑‍💻", text: "혼자 운영하는 채널·비즈니스가 있는 1인 창업가" },
    ],
    takeaways: [
      { icon: "🤖", text: "실제로 돌아가는 자동화 시스템 1종" },
      { icon: "🧩", text: "스킬·에이전트·MCP를 직접 설계하는 능력" },
      { icon: "🛠️", text: "터졌을 때 스스로 고치는 운영 노하우" },
    ],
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
