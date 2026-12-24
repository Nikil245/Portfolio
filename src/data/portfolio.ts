export const profile = {
  name: "Nikil S Suvarna",
  title: "AI & Full-Stack Developer",
  location: "Karnataka, India",
  intro:
    "I build web applications that connect what people see on screen with the systems behind it. My projects range from a voice-based practice room to an inventory dashboard for a saree business.",
  approach:
    "I start with the part of a task that people find difficult. For GDArena, that meant making it possible to practise a group discussion without having to organise a group.",
  learning:
    "I’m exploring how AI agents can work together, how to design reliable backends and how to choose the right data structures for a problem.",
  goal: "I’m looking for opportunities to build AI products and full-stack applications with an engineering team.",
  photo: "/images/profile/nikil.webp",
  email: "nikilsuvarna23@gmail.com",
  phone: "",
  resume: "/resume/nikil-s-suvarna-resume.pdf",
  available: true,
  availability: "Open to internships & entry-level roles",
  social: {
    GitHub: "https://github.com/Nikil245",
    LinkedIn: "https://www.linkedin.com/in/nikil-s-suvarna-26bb9037a/",
    Instagram: "https://www.instagram.com/nikil_suvarna/",
    LeetCode: "https://leetcode.com/u/Nikil_S_Suvarna/",
    HackerRank: "",
  },
};

export const skills = [
  {
    title: "Programming",
    items: ["Java", "Python", "JavaScript", "TypeScript", "SQL", "HTML", "CSS", "C"],
  },
  { title: "Frontend", items: ["React", "Next.js", "Tailwind CSS", "Three.js", "React Three Fiber"] },
  {
    title: "Backend",
    items: ["FastAPI", "Node.js", "Express.js", "REST APIs", "WebSockets", "JWT authentication"],
  },
  {
    title: "Artificial intelligence",
    items: [
      "Large language models",
      "AI agents",
      "Multi-agent orchestration",
      "LangGraph",
      "Prompt engineering",
      "Machine learning",
      "NumPy",
      "Pandas",
      "Natural language processing",
      "Scikit-learn",
      "Groq",
      "Whisper",
    ],
  },
  { title: "Databases", items: ["PostgreSQL", "Redis", "Firebase Firestore", "MongoDB", "MySQL"] },
  {
    title: "Developer tools",
    items: ["Git", "GitHub", "Docker", "Linux", "Postman", "JetBrains IDEs", "Kubernetes"],
  },
  {
    title: "Computer science",
    items: ["Data structures", "Algorithms", "Object-oriented programming", "Problem-solving"],
  },
];

export interface Milestone {
  date: string;
  title: string;
  description: string;
}
export const education = {
  college: "Mangalore Institute of Technology & Engineering",
  degree: "B.E. in Artificial Intelligence and Machine Learning Engineering",
  start: 2023,
};
export const journey: Milestone[] = [
  {
    date: "2020 — 2021",
    title: "Secondary school",
    description: "St Francis Xavier English Medium School, Udyavara, Udupi",
  },
  {
    date: "2022 — 2023",
    title: "Pre-university education",
    description: "Shamili PU College, Kidiyoor, Udupi",
  },
  {
    date: education.start + " — Present",
    title: education.college,
    description: education.degree,
  },
  {
    date: "Academic projects",
    title: "AI & full-stack development",
    description:
      "Building GDArena for voice-based discussion practice and working with a team of four on VidyaERP’s institutional workflows.",
  },
];
export const experience: Milestone[] = [];
export interface Credential {
  title: string;
  issuer: string;
  date?: string;
  url?: string;
  file?: string;
}
export const certifications: Credential[] = [
  { title: "Java", issuer: "PrepInsta", date: "Aug 2026", file: "/certificates/java.pdf" },
  {
    title: "Adobe University Hackathon · Participation",
    issuer: "Adobe / Unstop",
    date: "Aug 2026",
    file: "/certificates/adobe.webp",
  },
  {
    title: "The Complete Full-Stack Web Development Bootcamp",
    issuer: "Udemy",
    date: "Apr 2026",
    file: "/certificates/full-stack.pdf",
    url: "https://www.udemy.com/certificate/UC-5d90fde8-16c4-4b9b-80b5-9b226c1a794a/",
  },
  {
    title: "Introduction to Soft Computing",
    issuer: "NPTEL / IIT Kharagpur",
    date: "Mar 2026",
    file: "/certificates/soft-computing.pdf",
  },
  {
    title: "Generative AI: Introduction and Applications",
    issuer: "IBM / Coursera",
    date: "Oct 2025",
    file: "/certificates/generative-ai.pdf",
    url: "https://coursera.org/verify/M7HXU67GUW0Y",
  },
  {
    title: "The Complete Python Bootcamp From Zero to Hero in Python",
    issuer: "Udemy",
    date: "Jul 2025",
    file: "/certificates/python.pdf",
    url: "https://www.udemy.com/certificate/UC-21f19ccb-3bd2-4879-872b-4c24556513dc/",
  },
  { title: "Docker & Kubernetes: The Practical Guide", issuer: "Udemy" },
  { title: "Node.js Bootcamp", issuer: "LetsUpgrade" },
  { title: "AI Model Generation Workshop · Participation", issuer: "NxtWave" },
];
export const interests: { title: string; description: string; photo?: string }[] = [];
export const coding = {
  title: "Solving problems in Java.",
  description:
    "I use Java to practise data structures, algorithms and object-oriented programming. I’m especially interested in how the choice of data structure changes the complexity of a solution.",
};
export type Shot = { src: string; alt: string };
export interface Project {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  problem: string;
  solution: string;
  features: string[];
  stack: string[];
  architecture: [string, string][];
  contributions?: string;
  challenge: string;
  lessons: string;
  results?: string;
  screenshots: Shot[];
  video?: string;
  github?: string;
  live?: string;
  team?: number;
}
const arenaShots = [
  ["01-room-3d", "3D round table with AI participants in a live discussion"],
  ["02-setup", "Room setup with discussion topic, duration and participant count"],
  ["03-join-mic-check", "Participant roles and microphone check before joining"],
  ["04-lobby", "Waiting in the 3D lobby before the discussion"],
  ["05-room-2d", "Alternative 2D seating layout and speaker queue"],
  ["06-transcript-scores", "Transcript and feedback for individual turns"],
  ["07-leaderboard", "Live leaderboard with speaker scores"],
  ["08-moderator-panel", "Moderator controls and score adjustments"],
  ["09-results", "End-of-session report and participant evaluations"],
  ["10-mic-recording", "Recording a spoken response at the table"],
];

