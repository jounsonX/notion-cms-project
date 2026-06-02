import type { Metadata } from "next"
import { getAllPosts } from "@/lib/notion"
import { PostsTable } from "@/components/admin/PostsTable"

export const dynamic = "force-dynamic"

export const metadata: Metadata = { title: "글 목록 | 관리자" }

export default async function AdminPostsPage() {
  const posts = await getAllPosts()

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">글 목록</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Notion 데이터베이스의 전체 글 목록입니다 (초안 포함).
        </p>
      </div>
      <PostsTable posts={posts} />
    </div>
  )
}
