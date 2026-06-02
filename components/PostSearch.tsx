"use client"

import { useState, useMemo } from "react"
import { Input } from "@/components/ui/input"
import { PostCard } from "@/components/PostCard"
import type { Post } from "@/types/notion"
import { SearchIcon } from "lucide-react"

export function PostSearch({ posts }: { posts: Post[] }) {
  const [query, setQuery] = useState("")

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return posts
    return posts.filter(
      (post) =>
        post.title.toLowerCase().includes(q) ||
        post.tags.some((tag) => tag.toLowerCase().includes(q))
    )
  }, [query, posts])

  return (
    <div>
      <div className="relative mb-8">
        <SearchIcon className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          type="search"
          placeholder="제목 또는 태그로 검색..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="pl-9"
        />
      </div>

      {filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <p className="text-lg text-muted-foreground">
            &quot;{query}&quot;에 대한 검색 결과가 없습니다.
          </p>
          <p className="mt-2 text-sm text-muted-foreground">다른 키워드로 검색해보세요.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      )}
    </div>
  )
}
