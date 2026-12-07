export type Project = {
  slug: string;
  number: string;
  name: string;
  type: string;
  description: string;
  overview: string;
  tags: string[];
  features: string[];
  technology: string[];
  githubUrl?: string;
  liveUrl?: string;
  videoUrl?: string;
  screenshots: string[];
};

// Add the confirmed repository, deployment, video, and screenshot URLs here.
export const projects: Project[] = [
  {
    slug: "nura-app-builder",
    number: "01",
    name: "Nura App Builder",
    type: "AI · App builder",
    description: "An AI coding agent that builds and modifies web apps from natural-language prompts, with live activity updates and previews inside isolated cloud sandboxes.",
    overview: "Nura App Builder turns a plain-language idea into a working React application. It supports several LLM providers and runs generated code in E2B cloud sandboxes, so users can follow the agent’s activity and preview the result as it develops. The repository also documents a PostgreSQL and Drizzle data layer, Redis queues, and Cloudflare R2 storage.",
    tags: ["AI app builder", "LLMs", "Cloud sandboxing"],
    features: ["Generate and modify apps from natural-language prompts", "Choose from Gemini, DeepSeek, OpenAI-compatible, and Anthropic models", "Preview generated apps running in isolated E2B sandboxes"],
    technology: ["React", "TypeScript", "Vite", "Elysia", "LLMs", "RAG", "E2B", "PostgreSQL", "Drizzle ORM", "Redis", "Cloudflare R2"],
    githubUrl: "https://github.com/arpitm797/Nura-App-Builder",
    liveUrl: "https://nura-app-builder.vercel.app",
    screenshots: [],
  },
  {
    slug: "codearena",
    number: "02",
    name: "CodeArena",
    type: "Developer tools · Coding platform",
    description: "A Codeforces-inspired coding platform with problem practice, contests, submissions, and custom code execution.",
    overview: "CodeArena brings coding problems, a Monaco editor, custom input, test cases, and submission history into one practice platform. The README documents a separate code runner that starts a fresh Docker container for each execution, sandboxing submitted code away from the app server.",
    features: ["Solve problems in a Monaco code editor", "Run custom input and test cases through Judge0 and the code runner", "Isolate code execution in fresh Docker containers and review submissions"],
    technology: ["Next.js", "TypeScript", "Monaco Editor", "Prisma", "PostgreSQL / Neon", "Judge0", "Docker sandboxing"],
    githubUrl: "https://github.com/arpitm797/CodeArena",
    liveUrl: "https://code-arena-topaz.vercel.app",
    tags: ["Problem solving", "Submissions", "Code execution"],
    screenshots: [],
  },
  {
    slug: "real-time-collaboration",
    number: "03",
    name: "Real-Time Collaboration Platform",
    type: "Full stack · Collaboration",
    description: "A collaborative drawing and whiteboard app with shared rooms and WebSocket-powered synchronization.",
    overview: "This Excalidraw-inspired platform lets people draw together on a shared canvas. Its repository separates Next.js web apps, an HTTP backend, and a WebSocket backend, with Prisma and PostgreSQL for shared data. Kubernetes deployment manifests are included in the repository.",
    features: ["Collaborate on drawings in shared rooms", "Synchronize canvas activity over WebSockets", "Deploy separate HTTP and WebSocket services with Kubernetes manifests"],
    technology: ["Next.js", "React", "Node.js", "WebSockets", "Prisma", "PostgreSQL", "Turborepo", "Kubernetes"],
    githubUrl: "https://github.com/arpitm797/Real-Time-Drawing-Collaboration-Platform",
    tags: ["Live sync", "Rooms", "Persistent data"],
    liveUrl: "https://real-time-drawing-collaboration-pla.vercel.app/",
    screenshots: [],
  },
  {
    slug: "learnhub",
    number: "04",
    name: "LearnHub",
    type: "Full stack · Course selling website",
    description: "LearnHub is a full-stack course-selling website for discovering and purchasing courses, with an admin dashboard for managing listings.",
    overview: "LearnHub pairs a learner-facing course catalog and purchase flow with administration tools for managing course listings. The repository uses a React frontend with Stripe integration and a Node.js and Express backend backed by MongoDB.",
    features: ["Browse and purchase online courses", "Manage course listings through an admin dashboard", "Handle payments with Stripe"],
    technology: ["React", "React Router", "Node.js", "Express", "MongoDB", "Stripe React SDK", "React Hot Toast"],
    githubUrl: "https://github.com/arpitm797/Course-Selling-Application",
    tags: ["Course catalog", "Admin tools", "Authentication"],
    liveUrl: "https://course-selling-application-psi.vercel.app",
    screenshots: [],
  },
  {
    slug: "nura-virtual-assistant",
    number: "05",
    name: "Nura Virtual Assistant",
    type: "AI · Voice assistant · Automation",
    description: "A Python voice assistant powered by Gemini, with speech interaction, local memory, and Selenium-based browser automation.",
    overview: "NEURA-AI accepts natural-language voice commands, uses Google Gemini for conversation, and automates browser tasks with Selenium. Its repository also includes local JSON memory and Google API integrations.",
    features: ["Talk to the assistant using voice commands", "Use Gemini for conversational responses", "Automate browser workflows with Selenium and retain local memory"],
    technology: ["Python", "Google Gemini API", "SpeechRecognition", "pyttsx3", "Selenium", "Google API Client", "JSON memory"],
    githubUrl: "https://github.com/arpitm797/NEURA-AI",
    tags: ["Voice assistant", "Automation", "Persistent memory"],
    screenshots: [],
  },
];

// Public contact links used across the portfolio.
export const contact = {
  email: "arpitmishra797@gmail.com",
  linkedin: "https://www.linkedin.com/in/arpit-mishra-754432323",
  phone: "+919140738816",
  github: "https://github.com/arpitm797?tab=repositories",
};
