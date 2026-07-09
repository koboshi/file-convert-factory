/**
 * Markdown 转 PDF 工具函数
 * 在浏览器端调用 markdown-it + @react-pdf/renderer，无需服务器。
 */

import React from "react"
import MarkdownIt from "markdown-it"

// 延迟加载 @react-pdf/renderer，避免该重型库进入 SSR/server bundle
let fontsRegistered = false
async function ensureFontsRegistered() {
  if (fontsRegistered) return
  const { Font } = await import("@react-pdf/renderer")

  // 注册 CDN Noto 字体作为 fallback，覆盖 CJK、西里尔、天城文等文字系统
  Font.register({
    family: "NotoSansCJKSC",
    src: "https://cdn.jsdelivr.net/gh/notofonts/noto-cjk@main/Sans/OTF/SimplifiedChinese/NotoSansCJKsc-Regular.otf",
  })

  Font.register({
    family: "NotoSans",
    src: "https://cdn.jsdelivr.net/gh/notofonts/noto-fonts@main/hinted/ttf/NotoSans/NotoSans-Regular.ttf",
  })

  Font.register({
    family: "NotoSansDevanagari",
    src: "https://cdn.jsdelivr.net/gh/notofonts/noto-fonts@main/hinted/ttf/NotoSansDevanagari/NotoSansDevanagari-Regular.ttf",
  })

  fontsRegistered = true
}

function containsCJK(text: string): boolean {
  // 覆盖 CJK Unified Ideographs、Hiragana、Katakana、Hangul Syllables
  return /[\u4e00-\u9fff\u3040-\u309f\u30a0-\u30ff\uac00-\ud7af]/.test(text)
}

function containsCyrillic(text: string): boolean {
  return /[\u0400-\u04FF]/.test(text)
}

function containsDevanagari(text: string): boolean {
  return /[\u0900-\u097F]/.test(text)
}

function detectRequiredFonts(text: string): string[] {
  const fonts: string[] = []
  if (containsCJK(text)) fonts.push("NotoSansCJKSC")
  if (containsCyrillic(text)) fonts.push("NotoSans")
  if (containsDevanagari(text)) fonts.push("NotoSansDevanagari")
  return fonts
}

export function isMarkdownFile(name: string): boolean {
  const ext = name.split(".").pop()?.toLowerCase()
  return ext === "md" || ext === "markdown" || ext === "mdx"
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type AnyComponent = React.ComponentType<any>
// 通过 ReturnType 获取 markdown-it Token 类型，避免依赖内部导出
type Token = ReturnType<MarkdownIt["parse"]>[number]

interface RenderContext {
  Document: AnyComponent
  Page: AnyComponent
  View: AnyComponent
  Text: AnyComponent
  Link: AnyComponent
  Image: AnyComponent
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  StyleSheet: { create: (styles: any) => any }
}

function getAttr(token: Token, name: string): string | undefined {
  return (
    token.attrGet?.(name) ??
    token.attrs?.find(([key]: [string, string]) => key === name)?.[1]
  )
}

function renderInlineChildren(
  ctx: RenderContext,
  tokens: Token[] | null | undefined,
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  baseStyle: Record<string, any> = {}
): React.ReactNode {
  if (!tokens || tokens.length === 0) return null

  const result: React.ReactNode[] = []
  const stack: {
    type: string
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    style: Record<string, any>
    start: number
  }[] = []

  for (let i = 0; i < tokens.length; i++) {
    const token = tokens[i]

    if (token.nesting === 1) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      let extraStyle: Record<string, any> = {}
      if (token.type === "strong_open") {
        extraStyle = { fontWeight: "bold" }
      } else if (token.type === "em_open") {
        extraStyle = { fontStyle: "italic" }
      } else if (token.type === "s_open" || token.type === "strike_open") {
        extraStyle = { textDecoration: "line-through" }
      } else if (token.type === "link_open") {
        extraStyle = { color: "#3b82f6", textDecoration: "underline" }
      }
      stack.push({ type: token.type, style: extraStyle, start: result.length })
      continue
    }

    if (token.nesting === -1) {
      const open = stack.pop()
      if (
        open &&
        open.type.replace("_open", "") === token.type.replace("_close", "")
      ) {
        const children = result.slice(open.start)
        result.splice(open.start)

        if (token.type === "link_close") {
          const href = getAttr(tokens[open.start - 1] || token, "href") ?? "#"
          result.push(
            React.createElement(
              ctx.Link,
              {
                key: `link-${i}`,
                src: href,
                style: { ...baseStyle, ...open.style },
              },
              children
            )
          )
        } else {
          result.push(
            React.createElement(
              ctx.Text,
              { key: `inline-${i}`, style: { ...baseStyle, ...open.style } },
              children
            )
          )
        }
      }
      continue
    }

    if (token.type === "text") {
      result.push(token.content)
    } else if (token.type === "code_inline") {
      result.push(
        React.createElement(
          ctx.Text,
          {
            key: `code-${i}`,
            style: {
              ...baseStyle,
              fontFamily: "Courier",
              backgroundColor: "#f4f4f5",
              padding: "1px 3px",
              borderRadius: 3,
              fontSize: 10,
            },
          },
          token.content
        )
      )
    } else if (token.type === "softbreak") {
      result.push(" ")
    } else if (token.type === "hardbreak") {
      result.push("\n")
    }
  }

  // 如果还有未闭合的样式，兜底包一层 Text
  if (stack.length > 0) {
    const open = stack[0]
    const children = result.slice(open.start)
    result.splice(open.start)
    result.push(
      React.createElement(
        ctx.Text,
        { key: "inline-dangling", style: { ...baseStyle, ...open.style } },
        children
      )
    )
  }

  return result.length === 1 ? result[0] : result
}

