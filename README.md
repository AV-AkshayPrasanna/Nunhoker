<div align="center">

# Nunhoker

### Long reads, folded down.

**A thoughtful text summarizer that turns lengthy articles, reports, and meeting notes into clear, focused takeaways.**

[![Live Demo](https://img.shields.io/badge/Live%20Demo-nunhoker.vercel.app-1E40AF?style=for-the-badge&logo=vercel&logoColor=white)](https://nunhoker.vercel.app/)
[![Next.js](https://img.shields.io/badge/Next.js-16-181A1F?style=flat-square&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-149ECA?style=flat-square&logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)

[**Try Nunhoker →**](https://nunhoker.vercel.app/)

</div>

---

## Overview

Reading everything shouldn't be the only way to understand what matters.

**Nunhoker** is a browser-based text summarization tool designed to help students, professionals, and everyday readers get to the point faster. Paste a long piece of text, choose how concise you want the result to be, and get a focused summary that preserves important sentences and ideas.

The interface pairs a calm, editorial-inspired design with a playful companion mascot named **Pip**, making the process of working through long text feel a little more engaging.

## Features

- **Three summary lengths** — choose Short, Balanced, or Detailed depending on how much context you need.
- **Multiple output formats** — view the result as a paragraph, bullet points, or a TL;DR.
- **Key-term highlighting** — surface recurring, meaningful terms in the source and summary.
- **Reading-time comparison** — see the estimated time required to read the original text versus the summary.
- **Time-saved insights** — view estimated reading time saved and summary statistics.
- **One-click copy** — copy the generated summary for use elsewhere.
- **Sample inputs** — try built-in examples for city streets, meeting notes, and a launch memo.
- **Pip, the interactive mascot** — a small companion with expressive reactions throughout the experience.
- **Responsive interface** — a custom-designed workspace for a focused reading experience.
- **Local progress** — selected usage statistics and notes-related state are stored in the browser.

## How it works

1. Paste an article, report, or set of meeting notes into the input area.
2. Select **Short**, **Balanced**, or **Detailed**.
3. Click **Summarize** (or use `Ctrl` / `⌘` + `Enter`).
4. Explore the result as a paragraph, bullets, or TL;DR.
5. Review key terms and reading-time insights, then copy your summary.

The current implementation uses an **extractive, in-browser summarization approach**: it analyses the text, ranks candidate sentences, and selects relevant parts of the original content. It does not require an external AI API key or a separate backend service for summarization.

**Input limit:** 12,000 characters. The app requires at least 25 words to generate a summary.

## Tech stack

| Technology | Purpose |
| --- | --- |
| [Next.js 16](https://nextjs.org/) | React framework and application structure |
| [React 19](https://react.dev/) | Interactive user interface |
| [TypeScript](https://www.typescriptlang.org/) | Type-safe project foundation |
| CSS | Custom visual design, animation, and responsive styling |
| Browser APIs | Clipboard interactions and local persistence |
| [Vercel](https://vercel.com/) | Deployment and hosting |

## Run locally

### Prerequisites

- [Node.js](https://nodejs.org/) (LTS recommended)
- npm

### Setup

```bash
# Clone the repository
git clone https://github.com/AV-AkshayPrasanna/Nunhoker.git

# Move into the project directory
cd Nunhoker

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run build` | Create a production build |
| `npm run start` | Start the production server |
| `npm run lint` | Run ESLint |

## Deployment

Nunhoker is deployed on Vercel.

**Live application:** https://nunhoker.vercel.app/

## Project structure

```
Nunhoker/
├── app/
│   ├── favicon.ico
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── public/
├── .gitignore
├── AGENTS.md
├── eslint.config.mjs
├── next.config.ts
├── package.json
├── package-lock.json
├── tsconfig.json
└── README.md
```

## Contributing

Suggestions, bug reports, and improvements are welcome. Feel free to open an issue or submit a pull request.

## Author

**AV-AkshayPrasanna**

- GitHub: [@AV-AkshayPrasanna](https://github.com/AV-AkshayPrasanna)
- Project: [Nunhoker](https://nunhoker.vercel.app/)

---

<div align="center">

**Less reading. More understanding.**

Made with care for people who have a lot to read.

</div>
