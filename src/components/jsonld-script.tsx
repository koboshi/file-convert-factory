import { serializeJsonLd } from "@/lib/jsonld"
import type { Graph } from "schema-dts"

interface JsonLdScriptProps {
  data: Graph
}

export default function JsonLdScript({ data }: JsonLdScriptProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }}
    />
  )
}
