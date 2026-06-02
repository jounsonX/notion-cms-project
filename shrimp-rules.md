# Development Guidelines

## Project Overview

- **프로젝트명**: Notion CMS Blog
- **목적**: Notion을 CMS로 활용한 개인 기술 블로그 (`Status = 발행됨` 글만 노출)
- **스택**: Next.js 16.2.6 (App Router) + React 19 + TypeScript 5 strict + Tailwind CSS 4 + shadcn/ui
- **배포**: Vercel (ISR revalidate 60초)
- **현재 상태**: Phase 1 완료 — 골격만 존재, Notion API 미연동

---

## Directory Structure

```
app/
  layout.tsx                  # 전역 레이아웃 (Navbar + main + Footer + Providers)
  page.tsx                    # 홈 — 글 목록 그리드
  globals.css                 # Tailwind v4 import + CSS 변수
  not-found.tsx               # 글로벌 404
  posts/[slug]/page.tsx       # 글 상세
  category/[category]/page.tsx # 카테고리 글 목록

components/
  layout/navbar.tsx           # 헤더 (카테고리 메뉴 + 검색)
  layout/footer.tsx           # 푸터
  providers.tsx               # ThemeProvider (클라이언트)
  ui/                         # shadcn/ui 컴포넌트 (수동 수정 금지)
  PostCard.tsx                # 글 카드 컴포넌트 (생성 예정)
  NotionBlocks.tsx            # Notion 블록 렌더러 (생성 예정)

lib/
  notion.ts                   # Notion API 호출 레이어 (5개 함수)
  utils.ts                    # cn() 유틸

types/
  notion.ts                   # Post, Block, BlockType 타입

tasks/                        # 작업 명세 파일 (XXX-description.md)
```

---

## Next.js 16 App Router Rules

### Dynamic Route Params

- `params`는 반드시 `await` 해야 한다 — Promise 타입

```typescript
// ✅ 올바름
interface Props { params: Promise<{ slug: string }> }
export default async function Page({ params }: Props) {
  const { slug } = await params
}

// ❌ 금지
export default function Page({ params }: { params: { slug: string } }) {
  const { slug } = params  // Next.js 16에서 오류
}
```

### Server vs Client Components

- 기본은 서버 컴포넌트 — `async/await`, `lib/notion.ts` 함수 직접 호출 가능
- 클라이언트 컴포넌트는 파일 최상단에 `"use client"` 명시 필수
- 검색 입력, 테마 토글 등 브라우저 API/훅 사용 시만 `"use client"` 적용
- `components/providers.tsx`는 이미 `"use client"` — ThemeProvider 포함

### ISR 설정

- 데이터 fetch가 있는 모든 페이지에 적용

```typescript
export const revalidate = 60  // 파일 최상단에 선언
```

### generateStaticParams

- `/posts/[slug]`, `/category/[category]` 페이지에 반드시 구현
- 존재하지 않는 경로는 `notFound()` 호출

### Metadata

- `app/layout.tsx`에 기본 metadata 이미 정의됨
- 글 상세 페이지는 `generateMetadata` async 함수로 동적 생성

---

## Notion API Layer Rules

### lib/notion.ts 수정 규칙

- 5개 함수 시그니처는 고정 — 반환 타입 변경 금지
- Notion 클라이언트는 `lib/notion.ts` 내에서만 초기화
- 환경 변수 접근은 이 파일 내에서만 수행

```typescript
// 함수 시그니처 (변경 금지)
getPosts(): Promise<Post[]>
getPost(pageId: string): Promise<Post>
getPostBlocks(pageId: string): Promise<Block[]>
getCategories(): Promise<string[]>
getPostsByCategory(category: string): Promise<Post[]>
```

- `getPosts()`는 반드시 `Status = 발행됨` 필터 적용
- `getPostBlocks()`는 Notion API 페이지네이션(`has_more`) 처리 필수
- `slug`는 Notion 페이지 ID를 그대로 사용 (`Post.id === Post.slug`)

### Notion API 응답 매핑

- Notion API 원본 타입(`@notionhq/client`)을 `types/notion.ts`의 `Post`/`Block`으로 변환
- 매핑 함수는 `lib/notion.ts` 내 private 함수로 작성 (export 금지)

