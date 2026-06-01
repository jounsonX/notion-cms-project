import Link from "next/link"

// TODO: Phase 4 — 카테고리 목록과 검색 기능 추가
export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-4xl items-center justify-between px-4 sm:px-6">
        {/* 사이트 로고 */}
        <Link
          href="/"
          className="font-bold text-foreground hover:text-foreground/80 transition-colors"
        >
          개인 개발 블로그
        </Link>

        {/* 네비게이션 (카테고리 추가 예정) */}
        <nav className="flex items-center gap-1">
          <Link
            href="/"
            className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
          >
            홈
          </Link>
        </nav>
      </div>
    </header>
  )
}
