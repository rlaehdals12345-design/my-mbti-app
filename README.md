# 내 성격에 딱 맞는 IT 부캐 찾기 (IT 부캐 MBTI 테스트)

Next.js 15 (App Router) + TypeScript + Tailwind CSS + Supabase로 구현한 MBTI 스타일 테스트 웹앱입니다.

## 실행 방법

```bash
npm install
npm run dev
```

브라우저에서 `http://localhost:3000` 접속.

> ⚠️ 이 환경에는 Node.js가 설치되어 있지 않아 `npm install` / 빌드 / 실행 검증을 직접 수행하지 못했습니다.
> Node.js 18.18 이상(권장: 20 LTS)을 설치한 뒤 위 명령어로 로컬에서 실행/확인해 주세요.

## Supabase 설정

1. `database/schema.sql`을 Supabase 프로젝트의 SQL Editor에서 실행해 `mbti_results` 테이블과 RLS 정책, Realtime publication을 생성합니다.
2. 프로젝트 URL과 Publishable Key는 별도 환경 변수 파일 없이 [`lib/supabase.ts`](lib/supabase.ts)에 문자열로 하드코딩되어 있습니다. 다른 Supabase 프로젝트를 쓰는 경우 이 파일의 `SUPABASE_URL`, `SUPABASE_PUBLISHABLE_KEY` 값을 직접 교체하세요.

## 주요 기능

- **홈**: 실시간 참여자 수 배너(Supabase Realtime 구독), CTA 버튼
- **퀴즈**: 8문항(E/I, S/N, T/F, J/P 각 2문항), 진행 바, 선택 시 페이드 전환, 동점 시 I·N·T·P 우선 규칙 적용
- **결과**: `/result/[MBTI]` 동적 라우트로 16가지 페르소나 렌더링, 결과 저장(Supabase insert), 링크 복사 공유, 다시 하기

## 디렉터리 구조

```
app/                  라우트 (홈, 퀴즈, 결과, 404)
components/home       홈 화면 컴포넌트
components/quiz       퀴즈 진행 컴포넌트
components/result     결과 공유 컴포넌트
lib/mbti              질문/페르소나 데이터, 채점 로직
lib/supabase.ts       Supabase 클라이언트
database/schema.sql   Supabase 테이블/정책/Realtime 설정
```
