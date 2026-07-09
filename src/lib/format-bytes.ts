/**
 * 将字节数格式化为人类可读字符串（B/KB/MB/GB/TB）
 * 按 1024 进制进位，保留 1 位小数并去掉末尾无意义的 0
 */
export function formatBytes(bytes: number): string {
  if (bytes === 0) return "0 B"

  const units = ["B", "KB", "MB", "GB", "TB"]
  let size = Math.abs(bytes)
  let unitIndex = 0

  while (size >= 1024 && unitIndex < units.length - 1) {
    size /= 1024
    unitIndex++
  }

  const formatted = parseFloat(size.toFixed(1))
  return `${formatted} ${units[unitIndex]}`
}
