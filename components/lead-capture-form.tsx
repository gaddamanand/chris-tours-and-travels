"use client"

import { useState, type FormEvent } from "react"

type Status = "idle" | "submitted"

const enquiryEmail = "christravelandtours511@gmail.com"

export default function LeadCaptureForm() {
  const [status, setStatus] = useState<Status>("idle")

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const form = event.currentTarget
    const data = new FormData(form)

    const name = String(data.get("name") ?? "")
    const email = String(data.get("email") ?? "")
    const month = String(data.get("month") ?? "")
    const travelers = String(data.get("travelers") ?? "")
    const style = String(data.get("style") ?? "")
    const budget = String(data.get("budget") ?? "")
    const notes = String(data.get("notes") ?? "")

    const subject = `Itinerary request from ${name}`
    const body = [
      `Name: ${name}`,
      `Email: ${email}`,
      `Preferred month: ${month}`,
      `Travelers: ${travelers}`,
      `Trip style: ${style}`,
      `Budget: ${budget}`,
      "",
      "Notes:",
      notes || "N/A",
    ].join("\n")

    const query = new URLSearchParams({ subject, body }).toString()
    window.location.href = `mailto:${enquiryEmail}?${query}`

    form.reset()
    setStatus("submitted")
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="space-y-1.5 text-sm">
          <span className="font-medium text-background/90">Full name</span>
          <input
            name="name"
            required
            autoComplete="name"
            placeholder="Your name"
            className="h-11 w-full rounded-xl border border-white/25 bg-white/95 px-3 text-sm text-foreground outline-none transition focus:border-secondary focus:ring-2 focus:ring-secondary/30"
          />
        </label>
        <label className="space-y-1.5 text-sm">
          <span className="font-medium text-background/90">Email</span>
          <input
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@email.com"
            className="h-11 w-full rounded-xl border border-white/25 bg-white/95 px-3 text-sm text-foreground outline-none transition focus:border-secondary focus:ring-2 focus:ring-secondary/30"
          />
        </label>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        <label className="space-y-1.5 text-sm">
          <span className="font-medium text-background/90">Month</span>
          <select
            name="month"
            required
            className="h-11 w-full rounded-xl border border-white/25 bg-white/95 px-3 text-sm text-foreground outline-none transition focus:border-secondary focus:ring-2 focus:ring-secondary/30"
            defaultValue=""
          >
            <option value="" disabled>
              Select
            </option>
            <option>January - March</option>
            <option>April - June</option>
            <option>July - September</option>
            <option>October - December</option>
            <option>Not sure yet</option>
          </select>
        </label>

        <label className="space-y-1.5 text-sm">
          <span className="font-medium text-background/90">Travelers</span>
          <select
            name="travelers"
            className="h-11 w-full rounded-xl border border-white/25 bg-white/95 px-3 text-sm text-foreground outline-none transition focus:border-secondary focus:ring-2 focus:ring-secondary/30"
            defaultValue="2"
          >
            <option>1</option>
            <option>2</option>
            <option>3-4</option>
            <option>5-8</option>
            <option>9+</option>
          </select>
        </label>

        <label className="space-y-1.5 text-sm">
          <span className="font-medium text-background/90">Budget</span>
          <select
            name="budget"
            required
            className="h-11 w-full rounded-xl border border-white/25 bg-white/95 px-3 text-sm text-foreground outline-none transition focus:border-secondary focus:ring-2 focus:ring-secondary/30"
            defaultValue=""
          >
            <option value="" disabled>
              Per person
            </option>
            <option>$900 - $1,500</option>
            <option>$1,500 - $2,300</option>
            <option>$2,300 - $3,200</option>
            <option>$3,200+</option>
          </select>
        </label>
      </div>

      <label className="space-y-1.5 text-sm">
        <span className="font-medium text-background/90">Trip style</span>
        <input
          name="style"
          placeholder="Adventure, family, honeymoon, mixed"
          className="h-11 w-full rounded-xl border border-white/25 bg-white/95 px-3 text-sm text-foreground outline-none transition focus:border-secondary focus:ring-2 focus:ring-secondary/30"
        />
      </label>

      <label className="space-y-1.5 text-sm">
        <span className="font-medium text-background/90">What matters most?</span>
        <textarea
          name="notes"
          rows={4}
          placeholder="Tell us what you want this trip to feel like."
          className="w-full rounded-xl border border-white/25 bg-white/95 px-3 py-2.5 text-sm text-foreground outline-none transition focus:border-secondary focus:ring-2 focus:ring-secondary/30"
        />
      </label>

      <button
        type="submit"
        className="inline-flex h-12 w-full items-center justify-center rounded-xl bg-secondary px-5 text-sm font-semibold text-secondary-foreground transition hover:-translate-y-0.5"
      >
        Request my itinerary brief
      </button>

      <p className="text-xs text-background/65">
        Submitting opens your email app with a prefilled request. No spam, just a tailored draft plan and transparent pricing.
      </p>
      <div aria-live="polite">
        {status === "submitted" ? (
          <p className="text-xs font-semibold text-secondary">
            Your email app was opened with a prefilled request. If it did not launch, email{" "}
            <a href={`mailto:${enquiryEmail}`} className="underline underline-offset-2">
              {enquiryEmail}
            </a>
            .
          </p>
        ) : null}
      </div>
    </form>
  )
}
