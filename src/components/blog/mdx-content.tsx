interface MdxContentProps {
  htmlContent: string
}

export default function MdxContent({ htmlContent }: MdxContentProps) {
  if (!htmlContent) {
    return <p className="text-red-400">Content not available</p>
  }

  return (
    <div
      className="mdx-content"
      dangerouslySetInnerHTML={{ __html: htmlContent }}
    />
  )
}