export const projects: Project[] = [
  {
    slug: "gdarena",
    title: "GDArena",
    subtitle: "AI-Powered Group Discussion Simulator",
    description:
      "A voice-based practice room where students join a 3D round table, debate with AI participants and get feedback on each turn.",
    problem:
      "A placement discussion tests how well you listen, respond and make space for others. Practising alone rarely gives you a chance to do any of those things.",
    solution:
      "Choose a topic, set a timer and invite AI speakers with distinct voices and personalities. Raise your hand to join the queue, follow the subtitles and review a transcript with personalised feedback when the discussion ends.",
    features: [
      "Real-time voice discussions",
      "Interactive 3D round table and 2D view",
      "AI personalities and voices",
      "Raise-hand queue and moderator controls",
      "Live subtitles and transcripts",
      "Per-turn scoring",
      "Live leaderboard",
      "Personalised performance analysis",
    ],
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "React Three Fiber",
      "Three.js",
      "Python",
      "FastAPI",
      "WebSockets",
      "Groq",
      "Whisper",
    ],
    architecture: [
      [
        "Discussion room",
        "Next.js and React present the controls, live transcript and scores alongside a React Three Fiber scene.",
      ],
      [
        "Session control",
        "FastAPI and WebSockets connect room events to a server-synchronised timer and speaking queue.",
      ],
      [
        "Speech & feedback",
        "Whisper transcribes speech. Groq’s language and speech models power replies, distinct voices and evaluation.",
      ],
    ],
    contributions:
      "I built the voice-based discussion platform, the 3D table, the speaking queue and moderator controls. I integrated speech recognition, language models and text-to-speech, then implemented per-turn scoring, the leaderboard and final reports.",
    challenge:
      "The microphone, active speaker, subtitles and timer all have to agree on whose turn it is. A shared queue and server clock keep the room coordinated as AI and human speakers alternate.",
    lessons:
      "Feedback is easier to interpret when it points to a specific turn. Pairing the transcript with scores for relevance, clarity, content and teamwork gives the final report context.",
    screenshots: arenaShots.map(([name, alt]) => ({
      src: "/images/projects/gdarena/" + name + ".webp",
      alt,
    })),
    video: "/videos/gdarena.mp4",
    github: "https://github.com/Nikil245/GDArena",
    live: "https://gdarena-4h9r.onrender.com",
  },
  {
    slug: "vidyaerp",
    title: "VidyaERP",
    subtitle: "Multi-Agent Workflow Orchestration System for Educational Institutions",
    description:
      "An educational ERP that routes requests from students, faculty and administrators to specialised AI agents. The interface and demo use the project name MAWOS.",
    problem:
      "Timetables, placement filters and scholarship decisions depend on different records and rules. The same question can require different actions depending on who asks it.",
    solution:
      "A registrar can ask what needs attention today. The assistant lists overdue approvals and attendance issues, shows how it reached its answer and lets the registrar hand a task to a specialist agent for review.",
    features: [
      "Approval before changes take effect",
      "Multi-agent orchestration",
      "Conversational assistant",
      "Academic timetable management",
      "Placement filtering",
      "Scholarship prediction",
      "Faculty and administrative workflows",
      "Role-based dashboards",
    ],
    stack: ["Python", "FastAPI", "React", "PostgreSQL", "Redis", "LangGraph", "Docker", "Scikit-learn"],
    team: 4,
    architecture: [
      [
        "Interface",
        "React dashboards provide different entry points for students, faculty and administrators.",
      ],
      [
        "Orchestration",
        "FastAPI services and LangGraph coordinate task routing between specialist agents. Scikit-learn supports prediction tasks.",
      ],
      [
        "Infrastructure",
        "The service stack uses PostgreSQL, Redis and Docker for data, shared state and deployment.",
      ],
    ],
    contributions:
      "I’m working on the platform in a team of four, developing backend services and machine learning models for academic workflows.",
    challenge:
      "A request may touch several departments. The system has to pick the right agent and preserve the user’s role and context across handoffs.",
    lessons:
      "Mapping a workflow by role, inputs and expected output makes it easier to decide where a specialist agent is useful and where a fixed rule is enough.",
    screenshots: [
      {
        src: "/images/projects/vidyaerp/overview.webp",
        alt: "Institutional overview with student, faculty and campus metrics",
      },
      {
        src: "/images/projects/vidyaerp/assistant.webp",
        alt: "Registrar asking the assistant for urgent decisions alongside a live execution log",
      },
      {
        src: "/images/projects/vidyaerp/timetable.webp",
        alt: "Weekly class timetable with scheduled lectures and labs",
      },
      {
        src: "/images/projects/vidyaerp/placements.webp",
        alt: "Placement drives, hiring stages and placement analytics",
      },
      {
        src: "/images/projects/vidyaerp/student.webp",
        alt: "Student dashboard with attendance, classes and a personal assistant",
      },
      {
        src: "/images/projects/vidyaerp/faculty.webp",
        alt: "Department dashboard with upcoming classes and faculty tasks",
      },
    ],
    video: "/videos/vidyaerp.mp4",
    live: "https://vidyaerp.onrender.com/login",
  },
  {
    slug: "colour-your-drape",
    title: "Colour Your Drape",
    subtitle: "Business Management Dashboard",
    description:
      "A full-stack dashboard for a saree startup that brings inventory, orders, customers and business analytics into one place.",
    problem:
      "Spreadsheet-based tracking made it difficult to connect an order to the correct brand, material and colour, then use those same records to understand sales.",
    solution:
      "Use a single inventory selection flow when recording orders. The dashboard turns those records into views of sales, profit trends and top-selling brands.",
    features: [
      "JWT authentication with HTTP-only cookies",
      "Inventory by brand, material and colour",
      "Order and customer management",
      "Interactive business analytics",
      "Chart.js visualisations",
      "Validated REST APIs",
      "Firebase Firestore",
      "Password hashing with bcrypt",
    ],
    stack: ["React", "Node.js", "Express", "Firebase Firestore", "JWT", "Chart.js", "bcrypt"],
    architecture: [
      [
        "Dashboard",
        "React handles inventory selection and order entry. Chart.js visualises sales and profit trends.",
      ],
      [
        "API",
        "Node.js and Express provide rate-limited REST endpoints with server-side validation and JWT authentication.",
      ],
      ["Data", "Firebase Firestore holds business records used for inventory management and reporting."],
    ],
    contributions:
      "I built the dashboard and REST APIs, implemented authentication with HTTP-only cookies and bcrypt, and connected inventory selection to the analytics views.",
    challenge:
      "A material or colour that is valid for one brand may be invalid for another. The inventory flow narrows the choices as the user makes each selection, with validation on the server.",
    lessons:
      "Reporting starts at order entry. Consistent product attributes make it possible to group orders by brand and compare sales over time.",
    results:
      "The dashboard replaced spreadsheet-based tracking with centralised order, inventory and customer management.",
    screenshots: [
      {
        src: "/images/projects/colour-your-drape/dashboard.webp",
        alt: "Sales and profit trends, platform split and top-selling brands",
      },
      {
        src: "/images/projects/colour-your-drape/inventory.webp",
        alt: "Stock quantities by brand, material and colour",
      },
      {
        src: "/images/projects/colour-your-drape/orders.webp",
        alt: "New order form with customer details and item selection",
      },
      {
        src: "/images/projects/colour-your-drape/customers.webp",
        alt: "Customer directory with order counts and repeat purchases, identifying fields hidden",
      },
      {
        src: "/images/projects/colour-your-drape/reports.webp",
        alt: "Custom date range and printable business summary",
      },
      { src: "/images/projects/colour-your-drape/login.webp", alt: "Colour Your Drape sign-in screen" },
    ],
    github: "https://github.com/Nikil245/color_your_drape",
    live: "https://colour-your-drape-frontend.onrender.com/login",
  },
];
