# CODE:GO — 클로드코드 강의 신청 사이트

> **시작하고, 고도화한다.** 클로드코드 스타트반 · 고도화반 2개 강의를 신청·예약하는 사이트.

레퍼런스 [ai.retn.kr](https://ai.retn.kr/)의 예약·신청 흐름을 참고해, "일정 선택형 예약"으로 재구성한 실배포 사이트입니다. 기획 상세는 [`docs/plans/2026-08-13-codego-design.md`](docs/plans/2026-08-13-codego-design.md).

## 기능

- 랜딩(히어로·차별화·2단 로드맵·강의 상세·후기·강사·FAQ)
- **일정 선택형 신청** `/apply` — 강의 → 회차(잔여 정원 실시간) → 신청폼 → 접수번호 발급
- **신청 조회** `/status` — 접수번호로 상태 확인
- 정원 차감·마감 처리, 서버측 유효성 검증

## 기술 스택

- Next.js 16 (App Router) · React 19 · Tailwind v4 · TypeScript
- 데이터: **Neon Postgres** (`DATABASE_URL` 설정 시). 미설정 시 in-memory 폴백으로 데모 동작
- 배포: Vercel

## 개발

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # 프로덕션 빌드
```

## 환경 변수

| 변수 | 설명 |
|---|---|
| `DATABASE_URL` | Neon Postgres 연결 문자열 (선택). 없으면 in-memory 폴백 |

회차·정원·가격은 [`lib/courses.ts`](lib/courses.ts)에서 관리합니다.

## 로드맵

- [ ] 토스페이먼츠 결제 위젯 연결 (현재는 접수 후 카톡 결제 안내)
- [ ] 관리자 대시보드(신청자 목록·확정 처리)
- [ ] 카카오 알림톡 자동 발송
