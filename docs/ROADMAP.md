# 개인 개발 블로그 개발 로드맵 (고도화)

Notion으로 글쓰기에만 집중하는 MVP를 넘어, **운영자가 글을 한눈에 관리하고 독자가 더 쾌적하게 읽을 수 있는** 블로그로 고도화한다.

## 개요

개인 개발 블로그는 **개발 지식을 공유하려는 개발자 본인과 기술 블로그 독자**를 위한 **Notion 기반 무코드 콘텐츠 발행 경험**입니다. MVP(Phase 1~5, TASK-001 ~ TASK-016)가 완료되어 다음 기능이 프로덕션에서 동작 중입니다.

- **Notion CMS 연동**: Notion에서 글을 쓰고 상태를 "발행됨"으로 바꾸면 ISR로 자동 반영
- **글 목록/상세 조회**: 발행 글 그리드 + Notion 블록 JSX 렌더링 상세 페이지
- **카테고리 필터링 & 검색**: 카테고리별 모음 + 제목/태그 실시간 검색
- **반응형 & SEO 최적화**: 3단계 반응형, `generateMetadata` / `sitemap.xml`

이번 고도화의 목표는 다음 두 가지입니다.

- **운영 효율 향상 (관리자 기능)**: `/admin` 전용 레이아웃에서 전체 글(초안 포함)을 테이블로 관리하고 Notion으로 바로 이동
- **읽기 경험 향상 (다크모드 완성)**: 헤더 토글 · 시스템 테마 자동 감지 · shiki 코드 블록 테마 연동 · 전 페이지 다크모드 점검

### 기술 스택 (현재 프로젝트)

| 영역 | 기술 |
|------|------|
| Framework | Next.js 15.5.3 (App Router, ISR, 서버 컴포넌트) |
| Language | TypeScript 5 (strict) |
| CMS | Notion API (`@notionhq/client`) |
| Styling | Tailwind CSS 4 |
| UI | shadcn/ui (new-york style) + Lucide React |
| 코드 하이라이팅 | shiki |
| 테마 | next-themes (스캐폴드 적용됨) |
| 배포 | Vercel |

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

## MVP 완료 현황

> 상세 내역은 `docs/roadmaps/ROADMAP_v1.md` 참조. MVP는 Phase 1~5(TASK-001 ~ TASK-016)가 모두 완료되어 Vercel에 배포된 상태입니다.

| Phase | 상태 | Task 범위 | 핵심 산출물 |
|-------|------|-----------|-------------|
| Phase 1: 프로젝트 골격 | ✅ 완료 | TASK-001 ~ TASK-002 | 라우트/레이아웃 골격, `types/notion.ts`, `lib/notion.ts` 시그니처 |
| Phase 2: 공통 모듈 | ✅ 완료 | TASK-003 ~ TASK-006 | 환경 설정, Notion DB 구성, `lib/notion.ts` 구현, `NotionBlocks` 렌더러(shiki) |
| Phase 3: 핵심 기능 | ✅ 완료 | TASK-007 ~ TASK-009 | `PostCard`, 홈 그리드 + ISR, 글 상세 + 이전/다음 |
| Phase 4: 추가 기능 | ✅ 완료 | TASK-010 ~ TASK-012-1 | 카테고리 페이지, 헤더 네비, 검색, 통합 테스트 |
| Phase 5: 최적화 및 배포 | ✅ 완료 | TASK-013 ~ TASK-016 | 반응형 점검, 이미지/폰트 최적화, SEO/sitemap, Vercel 배포 |

**고도화 시작점 기준 코드베이스 현황 (참고)**

- ✅ `components/ui/theme-toggle.tsx` — next-themes 기반 토글 컴포넌트가 헤더(`navbar.tsx`)에 이미 배치됨
- ✅ `components/providers.tsx` — `ThemeProvider`(`attribute="class"`, `defaultTheme="system"`, `enableSystem`) 적용됨
- ✅ `components/NotionBlocks.tsx` — shiki가 `github-light` / `github-dark` 듀얼 테마로 코드 블록 출력
- ⬜ 전 페이지 다크모드 스타일 정합성 미점검, 코드 블록 테마 전환 동작 미검증
- ⬜ `/admin` 관리자 레이아웃 및 글 목록 관리 페이지 미존재

> **고도화 방향 메모**: 다크모드는 기초 와이어링이 끝나 있으므로 TASK-021은 "처음부터 구축"이 아닌 **노출/연동/검증 완성**에 초점을 둡니다.

---

## 고도화 개발 단계

> **구조 우선 접근법**: 관리자 영역도 (1) 레이아웃·라우트 골격 → (2) UI(더미 데이터) → (3) 실제 Notion 데이터 연동 순서로 진행하여, 초기에 전체 플로우를 체험하고 변경 영향도를 최소화합니다.

