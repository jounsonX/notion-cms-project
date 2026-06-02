import { notFound } from "next/navigation"
import type { Metadata } from "next"
import { getCategories, getPostsByCategory } from "@/lib/notion"
import { PostCard } from "@/components/PostCard"

export const revalidate = 60

interface Props {
  params: Promise<{ category: string }>
}

export async function generateStaticParams() {
  const categories = await getCategories()
  return categories.map((category) => ({
    category: encodeURIComponent(category),
  }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category } = await params
  const decoded = decodeURIComponent(category)
  const description = `${decoded} 카테고리의 글 목록`
  return {
    title: decoded,
    description,
    openGraph: {
      title: decoded,
      description,
      type: "website",
    },
  }
}

export default async function CategoryPage({ params }: Props) {
  const { category } = await params
  const decoded = decodeURIComponent(category)

  const [posts, allCategories] = await Promise.all([
    getPostsByCategory(decoded),
    getCategories(),
  ])

  if (!allCategories.includes(decoded)) notFound()

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="flex items-baseline gap-3">
        <h1 className="text-3xl font-bold tracking-tight">{decoded}</h1>
        <span className="text-sm text-muted-foreground">{posts.length}개의 글</span>
      </div>

      {posts.length === 0 ? (
        <div className="mt-16 flex flex-col items-center justify-center text-center">
          <p className="text-lg text-muted-foreground">이 카테고리에 발행된 글이 없습니다.</p>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      )}
    </div>
  )
}
