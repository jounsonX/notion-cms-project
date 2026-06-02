import Link from "next/link"
import { headers } from "next/headers"
import { getCategories } from "@/lib/notion"
import { MobileMenu } from "@/components/layout/mobile-menu"
import { ThemeToggle } from "@/components/ui/theme-toggle"
import { cn } from "@/lib/utils"

export async function Navbar() {
  const categories = await getCategories()

  // 현재 경로는 서버에서 headers()로 읽음
  const headersList = await headers()
  const pathname = headersList.get("x-pathname") ?? ""

  const isActive = (href: string) => pathname === href

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* 로고 */}
        <Link
          href="/"
          className="font-bold text-foreground transition-colors hover:text-foreground/80"
        >
          개인 개발 블로그
        </Link>

        {/* 데스크톱 네비게이션 */}
        <nav className="hidden items-center gap-1 md:flex">
          <Link
            href="/"
            className={cn(
              "rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground",
              isActive("/") ? "bg-accent text-accent-foreground" : "text-muted-foreground"
            )}
          >
            전체 글
          </Link>
          {categories.map((cat) => {
            const href = `/category/${encodeURIComponent(cat)}`
            return (
              <Link
                key={cat}
                href={href}
                className={cn(
                  "rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground",
                  isActive(href) ? "bg-accent text-accent-foreground" : "text-muted-foreground"
                )}
              >
                {cat}
              </Link>
            )
          })}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          {/* 모바일 햄버거 메뉴 */}
          <MobileMenu categories={categories} />
        </div>
      </div>
    </header>
  )
}
