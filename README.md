# 개인 개발 블로그

Notion을 CMS로 활용한 개인 기술 블로그입니다. Notion에서 글을 작성하고 상태를 "발행됨"으로 변경하면 블로그에 자동으로 반영됩니다.

## 기술 스택

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **CMS**: Notion API (`@notionhq/client`)
- **Styling**: Tailwind CSS 4, shadcn/ui
- **Icons**: Lucide React
- **Deployment**: Vercel

## 주요 기능

- Notion 데이터베이스 기반 블로그 글 관리
- 글 목록 및 상세 페이지
- 카테고리별 필터링
- 키워드 검색
- 반응형 디자인 (모바일 / 태블릿 / 데스크톱)
- ISR(Incremental Static Regeneration)으로 60초마다 자동 갱신

## 시작하기

### 1. 의존성 설치

```bash
npm install
```

### 2. 환경 변수 설정

`.env.local` 파일을 생성하고 아래 값을 입력합니다.

```env
NOTION_API_KEY=secret_xxxxxxxxxxxx
NOTION_DATABASE_ID=xxxxxxxxxxxxxxxxxxxxxxxxxxxx
```

- `NOTION_API_KEY`: [Notion Integrations](https://www.notion.so/my-integrations)에서 발급
- `NOTION_DATABASE_ID`: 연동할 Notion 데이터베이스 URL에서 추출

### 3. Notion 데이터베이스 구조

데이터베이스에 아래 필드를 추가합니다.

| 필드명 | 타입 | 설명 |
|--------|------|------|
| `Title` | title | 글 제목 |
| `Category` | select | 카테고리 |
| `Tags` | multi_select | 태그 |
| `Published` | date | 발행일 |
| `Status` | select | `초안` / `발행됨` |

### 4. 개발 서버 실행

```bash
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000)을 열어 확인합니다.

## 프로젝트 구조

```
notion-cms-project/
├── app/
│   ├── page.tsx              # 홈 (글 목록)
│   ├── posts/[slug]/
│   │   └── page.tsx          # 글 상세
│   └── category/[category]/
│       └── page.tsx          # 카테고리별 목록
├── components/               # 공통 UI 컴포넌트
├── lib/
│   └── notion.ts             # Notion API 호출 레이어
├── docs/
│   └── PRD.md                # 제품 요구사항 문서
└── public/
```

## 배포

Vercel에 배포하는 경우 환경 변수(`NOTION_API_KEY`, `NOTION_DATABASE_ID`)를 Vercel 대시보드에서 설정합니다.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

## 문서

- [PRD (제품 요구사항 문서)](./docs/PRD.md)
