import type { Thing, Graph } from "schema-dts"

/**
 * 将 Schema.org 对象序列化为 JSON-LD 字符串
 */
export function serializeJsonLd(data: Graph): string {
  return JSON.stringify(data)
}

/**
 * 构建 @graph 包装器（多 Schema 合并）
 */
export function buildGraph(...schemas: Thing[]): Graph {
  return {
    "@context": "https://schema.org",
    "@graph": schemas,
  }
}
