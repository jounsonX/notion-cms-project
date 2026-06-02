import Link from "next/link"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { Post } from "@/types/notion"

function formatDate(dateStr: string): string {
  if (!dateStr) return ""
  const date = new Date(dateStr)
  return date.toLocaleDateString("ko-KR", { year: "numeric", month: "long", day: "numeric" })
}

export function PostCard({ post }: { post: Post }) {
  return (
    <Link href={`/posts/${post.slug}`} className="group block h-full">
      <Card className="h-full transition-shadow duration-200 group-hover:shadow-md">
        <CardHeader>
          {post.category && (
            <Badge variant="secondary" className="w-fit">
              {post.category}
            </Badge>
          )}
          <CardTitle className="mt-2 line-clamp-2 text-base font-semibold leading-snug group-hover:text-primary">
            {post.title}
          </CardTitle>
        </CardHeader>

        {post.tags.length > 0 && (
          <CardContent>
            <div className="flex flex-wrap gap-1.5">
              {post.tags.map((tag) => (
                <Badge key={tag} variant="outline" className="text-xs">
                  {tag}
                </Badge>
              ))}
            </div>
          </CardContent>
        )}

        <CardFooter className="mt-auto">
          <span className="text-xs text-muted-foreground">
            {formatDate(post.publishedAt)}
          </span>
        </CardFooter>
      </Card>
    </Link>
  )
}
