# Chris Travel Landing Page

Marketing landing page for Chris Travel and Tours, built with Next.js App Router, React 19, TypeScript, and Tailwind CSS v4.

## Stack

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS v4
- shadcn/Radix UI dependencies

## Commands

```bash
npm run dev
npm run build
npm run start
npm run lint
```

## Project Structure

- `app/`: App Router entrypoints, metadata, and the landing page
- `components/`: reusable UI, including the enquiry form and visiting-card actions
- `config/`: site-wide config such as brand metadata
- `content/`: unused scaffolded content collections from an earlier structure
- `public/`: static assets

## Start Reading Here

- `app/page.tsx`: main landing page content and contact information
- `app/layout.tsx`: global metadata, fonts, and document shell
- `components/lead-capture-form.tsx`: conversion flow
- `app/globals.css`: design tokens and page styling

## Current Notes

- The enquiry form currently uses `mailto:`. It opens the visitor's local email client rather than posting to a server-side endpoint.
- `content/` and parts of `components/` appear to be leftover scaffold and are not wired into the current landing page.
- Local verification is currently blocked in this environment because the installed `node` binary fails to start due to a missing `libsimdjson.27.dylib`.
