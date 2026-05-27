import type { MDXComponents } from "mdx/types"

/**
 * MDX 自定义组件映射
 * 统一博客文章的渲染样式，与当前设计系统保持一致
 */

export const mdxComponents: MDXComponents = {
  h2: ({ children, id }) => (
    <h2
      id={id}
      className="text-xl font-semibold text-zinc-100 mt-10 mb-4 tracking-tight scroll-mt-24"
    >
      {children}
    </h2>
  ),
  h3: ({ children, id }) => (
    <h3
      id={id}
      className="text-lg font-medium text-zinc-100 mt-8 mb-3 tracking-tight scroll-mt-24"
    >
      {children}
    </h3>
  ),
  p: ({ children }) => (
    <p className="text-base text-zinc-300 leading-[1.75] mb-5">{children}</p>
  ),
  a: ({ href, children }) => {
    const isExternal = href?.startsWith("http")
    return (
      <a
        href={href}
        target={isExternal ? "_blank" : undefined}
        rel={isExternal ? "noopener noreferrer" : undefined}
        className="text-blue-400 hover:text-blue-300 underline underline-offset-2 transition-colors"
      >
        {children}
      </a>
    )
  },
  ul: ({ children }) => (
    <ul className="text-base text-zinc-300 leading-[1.75] mb-5 pl-5 list-disc marker:text-zinc-500">
      {children}
    </ul>
  ),
  ol: ({ children }) => (
    <ol className="text-base text-zinc-300 leading-[1.75] mb-5 pl-5 list-decimal marker:text-zinc-500">
      {children}
    </ol>
  ),
  li: ({ children }) => <li className="mb-1.5">{children}</li>,
  code: ({ children, className }) => {
    // 代码块内的 code 由 pre 处理，这里的 code 是行内代码
    const isInline = !className
    if (isInline) {
      return (
        <code className="bg-white/[0.06] text-zinc-200 px-1.5 py-0.5 rounded text-xs font-mono">
          {children}
        </code>
      )
    }
    // 代码块由 pre 组件处理，这里只返回 children
    return <code className={className}>{children}</code>
  },
  pre: ({ children }) => (
    <pre className="bg-overlay border border-white/[0.06] rounded-lg p-4 overflow-x-auto my-6 text-xs font-mono leading-relaxed">
      {children}
    </pre>
  ),
  blockquote: ({ children }) => (
    <blockquote className="border-l-2 border-zinc-600 bg-white/[0.02] pl-4 py-2 rounded-r-lg my-6 text-zinc-400 italic">
      {children}
    </blockquote>
  ),
  img: ({ src, alt }) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt || ""}
      className="rounded-xl border border-white/[0.06] my-6 w-full"
      loading="lazy"
    />
  ),
  hr: () => <hr className="border-white/[0.06] my-8" />,
  table: ({ children }) => (
    <div className="overflow-x-auto my-6">
      <table className="w-full text-sm text-zinc-300 border-collapse">
        {children}
      </table>
    </div>
  ),
  thead: ({ children }) => (
    <thead className="border-b border-white/[0.08]">{children}</thead>
  ),
  tbody: ({ children }) => <tbody>{children}</tbody>,
  tr: ({ children }) => (
    <tr className="border-b border-white/[0.04] last:border-0">{children}</tr>
  ),
  th: ({ children }) => (
    <th className="text-left py-2.5 px-3 text-zinc-100 font-semibold text-xs">
      {children}
    </th>
  ),
  td: ({ children }) => (
    <td className="py-2.5 px-3 text-zinc-400">{children}</td>
  ),
  strong: ({ children }) => (
    <strong className="text-zinc-100 font-semibold">{children}</strong>
  ),
}
