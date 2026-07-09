"use client"

import DocumentConvertHero from "@/components/tools/document-convert/document-convert-hero"

export default function Hero() {
  return (
    <DocumentConvertHero
      config={{
        tNamespace: "tools.pdfToMarkdown.hero",
        mode: "pdf-to-markdown",
        accentColor: "ocean",
        accept: {
          "application/pdf": [".pdf"],
        },
        downloadPrefix: "pdf-to-markdown-",
      }}
    />
  )
}
