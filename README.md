# AI Debate Arena

Two AI agents debate a claim while the audience watches the reasoning unfold.

This repository is part of Asad Jehan Zeb's AI workflow engineering portfolio for freelance AI automation roles, especially the Mindrift AI Workflow Engineer track. It is designed to show how an LLM product can be structured as a repeatable workflow instead of a one-off chat prompt.

## Live demo

After GitHub Pages is enabled for this repository, the demo is available at:

`https://zanni098.github.io/ai-debate-arena/`

The hosted demo runs as a browser-safe simulation so it can be reviewed without private API keys. The architecture is ready to connect to real providers by adding the environment variables shown in `.env.example`.

## What it demonstrates

- Multi-agent debate simulator with Advocate, Skeptic, Judge, timed rounds, and a voteable transcript.
- Clear prompt-chain stages that can be tested and improved independently.
- Structured outputs that are suitable for downstream automation.
- A production-facing UI that explains the workflow by letting a reviewer run the pipeline.
- Documentation written for a client, hiring manager, or technical reviewer.

## Workflow

1. Convert the claim into a debate brief
2. Assign Advocate and Skeptic system prompts
3. Run timed turn-taking rounds
4. Track concessions and contradictions
5. Generate a judge summary
6. Let the viewer vote on the winner

## Why this matters for Mindrift

Demonstrates agent orchestration, persona prompts, turn-taking logic, streaming UX, and comparative evaluation.

Mindrift's Tendem-style work depends on reliable multi-step automations: data comes in messy, gets enriched, passes through prompt frameworks, returns structured artifacts, and improves through evaluation. This project is intentionally built around that pattern.

## Tech stack

- Next.js-ready React
- TypeScript
- Streaming response design
- Multi-agent prompts

## Architecture

```text
User claim -> debate planner -> two role prompts -> round controller -> transcript store -> judge prompt -> audience verdict
```

## Local development

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Environment

Copy `.env.example` to `.env.local` if you want to connect live APIs. The public demo does not require these values.

## Deployment

This repo includes `.github/workflows/pages.yml`. On every push to `main`, GitHub Actions builds the Vite app and deploys `dist/` to GitHub Pages.

If Pages is not active yet:

1. Open repository settings.
2. Go to Pages.
3. Set source to GitHub Actions.
4. Re-run the `Deploy GitHub Pages` workflow.

## About Asad

Asad Jehan Zeb is a project manager and developer from Mardan, Pakistan. He led E-study card from idea to product, generating roughly $50,000 in revenue through government education digitalization work, and is building Mjord, an agentic AI installation service for non-technical users.

This project exists to make that AI workflow experience visible in public GitHub form.
