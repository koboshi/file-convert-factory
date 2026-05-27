import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Page Not Found | File Convert Factory",
  description:
    "The page you are looking for does not exist. Return to File Convert Factory for free HEIC image conversion.",
  robots: { index: false, follow: true },
}

export default function NotFound() {
  return (
    <html lang="en">
      <body
        style={{
          background: "#0a0a0a",
          color: "#ededed",
          fontFamily: "system-ui, -apple-system, sans-serif",
          margin: 0,
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div style={{ textAlign: "center" }}>
          <h1
            style={{
              fontSize: "2.25rem",
              fontWeight: 700,
              color: "#f4f4f5",
              lineHeight: 1.2,
              margin: "0 0 1rem",
            }}
          >
            404
          </h1>
          <p
            style={{
              color: "#a1a1aa",
              fontSize: "0.875rem",
              lineHeight: 1.5,
              margin: "0 0 1rem",
            }}
          >
            Page not found
          </p>
          <Link
            href="/"
            style={{
              fontSize: "0.875rem",
              color: "#3b82f6",
              textDecoration: "none",
            }}
          >
            Go home
          </Link>
        </div>
      </body>
    </html>
  )
}
