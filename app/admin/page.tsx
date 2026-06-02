import type { Metadata } from "next"

export const metadata: Metadata = { title: "대시보드 | 관리자" }

export default function AdminDashboardPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold tracking-tight">대시보드</h1>
      <p className="mt-2 text-muted-foreground">관리자 대시보드입니다.</p>
    </div>
  )
}
