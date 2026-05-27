"use client"

import { useState, useEffect } from "react"
import { getRecentTools, type RecentToolRecord } from "@/lib/recent-tools"

export function useRecentTools(): RecentToolRecord[] {
  const [recent, setRecent] = useState<RecentToolRecord[]>([])

  useEffect(() => {
    setRecent(getRecentTools())
  }, [])

  return recent
}
