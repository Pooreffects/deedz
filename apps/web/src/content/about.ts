// About page copy — first person. Experience entries reproduce the role,
// organisation and date information supplied by the owner (M4.1); where no
// dates were supplied, none are shown. Team work is described as contribution.

export const ABOUT_IDENTITY = {
  name: 'Mohamed Benabdellah',
  role: 'Full-stack Product Engineer',
  positioning:
    'I build product-focused software across the stack, shaping interfaces, application workflows and integrations around real user and business needs.',
  intro: [
    'I’m Mohamed Benabdellah, a full-stack product engineer. My work sits across the stack — interfaces, application workflows and the integrations behind them — shaped around what users and businesses actually need, rather than around a single technology.',
    'I’ve contributed to enterprise and B2B products, a corporate intranet in mid-modernisation, and client-facing sites I’ve built independently. DEEDZ is where I do that work directly: one engineer, accountable end to end, from the first specification to verified software.',
  ],
  practice: {
    label: 'The Practice',
    statement: 'DEEDZ — one engineer, end to end',
  },
} as const;

export interface ExperienceEntry {
  role: string;
  org: string;
  /** Supplied period, or undefined where none was supplied — never invented. */
  period?: string;
  bullets: string[];
}

export const ABOUT_EXPERIENCE_INTRO =
  'Four environments, one through-line: interfaces and integrations that hold up in production. What follows is what I contributed to — team outcomes described as mine only where the work was mine.';

export const ABOUT_EXPERIENCE: ExperienceEntry[] = [
  {
    role: 'Software Engineer',
    org: 'Yassir',
    bullets: [
      'Co-engineered an Nx-based proof of concept exploring a unified monorepo architecture for multiple React-based services.',
      'Worked on the integration boundaries between React frontends, a NestJS backend-for-frontend (BFF) and Go microservices.',
      'Contributed to evaluating React-based frontend alternatives to the existing architecture, weighing maintainability and developer experience.',
    ],
  },
  {
    role: 'Frontend Developer (B2B)',
    org: 'Almaahed International',
    bullets: [
      'Contributed to frontend development across React and Vue application environments for B2B products.',
      'Worked on authentication, data fetching and caching workflows using NextAuth, SWR and React Query.',
      'Integrated REST APIs and implemented application state management and form validation.',
      'Wrote unit tests with Jest and React Testing Library to support application reliability and maintainability.',
    ],
  },
  {
    role: 'Frontend Developer (Extended Contract)',
    org: 'Intelifox',
    bullets: [
      'Contributed to modernising a corporate intranet by migrating legacy jQuery interfaces toward reusable React components and dynamic routing.',
      'Integrated frontend functionality with existing C#/.NET backend services.',
      'Implemented frontend form validation and security-related features.',
    ],
  },
  {
    role: 'Frontend Developer Consultant',
    org: 'Independent / Freelance',
    bullets: [
      'Developed client-facing web applications and frontend experiences using JavaScript, TypeScript, React, Next.js and Nuxt.js.',
      'Built SEO-oriented SPAs and static websites, applying SSR and SSG strategies where appropriate.',
      'Developed reusable UI components and component libraries, including Storybook-based workflows.',
      'Worked on frontend performance improvements, including bundle-size analysis and performance-audit-led optimisation.',
    ],
  },
];

export const ABOUT_THINKING_INTRO =
  'Good software starts before code: with understanding the people who will use it and the constraints it has to live within. Product thinking isn’t a separate phase for me — it changes technical decisions. What to build first. What to keep simple. Where the system boundary belongs. What “done” has to prove.';

export interface ThinkingStep {
  title: string;
  body: string;
}

