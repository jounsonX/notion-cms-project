# 개인 개발 블로그 개발 로드맵

Notion을 CMS로 활용하여 글쓰기에만 집중하면 자동으로 배포되는 개인 기술 블로그를 만든다.

## 개요

개인 개발 블로그는 **개발 지식을 공유하려는 개발자 본인과 기술 블로그 독자**를 위한 **Notion 기반 무코드 콘텐츠 발행 경험**으로 다음 기능을 제공합니다:

- **Notion CMS 연동**: Notion 데이터베이스에서 글을 쓰고 상태를 "발행됨"으로 바꾸면 ISR로 블로그에 자동 반영
- **글 목록/상세 조회**: 발행된 글을 최신순 그리드로 보여주고, Notion 블록을 JSX로 렌더링한 상세 페이지 제공
- **카테고리 필터링 & 검색**: 카테고리별 글 모음과 제목/태그 기반 클라이언트 사이드 실시간 검색 제공
- **반응형 & SEO 최적화**: 모바일/태블릿/데스크톱 3단계 대응, `generateMetadata`/`sitemap.xml`로 검색 노출 최적화

### 기술 스택

| 영역 | 기술 |
|------|------|
| Framework | Next.js 16 (App Router, ISR, 서버 컴포넌트) |
| Language | TypeScript 5 (strict) |
| CMS | Notion API (`@notionhq/client`) |
| Styling | Tailwind CSS 4 |
| UI | shadcn/ui + Lucide React |
| 코드 하이라이팅 | shiki |
| 테마 | next-themes (스캐폴드 적용됨) |
| 배포 | Vercel |

> 참고: PRD에는 Next.js 15로 명시되어 있으나 현재 스캐폴드는 `next@16.2.6` / `react@19`가 설치되어 있습니다. 본 로드맵은 설치된 버전을 기준으로 합니다. **AGENTS.md 지침에 따라 코드 작성 전 `node_modules/next/dist/docs/`의 관련 가이드를 먼저 확인합니다.**

---

## 현재 상태 (starter-cleaner 실행 완료)

기본 프로젝트 골격이 이미 세팅된 상태에서 시작합니다. 따라서 **Phase 1(프로젝트 골격)은 대부분 완료**된 것으로 간주합니다.

- ✅ Next.js App Router 프로젝트 및 전체 라우트 placeholder 생성
  - `app/page.tsx`, `app/posts/[slug]/page.tsx`, `app/category/[category]/page.tsx`, `app/not-found.tsx`
- ✅ 공통 레이아웃 와이어링 완료 (`app/layout.tsx` → `Navbar` / `main` / `Footer` + `Providers`)
- ✅ 레이아웃 컴포넌트 골격 (`components/layout/navbar.tsx`, `components/layout/footer.tsx`, `components/providers.tsx`)
- ✅ shadcn/ui 컴포넌트 라이브러리 설치 (`components/ui/*`: badge, card, button, input, skeleton, sheet, navigation-menu 등)
- ✅ 타입 정의 완료 (`types/notion.ts` — `Post`, `Block`, `BlockType`)
- ✅ Notion API 호출 레이어 시그니처 정의 (`lib/notion.ts` — 5개 함수가 `미구현` 에러를 throw)
- ✅ next-themes 기반 다크 모드 토글 기초 (`components/ui/theme-toggle.tsx`)
- ⬜ Notion 패키지(`@notionhq/client`) 미설치
- ⬜ `.env.local` 환경 변수 미설정
- ⬜ 실제 데이터 연동 및 비즈니스 로직 전부 미구현

---

## 개발 워크플로우

1. **작업 계획**
   - 기존 코드베이스를 학습하고 현재 상태를 파악
   - 새로운 작업을 포함하도록 `ROADMAP.md` 업데이트
   - 우선순위 작업은 마지막 완료된 작업 다음에 삽입

