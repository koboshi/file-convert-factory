"use client"

import DocumentConvertHero from "@/components/tools/document-convert/document-convert-hero"

export default function Hero() {
  return (
    <DocumentConvertHero
      config={{
        tNamespace: "tools.markdownToPdf.hero",
        mode: "markdown-to-pdf",
        accentColor: "plum",
        accept: {
          "text/markdown": [".md", ".markdown", ".mdx"],
          "text/plain": [".txt"],
        },
        downloadPrefix: "markdown-to-pdf-",
      }}
    />
  )
}
