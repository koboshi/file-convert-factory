import type { BlogPostMeta } from "@/lib/blog"
import PostCard from "./post-card"

interface PostGridProps {
  posts: BlogPostMeta[]
  locale: string
}

export default function PostGrid({ posts, locale }: PostGridProps) {
  if (posts.length === 0) {
    return <p className="text-sm text-zinc-500 mt-8">No articles found.</p>
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {posts.map((post) => (
        <PostCard key={post.slug} post={post} locale={locale} />
      ))}
    </div>
  )
}
