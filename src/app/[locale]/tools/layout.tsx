import { ToolsLayoutClient } from "@/components/tools-layout-client"

export default function ToolsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
      <ToolsLayoutClient />
      <div className="px-4 sm:px-6 md:px-8 py-4 sm:py-6">{children}</div>
    </>
  )
}