2. **작업 생성**
   - 기존 코드베이스를 학습하고 현재 상태를 파악
   - `/tasks` 디렉토리에 새 작업 파일 생성 (명명 형식: `XXX-description.md`)
   - 고수준 명세서, 관련 파일, 수락 기준, 구현 단계 포함
   - **API/비즈니스 로직 작업 시 "## 테스트 체크리스트" 섹션 필수 포함 (Playwright MCP 테스트 시나리오 작성)**
   - 마지막 완료 작업을 예시로 참조. 초기 상태 샘플은 `000-sample.md` 참조.

3. **작업 구현**
   - 작업 파일의 명세서를 따라 기능 구현
   - **API 연동 및 비즈니스 로직 구현 시 Playwright MCP로 E2E 테스트 수행 필수**
   - 각 단계 후 작업 파일 내 진행 상황 업데이트, 단계 완료 후 중단하고 추가 지시 대기

4. **로드맵 업데이트**
   - 로드맵에서 완료된 작업을 ✅로 표시

---

## 개발 단계

### Phase 1: 프로젝트 골격 ✅ 완료

> **왜 이 순서인가?**
> 모든 개발의 시작점이다. 라우트 구조, 레이아웃, 타입 시스템, 환경 설정이 확정되지 않으면 이후 단계에서 파일 위치나 타입 정의가 계속 바뀌어 낭비가 발생한다. 뼈대를 먼저 세워야 나머지 살을 붙일 수 있다.

- ✅ **TASK-001: Next.js App Router 프로젝트 초기화**
  - 라우트 placeholder 생성 (`/`, `/posts/[slug]`, `/category/[category]`, `/not-found`)
  - 공통 레이아웃 와이어링 (`app/layout.tsx` → Navbar / main / Footer + Providers)
  - shadcn/ui 컴포넌트 라이브러리 설치
  - next-themes 다크 모드 토글 기초

- ✅ **TASK-002: 타입 시스템 정의**
  - `types/notion.ts` — `Post`, `Block`, `BlockType` 타입 정의
  - `lib/notion.ts` — 5개 함수 시그니처 정의 (구현은 Phase 2에서)

---

### Phase 2: 공통 모듈

> **왜 이 순서인가?**
> 공통 모듈은 이후 모든 기능 페이지에서 import해서 쓰는 레이어다. 데이터 레이어(`lib/notion.ts`)가 없으면 홈, 상세, 카테고리 페이지 어디도 실데이터를 받을 수 없고, 블록 렌더러가 없으면 글 상세 페이지를 만들 수 없다. 기능 구현 전에 이 모듈들이 완성되어 있어야 각 페이지 작업이 독립적으로 진행 가능하다.

- **TASK-003: 환경 설정 및 의존성 설치** - 우선순위
  - `@notionhq/client`, `shiki` 패키지 설치
  - `.env.local`에 `NOTION_API_KEY`, `NOTION_DATABASE_ID` 추가 (서버 전용, `NEXT_PUBLIC_` 금지)
  - 환경 변수 누락 시 명확한 에러 메시지를 출력하는 검증 유틸 작성
  - `.env.example` 작성 및 `.gitignore`에 `.env.local` 포함 확인
  - **완료 기준**: `npm run build` 통과, 환경 변수 미설정 시 명확한 안내 메시지 출력
  - **산출물**: 업데이트된 `package.json`, `.env.example`, 환경 변수 검증 유틸

- **TASK-004: Notion 데이터베이스 구성**
  - `Blog Posts` 데이터베이스 생성 (필드: `Title`/title, `Category`/select, `Tags`/multi_select, `Published`/date, `Status`/select)
  - Notion Integration 생성 후 데이터베이스에 연결(공유) 권한 부여
  - "초안" / "발행됨" 상태값 및 샘플 글 3~5개 작성
  - **완료 기준**: Integration 토큰으로 데이터베이스 쿼리 성공 확인
  - **산출물**: 구성된 Notion 데이터베이스, 데이터베이스 ID

