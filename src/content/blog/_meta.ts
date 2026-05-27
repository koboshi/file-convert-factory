/**
 * 博客分类配置
 */

export interface BlogCategory {
  id: string
  label: string
  color: CategoryColor
}

type CategoryColor =
  | "amber"
  | "emerald"
  | "blue"
  | "violet"
  | "rose"
  | "cyan"
  | "orange"
  | "zinc"

export const BLOG_CATEGORIES: BlogCategory[] = [
  { id: "deep-dives", label: "Deep Dives", color: "violet" },
] as const

// 封面图无图时的渐变色 fallback（按分类分配）
export const CATEGORY_GRADIENTS: Record<string, string> = {
  "deep-dives": "from-violet-500/20 to-purple-500/20",
}

// 头像无图时的纯色 fallback（按作者名首字母哈希分配）
export const AVATAR_FALLBACK_COLORS = [
  "bg-amber-500/20 text-amber-400",
  "bg-emerald-500/20 text-emerald-400",
  "bg-blue-500/20 text-blue-400",
  "bg-violet-500/20 text-violet-400",
  "bg-rose-500/20 text-rose-400",
  "bg-cyan-500/20 text-cyan-400",
] as const

export function getCategoryById(id: string): BlogCategory | undefined {
  return BLOG_CATEGORIES.find((c) => c.id === id)
}

export function getCategoryGradient(id: string): string {
  return CATEGORY_GRADIENTS[id] || "from-zinc-500/20 to-zinc-600/20"
}

export function getAvatarFallbackColor(name: string): string {
  const index = name.charCodeAt(0) % AVATAR_FALLBACK_COLORS.length
  return AVATAR_FALLBACK_COLORS[index]
}
