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
  screenshots: string[];
};

// Add the confirmed repository, deployment, and screenshot URLs here.
export const projects: Project[] = [
  {
    slug: "nura-app-builder",
    number: "01",
    name: "Nura App Builder",
    type: "AI · App builder",
    description: "An AI coding agent that builds and modifies web apps from natural-language prompts, with live activity updates and previews inside isolated cloud sandboxes.",
    overview: "Nura App Builder is an AI-powered workspace for turning a written product idea into a working web app. A user describes the experience they want, selects a supported language model, and can ask the agent to create or refine the app in follow-up prompts. Generated React code runs inside an isolated E2B cloud sandbox, where the app can be previewed as it develops. The product also includes live activity updates so the user can follow the build process. Its documented backend uses PostgreSQL with Drizzle for structured data, Redis queues for background work, and Cloudflare R2 for file storage.",
    tags: ["AI app builder", "LLMs", "Cloud sandboxing"],
    features: ["Create a first version of a React app from a plain-language product brief", "Iterate on the generated app with follow-up instructions", "Choose among Gemini, DeepSeek, OpenAI-compatible, and Anthropic model providers", "Watch agent activity and preview the running app in an isolated E2B sandbox", "Use a backend architecture with PostgreSQL, Drizzle, Redis queues, and Cloudflare R2"],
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
    overview: "CodeArena is an online coding practice platform built around the problem-solving workflow: find a challenge, write a solution, run it, and review the result. Its interface brings problem statements together with a Monaco code editor, custom input, test cases, and submission history. The project also supports contests and uses Judge0 alongside a separate code runner for execution. According to its repository documentation, each run starts in a fresh Docker container, keeping submitted code isolated from the main application server.",
    features: ["Browse coding problems and take part in contests", "Write and edit solutions in the Monaco editor", "Run solutions against provided test cases or custom input", "Submit code through Judge0 and the separate code runner", "Review past submissions and isolate executions in fresh Docker containers"],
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
    overview: "The Real-Time Collaboration Platform is a shared drawing workspace where multiple people can work on the same canvas together. Users join a room to collaborate, and canvas changes are synchronized through a dedicated WebSocket service so collaborators can see updates as they happen. The project is organized as a Turborepo with separate Next.js web apps, an HTTP backend, and a WebSocket backend. Prisma and PostgreSQL provide the shared data layer, while Kubernetes manifests describe how the services can be deployed.",
    features: ["Create and join shared rooms for collaborative drawing", "Synchronize canvas activity between participants over WebSockets", "Keep the web apps, HTTP API, and WebSocket service as separate components", "Store application data with Prisma and PostgreSQL", "Deploy the services using the included Kubernetes manifests"],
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
    overview: "LearnHub is an online learning marketplace that brings course discovery, purchasing, and course administration into one application. Learners can explore the course catalog, review available learning options, and purchase courses through a Stripe-powered checkout flow. Administrators use a dashboard to manage the course listings shown to learners. The application is built with a React frontend and a Node.js and Express backend, with MongoDB supporting its data storage. The result is a full-stack foundation for presenting courses and handling the core purchase workflow.",
    features: ["Browse a catalog of available online courses", "Purchase courses through the Stripe payment flow", "Manage and update course listings from the admin dashboard", "Connect the React interface to a Node.js and Express backend", "Store course and application data in MongoDB"],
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
    overview: "NEURA-AI is a Python voice assistant designed to take spoken requests and help carry them out. It combines speech recognition for understanding voice input, Gemini for conversational responses, and text-to-speech for spoken replies. For browser-based tasks, it uses Selenium to interact with web pages. The project also includes local JSON memory for retaining information between interactions and Google API integrations for connected workflows. Together, these parts let the assistant move from a spoken instruction to a conversational response or an automated browser action.",
    features: ["Capture and interpret spoken commands", "Generate conversational responses with Google Gemini", "Speak responses aloud using text-to-speech", "Automate browser workflows with Selenium", "Retain local information in JSON memory and connect to Google APIs"],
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
