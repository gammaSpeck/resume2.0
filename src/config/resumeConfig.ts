// Resume Configuration
// Edit this file to customize your resume

export const personalInfo = {
  firstName: "Madhusoodhanan",
  lastName: "KM",
  title: "Principal Engineer | Agentic AI, Platform and Full-Stack",
  avatar: "md.jpeg", // Place this file in src/assets. Shown on the website only, never in the PDF
  summary:
    "Hands-on Principal Engineer with 7+ years building production software, now focused on LLM agents and the platforms they run on. Builds agents with evals and guardrails, and designed the release process used by every service repo at Louisa AI. Works across TypeScript, Python, AWS and Kubernetes, leads small teams and has run customer-facing demos.",
  pdfFilename: "madhu-km-resume.pdf" // This will be used for both download and generation
};

export const contactInfo: { title: string; link?: string }[] = [
  { title: "tech@madhukm.com", link: "mailto:tech@madhukm.com" },
  { title: "+91-9738575801", link: "tel:+919738575801" },
  {
    title: "linkedin.com/in/madhusoodhanan-km",
    link: "https://www.linkedin.com/in/madhusoodhanan-km"
  },
  { title: "github.com/gammaSpeck", link: "https://github.com/gammaSpeck" },
  { title: "Bengaluru, India" }
];

export const experience: {
  company: string;
  title: string;
  timeline: string;
  note?: string;
  bullets: string[];
}[] = [
  {
    company: "Louisa AI",
    title: "Principal Engineer",
    timeline: "Mar 2025 - Present",
    note: "B2B relationship-intelligence platform. Technical lead for 3 developers and 4 interns, fully remote.",
    bullets: [
      "Built Lobo, a Slack-based LLM agent (TypeScript, Mastra, Vertex AI) that runs releases across GitHub Actions and Airflow, replacing manual triggers and monitoring. It has run 6+ full releases and 12+ hotfixes; people approve each start.",
      "Wrote Lobo's evals (47 scenarios, 11 custom scorers, a separate LLM judge). When ~250 red-team runs showed that prompts alone failed, moved guardrails into code; six attack types then fell to zero successes in small retests.",
      "Designed the release process every service repo now shares (automatic versioning, reusable GitHub Actions workflows), with one DevOps engineer. Releases went from about weekly to same-day, and new environments from 1 week to 1 day.",
      "Designed a relationship-scoring system (embeddings, Databricks, PostgreSQL) and took it to production with a 3-person team in about a year. It generated 1.4B+ scores; limiting it to the pairs users needed cut estimated run cost by 97%+.",
      "Shipped an AI agent that finds warm introductions into target companies, plus MCP servers for Gmail and Google Drive.",
      "Created a coding agent that turns a scoped bug ticket into a review-ready pull request in about 20 minutes, unattended.",
      "Decoupled AI inference from Databricks with adapters that let batch jobs switch between AWS Bedrock and Vertex AI.",
      "Mentored an engineer from intern to owning their own pod, and made the team's intern-to-full-time hiring decisions."
    ]
  },
  {
    company: "Ollion",
    title: "Lead Product Developer",
    timeline: "Apr 2023 - Mar 2025",
    bullets: [
      "Led the year-long Vue 2 to Vue 3 migration of DataPipes, a cloud data platform, and trained and managed new hires.",
      "Ran the technical demos at a Snowflake partner event in Manila, generating pilot interest from a bank."
    ]
  },
  {
    company: "Ollion",
    title: "Senior Developer",
    timeline: "Apr 2022 - Apr 2023",
    bullets: [
      "Owned the DataPipes front end and cut hot-reload time from ~10 seconds to ~100 ms by moving from Webpack to Vite.",
      "Wrote the Python/FastAPI code that ran new connectors on Airflow, for a platform with 80+ data connectors."
    ]
  },
  {
    company: "Ollion",
    title: "Developer",
    timeline: "May 2021 - Apr 2022",
    bullets: [
      "Built shared front-end components and REST APIs, and moved JavaScript code to TypeScript."
    ]
  },
  {
    company: "Cardinal Health",
    title: "Associate Software Engineer",
    timeline: "Jun 2019 - May 2021",
    bullets: [
      "Created the on-call team's CLI for restarting unhealthy AWS servers, cutting fixes from 30+ minutes to under 1 minute.",
      "Launched the Admin Console MVP and built Node.js and React services on Kubernetes under HIPAA data controls."
    ]
  },
  {
    company: "Cardinal Health",
    title: "Software Engineering Intern",
    timeline: "Jan 2019 - Jun 2019",
    bullets: ["Developed Serverless Framework microservices and a shared library of reusable modules."]
  }
];

export const projects: {
  name: string;
  description: string;
  links: { title: string; link: string }[];
}[] = [
  {
    name: "3rdAI, founding engineer (freelance)",
    description:
      "Sole engineer on a semantic lyric search and playlist platform: ~337K songs in 129 languages, PostgreSQL with pgvector, RAG agents, a Python data pipeline and AWS infrastructure in Terraform. Live, with private access.",
    links: []
  },
  {
    name: "AI Influencer Marketing Platform",
    description:
      "Co-built by a team of four in 21 days: creator search, voice negotiation, contracts. Top 10 of 3,497 in the 100x Buildathon.",
    links: [
      {
        title: "Demo video",
        link: "https://www.loom.com/share/7f73e5f25cf44b809f45a316c49a24f0"
      },
      {
        title: "Article",
        link: "https://medium.com/@hjqwjc/how-to-launch-an-ai-product-in-21-days-371c71b2f794"
      }
    ]
  },
  {
    name: "ExTrack, open-source expense tracker",
    description:
      "Offline-first React and TypeScript app with no accounts or backend, and client-side encrypted backups.",
    links: [
      { title: "extrack.madhukm.com", link: "https://extrack.madhukm.com" },
      {
        title: "github.com/gammaSpeck/expense-tracker",
        link: "https://github.com/gammaSpeck/expense-tracker"
      }
    ]
  }
];

export const skills = [
  {
    name: "AI and agents",
    items:
      "LLMs, AI agents, RAG, MCP, evals, LLM-as-judge, guardrails, human-in-the-loop, LLM tracing, embeddings, pgvector, Mastra, Pydantic AI, Vercel AI SDK, AWS Bedrock, Vertex AI"
  },
  {
    name: "Languages and frontend",
    items: "TypeScript, JavaScript, Python, Shell, React, Vue, Next.js, Vite, Playwright, PWA"
  },
  {
    name: "Backend and data",
    items:
      "Node.js, Bun, Hono, NestJS, FastAPI, PostgreSQL, Redis, Neo4j, Airflow, Spark, Databricks"
  },
  {
    name: "Cloud and DevOps",
    items: "AWS, GCP, Kubernetes, Docker, Helm, Terraform, GitHub Actions, CI/CD, Grafana k6"
  }
];

export const education = [
  { degree: "B.E. Computer Science & Engineering", school: "CMRIT", timeline: "2015 - 2019" }
];

export const themeSettings = {
  primaryColor: "#1867C0",
  backgroundColor: "#fff",
  textColor: "#000"
};
