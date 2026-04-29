export const project = {
  "slug": "ai-debate-arena",
  "name": "AI Debate Arena",
  "tagline": "Two AI agents debate a claim while the audience watches the reasoning unfold.",
  "accent": "#8a3ffc",
  "secondary": "#00a6a6",
  "persona": "founders, students, and teams testing arguments",
  "repoPitch": "Multi-agent debate simulator with Advocate, Skeptic, Judge, timed rounds, and a voteable transcript.",
  "roleFit": "Demonstrates agent orchestration, persona prompts, turn-taking logic, streaming UX, and comparative evaluation.",
  "inputLabel": "Enter a claim",
  "sampleInput": "Small startups should use AI agents before hiring an operations team.",
  "cta": "Start debate",
  "stages": [
    "Convert the claim into a debate brief",
    "Assign Advocate and Skeptic system prompts",
    "Run timed turn-taking rounds",
    "Track concessions and contradictions",
    "Generate a judge summary",
    "Let the viewer vote on the winner"
  ],
  "outputs": [
    {
      "label": "Advocate",
      "text": "Automation gives a small team leverage before payroll risk rises."
    },
    {
      "label": "Skeptic",
      "text": "Poorly scoped agents can create invisible operational debt."
    },
    {
      "label": "Judge",
      "text": "Advocate wins on leverage, Skeptic wins on risk controls. Best answer: staged adoption."
    }
  ],
  "stack": [
    "Next.js-ready React",
    "TypeScript",
    "Streaming response design",
    "Multi-agent prompts"
  ],
  "architecture": "User claim -> debate planner -> two role prompts -> round controller -> transcript store -> judge prompt -> audience verdict"
} as const;