- **TASK-005: `lib/notion.ts` 데이터 레이어 구현**
  - Notion 클라이언트 초기화 및 5개 함수 실제 구현:
    - `getPosts()` — `Status = 발행됨` 필터 + `Published` 내림차순 정렬
    - `getPost(pageId)` — 단일 글 메타데이터
    - `getPostBlocks(pageId)` — 페이지 블록 콘텐츠 (페이지네이션 처리)
    - `getCategories()` — 카테고리 중복 제거 목록
    - `getPostsByCategory(category)` — 카테고리별 필터링
  - Notion API 응답 → `Post` / `Block` 타입 매핑 함수 작성 (slug는 페이지 ID 활용)
  - **테스트 체크리스트** (Playwright MCP)
    - 임시 디버그 라우트에서 `getPosts()` 호출 결과가 화면에 렌더링되는지 확인
    - 발행되지 않은("초안") 글이 결과에 포함되지 않는지 검증
    - 최신순 정렬이 올바른지 확인
    - 환경 변수 누락 시 에러 핸들링 동작 확인
  - **완료 기준**: 5개 함수가 실제 Notion 데이터를 타입 안전하게 반환, Playwright 검증 통과
  - **산출물**: 구현된 `lib/notion.ts`, 매핑 유틸

- **TASK-006: Notion 블록 렌더러 구현**
  - `lib/notionBlockRenderer.ts` (또는 `components/NotionBlocks.tsx`) 작성
  - 지원 블록: 단락, 제목(H1~H3), 불릿/번호 목록, 코드 블록, 인용, 구분선, 이미지
  - `dangerouslySetInnerHTML` 미사용 — 컴포넌트 기반 렌더링으로 XSS 방지
  - 이미지는 `next/image`로 렌더링 (`alt` 필수)
  - shiki로 코드 블록 문법 하이라이팅 적용 (다크/라이트 테마 연동)
  - **완료 기준**: 모든 지원 블록 타입이 시멘틱 HTML로 렌더링, 코드 블록 언어별 강조 표시
  - **산출물**: `lib/notionBlockRenderer.ts`

---

### Phase 3: 핵심 기능

> **왜 이 순서인가?**
> 블로그의 존재 이유는 글을 보여주는 것이다. 글 목록과 글 상세는 독자가 반드시 거치는 경로로, 이 두 페이지가 없으면 나머지 기능(카테고리, 검색)도 의미가 없다. 공통 모듈이 완성된 시점이므로 페이지 레이어만 조립하면 되어 빠르게 동작하는 결과물을 확인할 수 있다.

- **TASK-007: `PostCard` 컴포넌트 구현**
  - `components/PostCard.tsx` 생성 (shadcn `Card` / `Badge` 기반)
  - 표시 항목: 카테고리 배지, 제목, 요약(첫 문단), 태그, 발행일
  - 카드 전체를 `/posts/[slug]`로 연결, 반응형 그리드 셀에 맞는 레이아웃
  - **완료 기준**: 실데이터 Post 객체로 카드가 디자인대로 렌더링
  - **산출물**: `components/PostCard.tsx`

- **TASK-008: 홈 페이지 — 글 목록 그리드 + ISR**
  - `app/page.tsx`를 서버 컴포넌트로 전환, `getPosts()` 호출
  - 반응형 그리드(모바일 1열 / 태블릿 2열 / 데스크톱 3열)로 `PostCard` 렌더링
  - ISR 적용 (`export const revalidate = 60`)
  - 글이 없을 때 빈 상태(empty state) UI 처리
  - **테스트 체크리스트** (Playwright MCP)
    - 홈 접속 시 발행 글 카드가 노출되는지 확인
    - 카드 클릭 시 `/posts/[slug]`로 이동하는지 확인
    - 모바일/태블릿/데스크톱 뷰포트별 그리드 열 수 검증
    - 글이 없을 때 빈 상태 메시지 노출 확인
  - **완료 기준**: 홈에서 실제 Notion 글 목록이 ISR로 표시, E2E 네비게이션 통과
  - **산출물**: 구현된 `app/page.tsx`

