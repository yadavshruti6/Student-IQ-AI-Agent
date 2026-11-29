# StudentIQ — AI Study Assistant

**StudentIQ** is an AI-powered academic assistant for college students. It helps with:

- 💡 Understanding concepts clearly
- 📝 Generating revision notes
- ❓ Practising quizzes
- 📅 Planning study schedules

All through natural conversation, using the [Tambo AI](https://docs.tambo.co) React SDK. It covers subjects like DSA, DBMS, Operating Systems, Computer Networks, and Web Development.

Example queries:

- "Explain Operating System deadlock in simple words"
- "Make revision notes for DBMS normalization"
- "Create a quiz on Computer Networks"
- "Plan my study schedule for 5 days (OS, DBMS, CN)"

## 🌐 Live Demo

https://studentiq-agent.vercel.app/

## Tech Stack

- Next.js (App Router), React, TypeScript
- Tailwind CSS, Radix UI, Framer Motion
- Tambo AI (`@tambo-ai/react`) for the AI chat and tools

## 🚀 Quick Start

### 1. Clone the repository

```bash
git clone https://github.com/yadavshruti6/Student-IQ-AI-Agent.git
cd Student-IQ-AI-Agent
```

### 2. Install dependencies

```bash
npm install
```

### 3. Add your Tambo API key

Create `.env.local` in the project root (see `example.env.local`):

```env
NEXT_PUBLIC_TAMBO_API_KEY=your_tambo_api_key_here
```

Get a key from [Tambo](https://docs.tambo.co). Never commit `.env.local` — it is in `.gitignore`.

### 4. Run locally

```bash
npm run dev
```

Open http://localhost:3000.

Other scripts: `npm run build`, `npm run start`, `npm run lint`.

## 🗂️ Project Structure

```text
Student-IQ-AI-Agent/
├── src/
│   ├── app/            # Next.js App Router (landing page, chat, interactables)
│   ├── components/     # TamboChat, ApiKeyCheck, tambo + ui components
│   ├── lib/            # tambo.ts (registered components and tools)
│   └── services/       # External service integrations
├── public/
├── example.env.local   # Sample environment variables
├── package.json
└── README.md
```

## ⚙️ How It Works

- `TamboProvider` (in `src/app/providers.tsx`) wraps the app and provides AI functionality.
- Components and tools are registered in `src/lib/tambo.ts`.
- The chat UI lives in `src/components/TamboChat.tsx`.

## 🌐 Deployment on Vercel

1. Push the repository to GitHub.
2. Connect the repo to [Vercel](https://vercel.com/).
3. Add the environment variable `NEXT_PUBLIC_TAMBO_API_KEY` in Vercel.
4. Deploy.

## 🛡️ Security Notes

- `.env.local` is in `.gitignore` to prevent API key leaks.
- Never hardcode API keys in source files.

## 📬 Contact

**Shruti Yadav** — B.Tech ECE, IIIT Kota (2027)

- GitHub: https://github.com/yadavshruti6
- LinkedIn: https://www.linkedin.com/in/shruti-yadav-57108a2a3/
- Email: shrutiyadav7861@gmail.com
