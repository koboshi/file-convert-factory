"use client"

import "./globals.css"
import Link from "next/link"

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export default function Error(props: { error: Error & { digest?: string } }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
      <h1 className="text-4xl font-bold text-zinc-200">500</h1>
      <p className="text-zinc-400 text-sm">Internal error</p>
      <Link
        href="/"
        className="text-sm text-blue-400 hover:text-blue-300 transition-colors"
      >
        Go home
      </Link>
    </div>
  )
}