- **TASK-009: 글 상세 페이지 + 이전/다음 네비게이션**
  - `app/posts/[slug]/page.tsx`에서 `getPost()` + `getPostBlocks()` 호출
  - 상단에 카테고리 배지, 제목(h1), 태그, 발행일 표시
  - 블록 렌더러로 본문 출력, 하단에 이전 글/다음 글 네비게이션
  - `generateStaticParams` + ISR 적용, 존재하지 않는 slug는 `notFound()`
  - **테스트 체크리스트** (Playwright MCP)
    - 글 카드 → 상세 페이지 이동 후 제목/본문 렌더링 확인
    - 코드 블록 하이라이팅 적용 확인
    - 이전/다음 글 네비게이션 클릭 시 올바른 글로 이동
    - 존재하지 않는 slug 접근 시 404 페이지 노출
  - **완료 기준**: 상세 페이지가 실데이터로 완전 렌더링, E2E 시나리오 통과
  - **산출물**: 구현된 `app/posts/[slug]/page.tsx`

---

### Phase 4: 추가 기능

> **왜 이 순서인가?**
> 카테고리 필터링과 검색은 콘텐츠 탐색을 돕는 부가 기능이다. 핵심 기능(글 목록/상세)이 동작해야 "필터링할 글"이 존재하고, 실데이터로 올바르게 필터링되는지 검증할 수 있다. 또한 헤더 네비게이션은 데이터 레이어(`getCategories()`)에 의존하므로 Phase 2 이후에만 구현 가능하다.

- **TASK-010: 카테고리 페이지 구현**
  - `app/category/[category]/page.tsx`에서 `getPostsByCategory()` 호출
  - 홈과 동일한 `PostCard` 그리드 재사용, 상단에 현재 카테고리명 표시
  - `generateStaticParams`로 카테고리별 정적 생성 + ISR
  - 글이 없는 카테고리 빈 상태 처리
  - **테스트 체크리스트** (Playwright MCP)
    - 카테고리 선택 시 해당 카테고리 글만 표시되는지 검증
    - URL 파라미터(`/category/[slug]`)로 직접 접근 동작 확인
    - 빈 카테고리 안내 메시지 노출 확인
  - **완료 기준**: 카테고리별 필터링이 정확히 동작, E2E 통과
  - **산출물**: 구현된 `app/category/[category]/page.tsx`

- **TASK-011: 헤더 카테고리 네비게이션**
  - `components/layout/navbar.tsx`에 `getCategories()` 기반 카테고리 메뉴 추가
  - 데스크톱은 navigation-menu, 모바일은 sheet로 반응형 메뉴 제공
  - 현재 활성 카테고리 하이라이트
  - **완료 기준**: 헤더에서 모든 카테고리로 이동 가능, 모바일 메뉴 동작
  - **산출물**: 업데이트된 `components/layout/navbar.tsx`

- **TASK-012: 클라이언트 사이드 검색**
  - 검색 입력 컴포넌트 작성 (`'use client'`), 제목/태그 기반 실시간 필터링
  - 헤더 또는 홈 상단에 검색창 배치, shadcn `Input` 활용
  - 검색 결과 없을 때 안내 메시지 표시
  - **테스트 체크리스트** (Playwright MCP)
    - 검색어 입력 시 결과가 실시간으로 필터링되는지 확인
    - 제목 매칭 / 태그 매칭 각각 동작 확인
    - 결과 없을 때 안내 메시지 노출 확인
  - **완료 기준**: 실시간 검색이 제목/태그 기준으로 정확히 동작, E2E 통과
  - **산출물**: 검색 컴포넌트

- **TASK-012-1: 핵심 기능 통합 테스트**
  - Playwright MCP로 전체 사용자 플로우 검증: 홈 → 카드 클릭 → 상세 → 이전/다음 → 카테고리 → 검색
  - 발행/초안 필터, ISR 동작, 404 등 엣지 케이스 검증
  - 에러 핸들링(환경 변수 누락, Notion API 실패) 확인
  - **완료 기준**: 주요 사용자 플로우 및 엣지 케이스 E2E 시나리오 전부 통과
  - **산출물**: E2E 테스트 시나리오 결과 기록

---

### Phase 5: 최적화 및 배포

