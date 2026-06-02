"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState } from "react"
import { LayoutDashboard, FileText, Menu, LogOut } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { ThemeToggle } from "@/components/ui/theme-toggle"
import { logoutAction } from "@/app/admin/actions"

const navItems = [
  { href: "/admin", label: "대시보드", icon: LayoutDashboard, exact: true },
  { href: "/admin/posts", label: "글 목록", icon: FileText, exact: false },
]

function NavLinks({ onClick }: { onClick?: () => void }) {
  const pathname = usePathname()

  return (
    <nav className="flex flex-col gap-1 px-3">
      {navItems.map(({ href, label, icon: Icon, exact }) => {
        const isActive = exact ? pathname === href : pathname.startsWith(href)
        return (
          <Link
            key={href}
            href={href}
            onClick={onClick}
            className={cn(
              "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
              isActive
                ? "bg-accent text-accent-foreground"
                : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
            )}
          >
            <Icon className="h-4 w-4 shrink-0" />
            {label}
          </Link>
        )
      })}
    </nav>
  )
}

function SidebarHeader() {
  return (
    <div className="flex h-16 items-center border-b border-border px-6">
      <span className="font-semibold text-foreground">관리자</span>
    </div>
  )
}

function SidebarFooter() {
  return (
    <div className="border-t border-border p-3 flex flex-col gap-1">
      <div className="flex items-center gap-3 px-3 py-2">
        <span className="text-sm font-medium text-muted-foreground flex-1">테마</span>
        <ThemeToggle />
      </div>
      <form action={logoutAction}>
        <button
          type="submit"
          className="flex w-full items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
        >
          <LogOut className="h-4 w-4 shrink-0" />
          로그아웃
        </button>
      </form>
    </div>
  )
}

// 데스크톱 고정 사이드바
export function AdminSidebar() {
  return (
    <>
      {/* 데스크톱: 고정 사이드바 */}
      <aside className="hidden w-60 shrink-0 flex-col border-r border-border bg-background md:flex">
        <SidebarHeader />
        <div className="flex-1 overflow-y-auto py-4">
          <NavLinks />
        </div>
        <SidebarFooter />
      </aside>

      {/* 모바일: Sheet 토글 */}
      <MobileSidebar />
    </>
  )
}

function MobileSidebar() {
  const [open, setOpen] = useState(false)

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="fixed left-4 top-4 z-50 md:hidden"
          aria-label="메뉴 열기"
        >
          <Menu className="h-5 w-5" />
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="w-60 p-0">
        <SidebarHeader />
        <div className="flex-1 overflow-y-auto py-4">
          <NavLinks onClick={() => setOpen(false)} />
        </div>
        <SidebarFooter />
      </SheetContent>
    </Sheet>
  )
}
