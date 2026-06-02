import { getPosts } from "@/lib/notion"
import { PostSearch } from "@/components/PostSearch"

export const revalidate = 60

export default async function HomePage() {
  const posts = await getPosts()

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="mb-8 text-3xl font-bold tracking-tight">최근 글</h1>

      {posts.length === 0 ? (
        <div className="mt-16 flex flex-col items-center justify-center text-center">
          <p className="text-lg text-muted-foreground">아직 발행된 글이 없습니다.</p>
          <p className="mt-2 text-sm text-muted-foreground">
            Notion에서 글 상태를 &quot;발행됨&quot;으로 변경하면 여기에 표시됩니다.
          </p>
        </div>
      ) : (
        <PostSearch posts={posts} />
      )}
    </div>
  )
}