> **왜 이 순서인가?**
> 최적화는 기능이 완성된 후에 의미가 있다. 존재하지 않는 이미지를 최적화하거나, 없는 페이지의 SEO를 잡을 수 없다. 모든 기능이 동작하는 상태에서 Lighthouse 점수, 반응형 점검, SEO 메타태그를 일괄 정리하는 것이 효율적이며, 이 단계가 끝난 시점이 배포 준비 완료 시점이다.

- **TASK-013: 전체 반응형 레이아웃 점검**
  - 모바일(<768px)/태블릿(768~1024px)/데스크톱(>1024px) 3개 브레이크포인트 점검
  - Header/Footer 포함 모든 페이지 레이아웃 정합성 확인
  - **완료 기준**: 3개 뷰포트 모두 레이아웃 깨짐 없음
  - **산출물**: 반응형 보정 커밋

- **TASK-014: 이미지 최적화 및 폰트**
  - Notion 이미지를 `next/image`로 최적화 (WebP, lazy load), `next.config.ts`에 Notion 이미지 도메인 허용 설정
  - `next/font`로 폰트 로컬 최적화 (이미 Geist 적용됨 — 점검)
  - **완료 기준**: 이미지 lazy load 동작, Lighthouse 성능 점수 90점 이상
  - **산출물**: 업데이트된 `next.config.ts`, 이미지 컴포넌트

- **TASK-015: SEO 메타데이터 및 sitemap**
  - 글 상세 페이지에 `generateMetadata`로 동적 title/description/OG 태그 생성
  - `app/sitemap.ts`로 `sitemap.xml` 자동 생성
  - 시멘틱 태그(article, nav, main, h1~h3) 점검
  - **완료 기준**: 각 글의 OG 태그 동적 생성, `sitemap.xml` 정상 출력
  - **산출물**: `app/sitemap.ts`, `generateMetadata` 구현

- **TASK-016: Vercel 배포**
  - Vercel 프로젝트 연결, 환경 변수(`NOTION_API_KEY`, `NOTION_DATABASE_ID`) 등록
  - 프로덕션 빌드 및 ISR 동작 확인 (발행 → 60초 내 반영)
  - **완료 기준**: 프로덕션 URL에서 블로그 정상 동작, ISR revalidate 확인
  - **산출물**: 배포된 프로덕션 사이트

---

## Post-MVP (추후 고려 기능)

> MVP 완료 후 우선순위에 따라 별도 Task로 분해하여 진행합니다. 각 기능은 독립적이며 병렬 개발이 가능합니다.

- **댓글**: giscus 또는 utterances 연동 (글 상세 페이지 하단)
- **다크 모드**: next-themes 기반 토글 완성 — 스캐폴드(`components/ui/theme-toggle.tsx`)가 이미 존재하므로 헤더 노출 및 블록/하이라이팅 테마 연동만 마무리
- **RSS 피드**: `app/feed.xml/route.ts` 엔드포인트로 RSS 제공
- **OG 이미지 자동 생성**: `@vercel/og`로 글별 OG 이미지 동적 생성
- **조회수 카운터**: Vercel KV 또는 Supabase 연동 (서버 액션 + Playwright MCP 검증)
- **태그 클라우드**: 태그별 글 수 시각화 컴포넌트
- **목차(TOC)**: 글 상세 페이지 우측 고정 목차, 스크롤 위치 하이라이트

---

## 진행 상황 추적

| Phase | 상태 | Task 범위 |
|-------|------|-----------|
| Phase 1: 프로젝트 골격 | ✅ 완료 (starter-cleaner) | TASK-001 ~ TASK-002 |
| Phase 2: 공통 모듈 | ⬜ 진행 예정 (우선순위) | TASK-003 ~ TASK-006 |
| Phase 3: 핵심 기능 | ⬜ 대기 | TASK-007 ~ TASK-009 |
| Phase 4: 추가 기능 | ⬜ 대기 | TASK-010 ~ TASK-012-1 |
| Phase 5: 최적화 및 배포 | ⬜ 대기 | TASK-013 ~ TASK-016 |
| Post-MVP | ⬜ 백로그 | 별도 분해 |
