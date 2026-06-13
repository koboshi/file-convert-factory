/**
 * 文本重复器纯工具函数
 * 所有逻辑均为纯函数，无 React 依赖，可独立测试
 */

export type RepeatMode = "basic" | "numbered" | "whatsapp"
export type SeparatorType =
  | "newline"
  | "space"
  | "comma"
  | "dash"
  | "pipe"
  | "bullet"
  | "none"
  | "custom"

export interface RepeaterResult {
  text: string
  repeatCount: number
  charCount: number
  wordCount: number
  lineCount: number
}

export function getSeparatorValue(type: SeparatorType, custom: string): string {
  const map: Record<Exclude<SeparatorType, "custom">, string> = {
    newline: "\n", // LF only — universally compatible
    space: " ",
    comma: ", ",
    dash: " - ",
    pipe: " | ",
    bullet: " • ",
    none: "",
  }
  return type === "custom" ? custom : map[type]
}

export function repeatText(
  input: string,
  count: number,
  separatorType: SeparatorType,
  customSeparator: string,
  mode: RepeatMode
): RepeaterResult {
  const safeCount = Math.max(0, Math.min(count, 10000))
  // 空输入时不输出任何内容
  if (input.trim() === "") {
    return {
      text: "",
      repeatCount: safeCount,
      charCount: 0,
      wordCount: 0,
      lineCount: 0,
    }
  }
  // Numbered and WhatsApp modes always use newline separator
  const effectiveSeparatorType = mode === "basic" ? separatorType : "newline"
  const separator = getSeparatorValue(effectiveSeparatorType, customSeparator)

  let resultText: string
  if (mode === "basic") {
    resultText = Array(safeCount).fill(input).join(separator)
  } else if (mode === "numbered") {
    // Numbered: each line prefixed with 1. 2. 3. — ready as ordered list
    resultText = Array.from(
      { length: safeCount },
      (_, i) => `${i + 1}. ${input}`
    ).join("\n")
  } else {
    // WhatsApp: plain text repeated with newline separator, no formatting added
    resultText = Array(safeCount).fill(input).join("\n")
  }

  const charCount = resultText.length
  const wordCount =
    resultText.trim() === "" ? 0 : resultText.trim().split(/\s+/).length
  const lineCount = resultText === "" ? 0 : resultText.split("\n").length

  return {
    text: resultText,
    repeatCount: safeCount,
    charCount,
    wordCount,
    lineCount,
  }
}

// 预估输出字节大小（用于性能警告）
export function estimateOutputSize(
  inputLength: number,
  count: number,
  separatorLength: number
): number {
  return (inputLength + separatorLength) * count
}
