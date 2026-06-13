"use client"

import { useState, useCallback, useEffect, useRef } from "react"
import {
  repeatText,
  estimateOutputSize,
  type RepeatMode,
  type SeparatorType,
  type RepeaterResult,
} from "@/lib/text-repeater"

const DEBOUNCE_MS = 200
const MAX_COUNT = 10000
const PERF_WARNING_BYTES = 1_000_000 // 1MB

export interface UseTextRepeaterReturn {
  input: string
  setInput: (v: string) => void
  mode: RepeatMode
  setMode: (v: RepeatMode) => void
  separator: SeparatorType
  setSeparator: (v: SeparatorType) => void
  customSeparator: string
  setCustomSeparator: (v: string) => void
  count: number
  setCount: (v: number) => void
  result: RepeaterResult | null
  isLargeOutput: boolean
  generateResult: () => void
  clear: () => void
  copyResult: () => Promise<boolean>
}

export function useTextRepeater(): UseTextRepeaterReturn {
  const [input, setInput] = useState("")
  const [mode, setMode] = useState<RepeatMode>("basic")
  const [separator, setSeparator] = useState<SeparatorType>("newline")
  const [customSeparator, setCustomSeparator] = useState("")
  const [count, setCount] = useState(10)
  const [result, setResult] = useState<RepeaterResult | null>(null)
  const [isLargeOutput, setIsLargeOutput] = useState(false)
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const generateResult = useCallback(() => {
    if (!input.trim()) {
      setResult(null)
      setIsLargeOutput(false)
      return
    }
    const safeCount = Math.max(1, Math.min(count, MAX_COUNT))
    // For size estimation, use newline for numbered/whatsapp modes
    const sepLen =
      mode === "basic" && separator === "custom" ? customSeparator.length : 1
    const estimated = estimateOutputSize(input.length, safeCount, sepLen)
    setIsLargeOutput(estimated > PERF_WARNING_BYTES)
    setResult(repeatText(input, safeCount, separator, customSeparator, mode))
  }, [input, count, separator, customSeparator, mode])

  // Debounced real-time computation on input/setting changes
  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current)
    debounceRef.current = setTimeout(generateResult, DEBOUNCE_MS)
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current)
    }
  }, [generateResult])

  const clear = useCallback(() => {
    setInput("")
    setCount(10)
    setSeparator("newline")
    setCustomSeparator("")
    setMode("basic")
    setResult(null)
    setIsLargeOutput(false)
  }, [])

  const copyResult = useCallback(async () => {
    if (!result?.text) return false
    try {
      await navigator.clipboard.writeText(result.text)
      return true
    } catch {
      return false
    }
  }, [result])

  return {
    input,
    setInput,
    mode,
    setMode,
    separator,
    setSeparator,
    customSeparator,
    setCustomSeparator,
    count,
    setCount,
    result,
    isLargeOutput,
    generateResult,
    clear,
    copyResult,
  }
}