export const ABOUT_THINKING_STEPS: ThinkingStep[] = [
  {
    title: 'Understand the people and the workflow',
    body: 'I start with the real job: who uses this, how often, under what pressure, and what failure would cost them. Interfaces designed around actual workflows age better than ones designed around a feature list.',
  },
  {
    title: 'Clarify requirements and constraints',
    body: 'Budget, deadlines, legacy systems, team capacity — constraints are part of the design, not obstacles to it. Naming them early turns vague requests into decisions that can be engineered against.',
  },
  {
    title: 'Design interfaces and system boundaries',
    body: 'I think in boundaries: what the interface promises, what the API guarantees, where state lives. Clear boundaries make products easier to change — and they make trade-offs visible before they become expensive.',
  },
  {
    title: 'Build incrementally',
    body: 'Small, verified increments over big-bang delivery. Each step should leave the product usable and teach me something about the problem I didn’t know when I started.',
  },
  {
    title: 'Integrate, test and validate',
    body: 'Code that hasn’t been checked against the original need isn’t finished. I integrate early, test against the specification, and validate with the people the software is for.',
  },
];

export const ABOUT_METHOD = {
  title: 'Specification-led, agent-assisted — verification decides',
  body: 'Two methods shape how I work. Specification-led development: I write down intended behaviour before building, so “correct” is defined before it’s debated. And disciplined agentic engineering: AI coding agents assist with drafting and exploration, but specifications and tests — not the agent’s confidence — decide what ships. The methods support the engineering; they aren’t a substitute for it.',
} as const;

export interface Interest {
  title: string;
  body: string;
}

export const ABOUT_INTERESTS: Interest[] = [
  {
    title: 'Product thinking & interface architecture',
    body: 'How product decisions become interface structure — and how good architecture keeps options open as a product grows.',
  },
  {
    title: 'Full-stack web applications',
    body: 'Owning work from interface to API: React and TypeScript frontends, integrated with the services behind them.',
  },
  {
    title: 'Application modernisation',
    body: 'Moving established systems forward — including legacy jQuery interfaces toward React — without breaking the workflows people depend on.',
  },
  {
    title: 'Design systems & reusable interfaces',
    body: 'Component libraries and Storybook documentation that let teams build consistent interfaces quickly and confidently.',
  },
  {
    title: 'System integration & API-driven workflows',
    body: 'Designing the seams between interfaces and backend services — NestJS BFFs, Go services, and the contracts between them.',
  },
  {
    title: 'Practical AI & agentic tooling — exploring',
    body: 'Where AI genuinely improves a product or a developer workflow, tested against real requirements rather than hype. An area I’m actively exploring, not one I claim as a specialism.',
  },
];

export const ABOUT_EXPLORING = {
  intro:
    'DEEDZ is the identity I build under: an independent practice, and a public record of how I work. This site is one of the things I’m building — specified, designed and engineered by me, in the open.',
  items: [
    {
      title: 'DEEDZ itself',
      body: 'A one-engineer product practice: client work, and products and experiments built to a standard I’m willing to be judged by.',
    },
    {
      title: 'Specification-led development',
      body: 'Treating specifications as engineering artefacts — written before code, checked against after — and refining that discipline on real work.',
    },
    {
      title: 'Agentic engineering workflows',
      body: 'Learning where AI agents help, where they mislead, and how verification keeps the output accountable.',
    },
    {
      title: 'Interactive technical storytelling',
      body: 'Interfaces that explain systems, not just present them — including the cinematic creature scene on this page.',
    },
  ],
} as const;

export interface CreatureState {
  id: string;
  label: string;
  title: string;
  body: string;
}

export const ABOUT_CREATURE_STATES: CreatureState[] = [
  {
    id: 'curiosity',
    label: 'Curiosity',
    title: 'Every project starts with a question.',
    body: 'The creature begins alone beneath a single light. It represents the first step in my process: staying curious, paying attention to the problem, and resisting the urge to build before I understand what is needed.',
  },
  {
    id: 'understanding',
    label: 'Understanding',
    title: 'Then the relationships appear',
    body: 'Signals and structure gather around it. Understanding a problem means seeing how the pieces relate — users, workflows, data, constraints — before drawing a single boundary.',
  },
  {
    id: 'engineering',
    label: 'Engineering',
    title: 'Then it takes shape',
    body: 'The structure resolves into something coherent and buildable. That’s the job: turning understanding into a system with clear parts, honest limits, and room to grow.',
  },
];