---

## Type System Rules

### types/notion.ts 수정 규칙

- `Post`, `Block`, `BlockType` 타입은 PRD 명세와 일치 유지
- 새 필드 추가 시 `Post` 인터페이스에 optional(`?`)로 추가
- `BlockType` union에 새 블록 타입 추가 시 `NotionBlocks.tsx`도 동시 업데이트

```typescript
// 현재 Post 타입 (변경 시 lib/notion.ts 매핑 함수도 동시 수정)
interface Post {
  id: string; title: string; category: string; tags: string[];
  publishedAt: string; status: "draft" | "published"; slug: string;
}
```

---

## Component Rules

### PostCard 컴포넌트

- 위치: `components/PostCard.tsx`
- shadcn `Card`, `Badge` 컴포넌트 기반
- 카드 전체를 `<Link href={/posts/${post.slug}}>` 로 감싸기
- `Post` 타입 props 사용

### NotionBlocks 컴포넌트

- 위치: `components/NotionBlocks.tsx` 또는 `lib/notionBlockRenderer.ts`
- `dangerouslySetInnerHTML` **절대 사용 금지** — 컴포넌트 기반 렌더링만 허용
- 이미지는 반드시 `next/image` 사용, `alt` 속성 필수
- 미지원 블록 타입은 렌더링 없이 skip (에러 throw 금지)

### shadcn/ui 컴포넌트

- `components/ui/` 파일 직접 수정 금지
- 새 컴포넌트 추가: `npx shadcn@latest add <component>`
- import 경로: `@/components/ui/<name>`

### Navbar 수정 규칙

- `components/layout/navbar.tsx` 수정 시 모바일/데스크톱 모두 확인
- 데스크톱: `NavigationMenu` (shadcn), 모바일: `Sheet` (shadcn)
- 카테고리 목록은 서버에서 `getCategories()` 호출로 주입 (클라이언트 fetch 금지)

---

## Styling Rules

### Tailwind CSS v4

```css
/* ✅ v4 문법 (app/globals.css) */
@import "tailwindcss";

/* ❌ v3 문법 금지 */
@tailwind base;
@tailwind components;
@tailwind utilities;
```

- CSS 변수는 `app/globals.css`의 `:root` / `.dark` 블록에서만 정의
- 커스텀 색상은 Tailwind 설정 파일 대신 CSS 변수로 관리
- 반응형 브레이크포인트: `sm`(≥640px), `md`(≥768px), `lg`(≥1024px)
- 레이아웃 최대 너비: `max-w-4xl mx-auto px-4 sm:px-6`

### 다크 모드

- `ThemeProvider`가 `class` attribute 방식으로 동작
- 다크 모드 스타일: `dark:` prefix 사용
- `theme-toggle.tsx` 이미 구현됨 — Navbar에 노출만 하면 됨

---

## Environment Variables

- `NOTION_API_KEY` — 서버 전용, `lib/notion.ts`에서만 접근
- `NOTION_DATABASE_ID` — 서버 전용, `lib/notion.ts`에서만 접근
- **`NEXT_PUBLIC_` 접두사 절대 금지** — 클라이언트에 Notion API 키 노출 방지
- 환경 변수 누락 시 `throw new Error("환경 변수 NOTION_API_KEY가 설정되지 않았습니다")` 형식으로 명확한 에러 출력
- `.env.local`은 `.gitignore`에 포함 확인 필수, `.env.example`에 키 이름만 기록

---

## Task File Rules

- 새 작업 시 `tasks/XXX-description.md` 파일 생성 (예: `tasks/003-notion-setup.md`)
- 작업 파일 필수 섹션: 목표, 관련 파일, 수락 기준, 구현 단계
- API/비즈니스 로직 작업은 "## 테스트 체크리스트" 섹션 필수 (Playwright MCP 시나리오)
- 각 단계 완료 후 작업 파일 내 진행 상황 업데이트
- 완료된 작업은 `docs/ROADMAP.md`에서 ✅로 표시

---

## Multi-File Coordination

