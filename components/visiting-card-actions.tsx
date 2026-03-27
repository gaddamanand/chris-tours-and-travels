"use client"

import { useState } from "react"
import { Check, Copy, Languages, Share2 } from "lucide-react"

type Props = {
  websiteUrl: string
}

export default function VisitingCardActions({ websiteUrl }: Props) {
  const [copied, setCopied] = useState(false)
  const [shared, setShared] = useState(false)
  const [language, setLanguage] = useState("English")

  async function copyUrl() {
    try {
      await navigator.clipboard.writeText(websiteUrl)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
    }
  }

  async function shareUrl() {
    try {
      if (navigator.share) {
        await navigator.share({
          title: "Chris Travel & Tours Co. Ltd",
          url: websiteUrl,
        })
      } else {
        await navigator.clipboard.writeText(websiteUrl)
      }

      setShared(true)
      setTimeout(() => setShared(false), 1800)
    } catch {
      setShared(false)
    }
  }

  return (
    <div className="space-y-3 rounded-2xl border border-foreground/10 bg-white/80 p-4">
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={shareUrl}
          className="inline-flex items-center gap-1.5 rounded-lg border border-foreground/15 px-3 py-2 text-xs font-semibold text-foreground/80 transition hover:bg-foreground/5"
        >
          <Share2 className="size-3.5" />
          Share
        </button>
        <button
          type="button"
          onClick={copyUrl}
          className="inline-flex items-center gap-1.5 rounded-lg border border-foreground/15 px-3 py-2 text-xs font-semibold text-foreground/80 transition hover:bg-foreground/5"
        >
          {copied ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
          Copy URL
        </button>
      </div>

      <label className="flex items-center gap-2 text-xs font-semibold text-foreground/65">
        <Languages className="size-3.5" />
        Change Language
        <select
          value={language}
          onChange={(event) => setLanguage(event.target.value)}
          className="ml-auto rounded-md border border-foreground/15 bg-white px-2 py-1 text-xs font-medium text-foreground outline-none"
        >
          <option>English</option>
          <option>Thai</option>
          <option>Hindi</option>
        </select>
      </label>

      <p className="text-[11px] text-foreground/55">
        Selected: {language}
        {shared ? " • Link shared" : ""}
      </p>
    </div>
  )
}
