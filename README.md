# Goat Solutions

Marketing website for Goat Solutions, built with **Next.js 15** (App Router, TypeScript, Tailwind CSS 4).

## Run locally

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:3000`.

## Settings (`frontend/src/lib/site.ts`)

- `url`, `email`, social links: shown in the footer, metadata and structured data.
- `formKey`: free access key from [web3forms.com](https://web3forms.com) (enter your email and they send it). Messages from the contact form are then emailed to you. While empty, the form opens the visitor's email app instead.
- `whatsapp`: optional, digits with country code. Adds a WhatsApp button to the contact section.

## Deploy on Vercel

Set **Root Directory** to `frontend`, keep the **Next.js** preset, then deploy.

## Checks

Inside `frontend/`: `npm run typecheck`, `npm run lint`, `npm run build`.