| 이 파일을 수정할 때 | 함께 수정해야 할 파일 |
|---|---|
| `types/notion.ts` (`Post` 필드 추가) | `lib/notion.ts` (매핑 함수) |
| `types/notion.ts` (`BlockType` 추가) | `components/NotionBlocks.tsx` |
| `lib/notion.ts` (함수 시그니처 변경) | 해당 함수를 호출하는 모든 페이지 |
| `app/globals.css` (CSS 변수 변경) | 다크 모드 `.dark` 블록도 동시 업데이트 |
| `docs/ROADMAP.md` (태스크 완료) | `tasks/XXX-description.md` (상태 업데이트) |

---

## Coding Style Rules

### TypeScript Strict Mode

- `tsconfig.json`에 `"strict": true` 유지 — 절대 비활성화 금지
- `any` 타입 사용 금지 — `unknown` + 타입 가드 또는 명시적 타입으로 대체
- 함수 반환 타입 명시 필수 (React 컴포넌트 제외 — 추론 허용)
- Non-null assertion(`!`) 사용 금지 — 옵셔널 체이닝(`?.`) 또는 조건 분기 사용
- `as` 타입 단언은 외부 API 응답 매핑 시에만 허용, 남용 금지

```typescript
// ✅ 올바름
function getTitle(post: Post): string {
  return post.title ?? "제목 없음"
}

// ❌ 금지
function getTitle(post: any) {
  return post.title!
}
```

### ESLint 규칙 준수

- 설정: `eslint.config.mjs` — `eslint-config-next/core-web-vitals` + `eslint-config-next/typescript`
- 코드 작성 후 `npm run lint` 통과 필수
- `// eslint-disable` 주석 사용 금지
- React hooks 의존성 배열 경고 무시 금지 (`exhaustive-deps` 준수)

### 네이밍 컨벤션

| 대상 | 규칙 | 예시 |
|---|---|---|
| 컴포넌트 | PascalCase | `PostCard`, `NotionBlocks` |
| 함수/변수 | camelCase | `getPosts`, `postList` |
| 상수 | UPPER_SNAKE_CASE | `REVALIDATE_SECONDS` |
| 타입/인터페이스 | PascalCase | `Post`, `BlockType` |
| 파일명 (컴포넌트) | kebab-case | `post-card.tsx` → 또는 PascalCase — 기존 패턴(`PostCard.tsx`) 유지 |
| 파일명 (라이브러리) | camelCase | `notion.ts`, `utils.ts` |

### 코드 구조 규칙

- 파일 최상단 순서: `"use client"` → imports → 타입 → 상수 → 컴포넌트/함수
- import 순서: React/Next.js → 외부 라이브러리 → 내부(`@/`) → 상대 경로
- 컴포넌트 props 타입은 `interface Props` 이름으로 컴포넌트 바로 위에 정의
- 빈 줄 규칙: 섹션(import/타입/컴포넌트) 사이 1줄, 함수 내부 로직 블록 사이 1줄

```typescript
// ✅ 올바른 컴포넌트 구조
import { Post } from "@/types/notion"
import { Card } from "@/components/ui/card"

interface Props {
  post: Post
}

export function PostCard({ post }: Props) {
  return <Card>...</Card>
}
```

### 주석 규칙

- 주석은 한국어로 작성
- WHY가 명확하지 않은 코드에만 주석 추가 (WHAT 설명 주석 금지)
- TODO 형식: `// TODO: Phase N — 설명`

---

## Prohibited Actions

- `dangerouslySetInnerHTML` 사용 — XSS 위험
- `NEXT_PUBLIC_NOTION_*` 환경 변수 생성 — 보안 위반
- `components/ui/` 파일 직접 편집 — shadcn CLI 사용
- Dynamic route `params` await 없이 직접 접근 — Next.js 16 오류
- Notion 클라이언트를 `lib/notion.ts` 외부에서 초기화 — 중복/보안 위반
- `app/layout.tsx`의 `<Navbar>`, `<Footer>`, `<Providers>` 제거 — 전역 레이아웃 파괴
- `types/notion.ts`의 `Post.status` 값을 `"발행됨"/"초안"` 한글로 변경 — 타입 불일치 (`"published"/"draft"` 유지)
- 새 shadcn 컴포넌트를 `components/ui/` 외부 경로에 생성 — 경로 불일치
