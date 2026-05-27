const STORAGE_KEY = "recent_tools"
const MAX_RECENT = 12

export interface RecentToolRecord {
  id: string
  timestamp: number
}

export function getRecentTools(): RecentToolRecord[] {
  if (typeof window === "undefined") return []
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    return JSON.parse(raw) as RecentToolRecord[]
  } catch {
    return []
  }
}

export function recordToolUsage(toolId: string): void {
  if (typeof window === "undefined") return
  try {
    const recent = getRecentTools()
    const filtered = recent.filter((r) => r.id !== toolId)
    const updated = [{ id: toolId, timestamp: Date.now() }, ...filtered].slice(
      0,
      MAX_RECENT
    )
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
  } catch {
    // 忽略 localStorage 不可用的情况
  }
}
