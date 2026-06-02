"use client"

import { useState } from "react"
import Link from "next/link"
import { ExternalLink } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import type { Post } from "@/types/notion"

interface PostsTableProps {
  posts: Post[]
}

type FilterTab = "all" | "published" | "draft"

function formatDate(dateStr: string): string {
  if (!dateStr) return "-"
  return new Date(dateStr).toLocaleDateString("ko-KR", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  })
}

export function PostsTable({ posts }: PostsTableProps) {
  const [tab, setTab] = useState<FilterTab>("all")

  const filtered = posts.filter((p) => {
    if (tab === "published") return p.status === "published"
    if (tab === "draft") return p.status === "draft"
    return true
  })

  return (
    <div className="space-y-4">
      <Tabs value={tab} onValueChange={(v) => setTab(v as FilterTab)}>
        <TabsList>
          <TabsTrigger value="all">전체 ({posts.length})</TabsTrigger>
          <TabsTrigger value="published">
            발행됨 ({posts.filter((p) => p.status === "published").length})
          </TabsTrigger>
          <TabsTrigger value="draft">
            초안 ({posts.filter((p) => p.status === "draft").length})
          </TabsTrigger>
        </TabsList>
      </Tabs>

      <div className="overflow-x-auto rounded-md border border-border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="min-w-[200px]">제목</TableHead>
              <TableHead className="w-[120px]">카테고리</TableHead>
              <TableHead className="min-w-[150px]">태그</TableHead>
              <TableHead className="w-[120px]">발행일</TableHead>
              <TableHead className="w-[90px]">상태</TableHead>
              <TableHead className="w-[80px] text-center">Notion</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="py-10 text-center text-muted-foreground">
                  글이 없습니다.
                </TableCell>
              </TableRow>
            ) : (
              filtered.map((post) => (
                <TableRow key={post.id}>
                  <TableCell className="font-medium">
                    {post.status === "published" ? (
                      <Link
                        href={`/posts/${post.slug}`}
                        className="hover:underline"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {post.title}
                      </Link>
                    ) : (
                      <span className="text-muted-foreground">{post.title}</span>
                    )}
                  </TableCell>
                  <TableCell>
                    {post.category ? (
                      <Badge variant="secondary">{post.category}</Badge>
                    ) : (
                      <span className="text-xs text-muted-foreground">-</span>
                    )}
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-wrap gap-1">
                      {post.tags.length > 0 ? (
                        post.tags.map((tag) => (
                          <Badge key={tag} variant="outline" className="text-xs">
                            {tag}
                          </Badge>
                        ))
                      ) : (
                        <span className="text-xs text-muted-foreground">-</span>
                      )}
                    </div>
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground">
                    {formatDate(post.publishedAt)}
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant={post.status === "published" ? "default" : "secondary"}
                      className="text-xs"
                    >
                      {post.status === "published" ? "발행됨" : "초안"}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-center">
                    {post.notionUrl ? (
                      <a
                        href={post.notionUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center text-muted-foreground hover:text-foreground"
                        aria-label="Notion에서 열기"
                      >
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    ) : (
                      <span className="text-xs text-muted-foreground">-</span>
                    )}
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