### Phase 6: 관리자 기능

> **왜 이 순서인가?**
> 운영자가 매번 Notion을 직접 열지 않고도 전체 글(초안 포함)의 상태를 한 화면에서 파악할 수 있어야 운영 효율이 오른다. 관리자 영역은 독자용 영역과 라우트·레이아웃이 분리되므로 독립적으로 개발 가능하며, 기존 `lib/notion.ts` 데이터 레이어를 재사용해 빠르게 구축할 수 있다.

- **TASK-017: 관리자 레이아웃 및 라우트 골격** - 우선순위
  - `app/admin/layout.tsx` 생성 — 독자용 `Navbar`/`Footer`와 분리된 관리자 전용 레이아웃
  - 좌측 사이드바 네비게이션 골격 구현 (대시보드 / 글 목록 등 메뉴 항목 placeholder)
  - `app/admin/page.tsx`(대시보드) 및 `app/admin/posts/page.tsx`(글 목록) 빈 껍데기 생성
  - 사이드바는 데스크톱 고정, 모바일은 `sheet` 기반 토글로 반응형 처리
  - **완료 기준**: `/admin` 접속 시 사이드바 포함 레이아웃이 렌더링되고 각 메뉴로 라우팅 가능
  - **산출물**: `app/admin/layout.tsx`, `app/admin/page.tsx`, `app/admin/posts/page.tsx`, 사이드바 컴포넌트

- **TASK-018: 관리자 글 목록 테이블 UI (더미 데이터)**
  - `components/admin/PostsTable.tsx` 구현 — shadcn `Table` 기반 글 목록 테이블
  - 컬럼: 제목 / 카테고리 / 태그 / 발행일 / 상태(초안·발행됨 배지)
  - 초안/발행됨 필터링 UI (`Tabs` 또는 `Select`) + 각 행에 "Notion에서 열기" 링크 버튼 placeholder
  - 하드코딩된 더미 데이터로 전체 레이아웃·반응형·빈 상태 UI 완성
  - **완료 기준**: 더미 데이터로 테이블·필터·상태 배지가 디자인대로 렌더링, 모바일에서 가로 스크롤/카드형 대응
  - **산출물**: `components/admin/PostsTable.tsx`, 상태 배지/필터 컴포넌트

- **TASK-019: 관리자 데이터 레이어 — 전체 글(초안 포함) 조회**
  - `lib/notion.ts`에 `getAllPosts()` 추가 — `Status` 필터 없이 초안·발행됨 전부 조회, 상태 필드 포함
  - 각 글의 Notion 페이지 URL(`https://notion.so/{pageId}`) 생성 유틸 작성
  - 관리자 페이지는 `revalidate = 0`(혹은 `dynamic = "force-dynamic"`)으로 항상 최신 상태 반영
  - 더미 데이터를 실제 `getAllPosts()` 호출로 교체
  - **테스트 체크리스트** (Playwright MCP)
    - `/admin/posts` 접속 시 발행됨 + 초안 글이 모두 테이블에 노출되는지 확인
    - 초안/발행됨 필터 전환 시 해당 상태 글만 표시되는지 검증
    - "Notion에서 열기" 링크의 href가 올바른 페이지 URL인지 확인 (새 탭 열림)
    - 상태 배지(초안/발행됨)가 데이터와 일치하는지 확인
    - 글이 없을 때 빈 상태 메시지 노출 확인
  - **완료 기준**: 실제 Notion 전체 글이 타입 안전하게 테이블에 표시, Playwright 검증 통과
  - **산출물**: `lib/notion.ts`(`getAllPosts` 추가), Notion URL 유틸

- **TASK-020: 관리자 접근 보호 (환경 변수 기반 패스워드)**
  - 별도 인증 시스템 없이 `ADMIN_PASSWORD` 환경 변수 기반 간단 보호 적용
  - `middleware.ts`로 `/admin/*` 경로 보호 — 쿠키 미보유 시 `/admin/login`으로 리다이렉트
  - `app/admin/login/page.tsx` + 패스워드 검증 Server Action → 성공 시 `httpOnly` 세션 쿠키 발급
  - `.env.example`에 `ADMIN_PASSWORD` 추가, 비밀번호 평문 노출/`NEXT_PUBLIC_` 사용 금지
  - **테스트 체크리스트** (Playwright MCP)
    - 미인증 상태에서 `/admin/posts` 직접 접근 시 로그인 페이지로 리다이렉트되는지 확인
    - 틀린 비밀번호 입력 시 에러 메시지 노출, 인증 실패 처리 확인
    - 올바른 비밀번호 입력 시 관리자 페이지 진입 및 쿠키 발급 확인
    - 쿠키 보유 상태에서 재접속 시 로그인 없이 통과하는지 확인
  - **완료 기준**: 인증 없이는 관리자 영역 접근 불가, 인증 후 정상 접근, E2E 통과
  - **산출물**: `middleware.ts`, `app/admin/login/page.tsx`, 인증 Server Action, 업데이트된 `.env.example`