function renderBlockChildren(
  ctx: RenderContext,
  tokens: Token[],
  start: number,
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  styles: any
): [React.ReactNode[], number] {
  const result: React.ReactNode[] = []
  let i = start

  while (i < tokens.length) {
    const token = tokens[i]

    if (token.nesting === -1) {
      return [result, i + 1]
    }

    if (token.type === "inline") {
      result.push(
        React.createElement(
          ctx.Text,
          { key: `p-inline-${i}`, style: styles.text },
          renderInlineChildren(ctx, token.children, styles.text)
        )
      )
      i++
      continue
    }

    if (token.nesting === 1) {
      const [children, nextIndex] = renderBlockChildren(
        ctx,
        tokens,
        i + 1,
        styles
      )
      const element = wrapBlock(ctx, token, children, styles, i)
      if (element) result.push(element)
      i = nextIndex
      continue
    }

    if (token.type === "fence" || token.type === "code_block") {
      result.push(
        React.createElement(
          ctx.View,
          { key: `code-${i}`, style: styles.codeBlock },
          React.createElement(
            ctx.Text,
            { style: styles.codeText },
            token.content
          )
        )
      )
      i++
      continue
    }

    if (token.type === "hr") {
      result.push(
        React.createElement(ctx.View, { key: `hr-${i}`, style: styles.hr })
      )
      i++
      continue
    }

    i++
  }

  return [result, i]
}

function wrapBlock(
  ctx: RenderContext,
  token: Token,
  children: React.ReactNode[],
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  styles: any,
  index: number
): React.ReactNode | null {
  const tag = token.tag

  if (tag === "h1") {
    return React.createElement(
      ctx.Text,
      { key: `h1-${index}`, style: styles.h1 },
      children
    )
  }
  if (tag === "h2") {
    return React.createElement(
      ctx.Text,
      { key: `h2-${index}`, style: styles.h2 },
      children
    )
  }
  if (tag === "h3") {
    return React.createElement(
      ctx.Text,
      { key: `h3-${index}`, style: styles.h3 },
      children
    )
  }
  if (tag === "h4") {
    return React.createElement(
      ctx.Text,
      { key: `h4-${index}`, style: styles.h4 },
      children
    )
  }
  if (tag === "h5") {
    return React.createElement(
      ctx.Text,
      { key: `h5-${index}`, style: styles.h5 },
      children
    )
  }
  if (tag === "h6") {
    return React.createElement(
      ctx.Text,
      { key: `h6-${index}`, style: styles.h6 },
      children
    )
  }

  if (tag === "p") {
    return React.createElement(
      ctx.View,
      { key: `p-${index}`, style: styles.paragraph },
      children
    )
  }

  if (tag === "ul" || tag === "ol") {
    return React.createElement(
      ctx.View,
      { key: `list-${index}`, style: styles.list },
      children
    )
  }

  if (tag === "li") {
    const order = (token as unknown as { order?: number }).order
    const bullet = order !== undefined ? `${order}. ` : "• "
    return React.createElement(
      ctx.View,
      { key: `li-${index}`, style: styles.listItem },
      React.createElement(ctx.Text, { style: styles.text }, bullet, children)
    )
  }

  if (tag === "blockquote") {
    return React.createElement(
      ctx.View,
      { key: `bq-${index}`, style: styles.blockquote },
      children
    )
  }

  return React.createElement(
    ctx.View,
    { key: `block-${index}`, style: styles.paragraph },
    children
  )
}

