# StudentIQ — AI Study Assistant

An AI-powered academic assistant for college students, built with the Tambo AI React SDK.

**Live demo:** https://studentiq-agent.vercel.app

![Screenshot](docs/screenshots/Student-IQ-AI-Agent-screenshot.png)

## What it does

StudentIQ helps students through natural conversation:

- Understanding concepts clearly
- Generating revision notes
- Practising quizzes
- Planning study schedules

It covers subjects like DSA, DBMS, Operating Systems, Computer Networks, and Web Development. Example queries: "Explain Operating System deadlock in simple words", "Make revision notes for DBMS normalization", "Create a quiz on Computer Networks", "Plan my study schedule for 5 days (OS, DBMS, CN)".

## Tech stack

- Next.js (App Router), React, TypeScript
- Tailwind CSS, Radix UI, Framer Motion
- Tambo AI (`@tambo-ai/react`) for the AI chat and tools

## Run locally

```bash
git clone https://github.com/yadavshruti6/Student-IQ-AI-Agent.git
cd Student-IQ-AI-Agent
npm install
```

Add your Tambo API key — create `.env.local` in the project root (see `example.env.local`):

```env
NEXT_PUBLIC_TAMBO_API_KEY=<redacted>
```

Get a key from [Tambo](https://docs.tambo.co) (free tier). Never commit `.env.local` — it is in `.gitignore`.

```bash
npm run dev   # http://localhost:3000
```

Other scripts: `npm run build`, `npm run start`, `npm run lint`.

Note: the AI chat features need a Tambo API key. Without one, the landing page loads but the assistant cannot answer.

## How it works

- `TamboProvider` (in `src/app/providers.tsx`) wraps the app and provides AI functionality.
- Components and tools are registered in `src/lib/tambo.ts`.
- The chat UI lives in `src/components/TamboChat.tsx`.

## Deployment

Deployed on Vercel — connect the repo, add the `NEXT_PUBLIC_TAMBO_API_KEY` environment variable, and deploy.

## Author

Built by **Shruti Yadav** — B.Tech ECE, IIIT Kota (Class of 2027). [GitHub](https://github.com/yadavshruti6) · [LinkedIn](https://www.linkedin.com/in/shruti-yadav-57108a2a3/)