### Phase 7: 사용자 경험 향상

> **왜 이 순서인가?**
> 다크모드는 next-themes 기초 와이어링(`ThemeProvider`·헤더 토글·shiki 듀얼 테마)이 이미 적용되어 있어, 남은 작업은 **연동 마무리와 전 페이지 검증**이다. 관리자 영역(Phase 6)이 추가되어 점검 대상 페이지가 늘어났으므로, 관리자 기능 완료 후 다크모드를 일괄 점검하는 것이 중복을 최소화한다.

- **TASK-021: 다크모드 완성 및 전 페이지 점검**
  - 헤더 `theme-toggle.tsx` 노출 상태 및 토글 동작 최종 확인 (이미 배치됨 → 점검)
  - 시스템 테마 자동 감지 동작 확인 (`enableSystem`, `defaultTheme="system"`)
  - 로컬 스토리지 테마 설정 저장/복원 확인 (next-themes 기본 동작 검증, 새로고침 시 깜빡임 방지)
  - shiki 코드 블록 `.shiki-themes` 다크/라이트 CSS 변수 전환 연동 마무리 (`html.dark` 기준 색상 스위칭)
  - 전 페이지 다크모드 스타일 점검: 홈 / 글 상세 / 카테고리 / 검색 / 404 / **관리자(레이아웃·테이블·로그인)**
  - 하드코딩된 색상 → `bg-background`/`text-foreground` 등 시멘틱 토큰으로 교체, 대비(접근성) 확인
  - **테스트 체크리스트** (Playwright MCP)
    - 토글 클릭 시 라이트 ↔ 다크 전환 및 `html.dark` 클래스 토글 확인
    - `emulateMedia`로 시스템 다크 모드 시 자동 다크 적용 확인
    - 다크 모드에서 글 상세 코드 블록이 `github-dark` 테마로 표시되는지 확인
    - 테마 전환 후 새로고침 시 설정 유지(로컬 스토리지) 확인
    - 관리자 테이블/배지/로그인 폼이 다크 모드에서 가독성 있게 표시되는지 확인
    - 전 페이지 스크린샷 비교로 다크 모드 스타일 깨짐 없음 확인
  - **완료 기준**: 모든 페이지(독자용 + 관리자)가 다크/라이트에서 정상 표시, 코드 블록 테마 연동 완료, E2E 통과
  - **산출물**: 점검·보정된 페이지/컴포넌트, 다크모드 CSS 토큰 정리 커밋

---

## Post-MVP (추후 고려 기능)

> 고도화(Phase 6~7) 완료 후 우선순위에 따라 별도 Task로 분해하여 진행합니다. 각 기능은 독립적이며 병렬 개발이 가능합니다.

- **댓글**: giscus 또는 utterances 연동 (글 상세 페이지 하단)
- **RSS 피드**: `app/feed.xml/route.ts` 엔드포인트로 RSS 제공
- **OG 이미지 자동 생성**: `@vercel/og`로 글별 OG 이미지 동적 생성
- **조회수 카운터**: Vercel KV 또는 Supabase 연동 (서버 액션 + Playwright MCP 검증)
- **태그 클라우드**: 태그별 글 수 시각화 컴포넌트
- **목차(TOC)**: 글 상세 페이지 우측 고정 목차, 스크롤 위치 하이라이트
- **관리자 대시보드 통계**: 글 수/카테고리 분포/최근 발행 등 요약 위젯 (Phase 6 사이드바 대시보드 확장)

---

## 진행 상황 추적

| Phase | 상태 | Task 범위 |
|-------|------|-----------|
| Phase 1: 프로젝트 골격 | ✅ 완료 | TASK-001 ~ TASK-002 |
| Phase 2: 공통 모듈 | ✅ 완료 | TASK-003 ~ TASK-006 |
| Phase 3: 핵심 기능 | ✅ 완료 | TASK-007 ~ TASK-009 |
| Phase 4: 추가 기능 | ✅ 완료 | TASK-010 ~ TASK-012-1 |
| Phase 5: 최적화 및 배포 | ✅ 완료 | TASK-013 ~ TASK-016 |
| Phase 6: 관리자 기능 | ⬜ 진행 예정 (우선순위) | TASK-017 ~ TASK-020 |
| Phase 7: 사용자 경험 향상 | ⬜ 대기 | TASK-021 |
| Post-MVP | ⬜ 백로그 | 별도 분해 |