function createStyles(ctx: RenderContext, fontFamily: string[]) {
  return ctx.StyleSheet.create({
    page: {
      padding: 40,
      fontFamily,
      fontSize: 11,
      lineHeight: 1.6,
      color: "#1f2937",
    },
    text: {
      fontFamily,
      fontSize: 11,
      lineHeight: 1.6,
      color: "#1f2937",
    },
    paragraph: {
      marginBottom: 10,
    },
    h1: {
      fontSize: 22,
      fontWeight: "bold",
      marginBottom: 12,
      marginTop: 8,
      color: "#111827",
    },
    h2: {
      fontSize: 18,
      fontWeight: "bold",
      marginBottom: 10,
      marginTop: 8,
      color: "#111827",
    },
    h3: {
      fontSize: 15,
      fontWeight: "bold",
      marginBottom: 8,
      marginTop: 6,
      color: "#111827",
    },
    h4: {
      fontSize: 13,
      fontWeight: "bold",
      marginBottom: 6,
      marginTop: 6,
      color: "#111827",
    },
    h5: {
      fontSize: 12,
      fontWeight: "bold",
      marginBottom: 6,
      marginTop: 6,
      color: "#111827",
    },
    h6: {
      fontSize: 11,
      fontWeight: "bold",
      marginBottom: 6,
      marginTop: 6,
      color: "#4b5563",
    },
    list: {
      marginBottom: 10,
      paddingLeft: 16,
    },
    listItem: {
      marginBottom: 4,
    },
    blockquote: {
      borderLeftWidth: 3,
      borderLeftColor: "#d1d5db",
      paddingLeft: 12,
      marginBottom: 10,
      fontStyle: "italic",
      color: "#4b5563",
    },
    codeBlock: {
      backgroundColor: "#f3f4f6",
      padding: 10,
      borderRadius: 4,
      marginBottom: 10,
    },
    codeText: {
      fontFamily: ["Courier", ...fontFamily.slice(1)],
      fontSize: 9,
      color: "#374151",
    },
    hr: {
      borderBottomWidth: 1,
      borderBottomColor: "#e5e7eb",
      marginVertical: 14,
    },
    image: {
      marginVertical: 10,
      maxWidth: 400,
      maxHeight: 300,
    },
  })
}

/**
 * 将 Markdown 字符串转换为 PDF Blob
 *
 * @param markdown - Markdown 源文本
 * @returns PDF Blob
 */
export async function convertMarkdownToPdf(markdown: string): Promise<Blob> {
  const ReactPDF = await import("@react-pdf/renderer")
  const MarkdownItConstructor = (await import("markdown-it")).default

  // 注册字体（首次调用时执行）
  await ensureFontsRegistered()

  // 按需并行加载所需 fallback 字体，避免非拉丁字符渲染成乱码
  const requiredFonts = detectRequiredFonts(markdown)
  await Promise.all(
    requiredFonts.map((family) => ReactPDF.Font.load({ fontFamily: family }))
  )
  const fontFamily = ["Helvetica", ...requiredFonts]

  const md = new MarkdownItConstructor()
  const tokens = md.parse(markdown, {})

  const ctx: RenderContext = {
    Document: ReactPDF.Document,
    Page: ReactPDF.Page,
    View: ReactPDF.View,
    Text: ReactPDF.Text,
    Link: ReactPDF.Link,
    Image: ReactPDF.Image,
    StyleSheet: ReactPDF.StyleSheet,
  }

  const styles = createStyles(ctx, fontFamily)
  const [children] = renderBlockChildren(ctx, tokens, 0, styles)

  const MyDocument = () =>
    React.createElement(
      ctx.Document as AnyComponent,
      {},
      React.createElement(
        ctx.Page as AnyComponent,
        { size: "A4", style: styles.page, wrap: true },
        children
      )
    )

  return await ReactPDF.pdf(
    React.createElement(MyDocument as AnyComponent)
  ).toBlob()
}
