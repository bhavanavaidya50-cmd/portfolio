export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: 'Full Stack' | 'AI & ML' | 'IoT / Cloud' | 'Web & Interactive';
  description: string;
  longDescription: string;
  technologies: string[];
  features: string[];
  githubUrl?: string;
  liveUrl?: string;
  featured: boolean;
  architectureNotes?: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  type: string;
  responsibilities: string[];
  skills: string[];
  iconType: 'java' | 'ai';
}

export interface SkillCategory {
  category: string;
  description: string;
  skills: {
    name: string;
    level?: string;
    highlight?: boolean;
  }[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialUrl?: string;
  topics: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location?: string;
  year: string;
  score: string;
  highlights: string[];
}

export interface AchievementItem {
  id: string;
  title: string;
  category: string;
  description: string;
  icon: string;
}

export const PERSONAL_INFO = {
  name: "Bhavana Vaidya",
  title: "Aspiring Full Stack Java Developer",
  subtitles: [
    "Full Stack Java Developer",
    "Backend Developer",
    "AI Application Developer",
    "React Developer",
    "Problem Solver"
  ],
  location: "Bengaluru, Karnataka, India",
  email: "bhavanamvaidya@gmail.com",
  phone: "+91 8147359721",
  profileSummary: "I am an MCA graduate with strong expertise in Full Stack Development, Java, AI integration and Data Analytics. I have practical experience developing database-driven applications, REST APIs, AI-powered chatbots, intelligent conversational systems and responsive web applications. My goal is to build scalable, efficient and user-friendly software solutions.",
  heroIntro: "Passionate MCA graduate focused on building scalable web applications, intelligent AI-powered solutions and efficient backend systems. I enjoy transforming ideas into practical digital experiences using modern technologies.",
  github: "https://github.com/bhavanavaidya50-cmd",
  linkedin: "https://linkedin.com/in/bhavana-vaidya", // Configurable link
  status: "Open to full-time opportunities",
  verifiedStats: [
    { label: "MCA CGPA", value: "8.82 / 10" },
    { label: "Production & Major Projects", value: "6+" },
    { label: "REST Endpoints Built", value: "18+" },
    { label: "Certifications Earned", value: "5" }
  ]
};

export const HIGHLIGHT_CARDS = [
  {
    title: "Full Stack Development",
    description: "Designing end-to-end architectures from robust Java/Spring Boot backends to dynamic, accessible React frontends.",
    icon: "Layers"
  },
  {
    title: "AI & Intelligent Applications",
    description: "Engineering conversational AI agents using RAG architectures, FAISS vector search, and LLM orchestration.",
    icon: "Brain"
  },
  {
    title: "Database Management",
    description: "Optimizing relational schemas, transaction integrity, and low-latency querying with MySQL, PostgreSQL, Supabase, and Redis.",
    icon: "Database"
  },
  {
    title: "Problem Solving",
    description: "Applying structured algorithms, clean OOP patterns, and iterative debugging to solve real-world system bottlenecks.",
    icon: "Lightbulb"
  }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    category: "Programming Languages",
    description: "Core languages used for systems, enterprise backends, and scripting",
    skills: [
      { name: "Java", highlight: true },
      { name: "Python", highlight: true },
      { name: "C" },
      { name: "JavaScript", highlight: true }
    ]
  },
  {
    category: "Frontend Development",
    description: "Modern web interfaces, component architecture, and responsive styling",
    skills: [
      { name: "HTML5" },
      { name: "CSS3" },
      { name: "React.js", highlight: true },
      { name: "Next.js", highlight: true },
      { name: "Tailwind CSS", highlight: true }
    ]
  },
  {
    category: "Backend Development",
    description: "Server architecture, enterprise frameworks, and API engineering",
    skills: [
      { name: "Spring Boot", highlight: true },
      { name: "FastAPI", highlight: true },
      { name: "Node.js" },
      { name: "JDBC" },
      { name: "Hibernate", highlight: true },
      { name: "REST APIs", highlight: true }
    ]
  },
  {
    category: "Databases & Caching",
    description: "Relational data modeling, cloud databases, and high-speed in-memory caches",
    skills: [
      { name: "MySQL", highlight: true },
      { name: "PostgreSQL", highlight: true },
      { name: "Supabase", highlight: true },
      { name: "Redis", highlight: true }
    ]
  },
  {
    category: "AI & Machine Learning",
    description: "State-of-the-art LLM pipelines, vector embeddings, and retrieval",
    skills: [
      { name: "Retrieval-Augmented Generation (RAG)", highlight: true },
      { name: "FAISS", highlight: true },
      { name: "Llama Models", highlight: true },
      { name: "Semantic Search", highlight: true },
      { name: "LLM Integration", highlight: true }
    ]
  },
  {
    category: "Data Analytics",
    description: "Business intelligence, exploratory analysis, and data visualization",
    skills: [
      { name: "Power BI", highlight: true },
      { name: "Advanced Excel", highlight: true },
      { name: "Pandas" },
      { name: "NumPy" },
      { name: "Matplotlib" },
      { name: "Seaborn" },
      { name: "DAX" }
    ]
  },
  {
    category: "Cloud & Dev Tools",
    description: "Cloud infrastructure, containerization, version control, and environments",
    skills: [
      { name: "AWS", highlight: true },
      { name: "Docker", highlight: true },
      { name: "Git", highlight: true },
      { name: "GitHub" },
      { name: "Google Colab" },
      { name: "Visual Studio Code" }
    ]
  }
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "exp-1",
    role: "Advanced Java Development Trainee",
    organization: "Anudip Foundation",
    period: "July 2026 – November 2026",
    type: "Enterprise Training",
    iconType: "java",
    responsibilities: [
      "Completed intensive hands-on curriculum covering Core Java, Object-Oriented Programming (OOP), JDBC, Hibernate ORM, SQL, and Spring Boot architecture.",
      "Engineered database-driven applications implementing 10+ end-to-end CRUD operations with strict data constraints and transactional consistency.",
      "Developed modular Spring Boot microservices and RESTful applications featuring 8+ well-documented endpoints.",
      "Utilized Spring Inversion of Control (IoC), Dependency Injection, and Hibernate entities mapped to relational databases."
    ],
    skills: ["Java", "Spring Boot", "Hibernate ORM", "JDBC", "MySQL", "REST APIs", "OOP"]
  },
  {
    id: "exp-2",
    role: "AI-Powered Admissions Chatbot Intern",
    organization: "AIMS Institutes",
    period: "February 2026 – May 2026",
    type: "AI & Full Stack Internship",
    iconType: "ai",
    responsibilities: [
      "Engineered an AI-powered conversational admissions chatbot leveraging Retrieval-Augmented Generation (RAG), FAISS vector store, and open-source Llama LLMs.",
      "Architected and deployed a responsive full-stack application utilizing React.js, Next.js, and a high-performance Python FastAPI backend.",
      "Integrated semantic vector search and natural language intent classification to accurately resolve complex candidate queries.",
      "Implemented Redis and Celery message queues for asynchronous task delegation and non-blocking background query telemetry."
    ],
    skills: ["RAG", "FAISS", "Llama Models", "FastAPI", "React.js", "Next.js", "Redis", "Celery", "Supabase"]
  }
];

export const PROJECTS: Project[] = [
  {
    id: "project-1",
    title: "AI-Powered Admissions Chatbot",
    subtitle: "Conversational RAG Application for Academic Enquiries",
    category: "AI & ML",
    description: "An intelligent admissions assistant designed to automate student enquiries using Retrieval-Augmented Generation (RAG) and semantic vector search.",
    longDescription: "Built to eliminate high query backlogs during peak admission seasons. This platform ingests prospectus, fee structure, and eligibility documentation, indexes them via FAISS vector databases, and performs semantic search to supply verified context to Llama-based LLMs. The backend leverages FastAPI for low latency inference, while Redis and Celery handle asynchronous task workflows and conversational telemetry.",
    technologies: ["React.js", "Next.js", "FastAPI", "Supabase", "FAISS", "Llama Models", "Redis", "Celery"],
    features: [
      "Context-aware Retrieval-Augmented Generation (RAG) pipeline",
      "Sub-second semantic vector similarity search powered by FAISS",
      "Asynchronous queue management with Redis and Celery",
      "Persistent user sessions and conversation transcripts in Supabase",
      "Dynamic fallback for unrecognized queries to student help desks"
    ],
    architectureNotes: "FastAPI inference microservice decoupled from Next.js SSR frontend, communicating through authenticated REST contracts with Redis caching.",
    featured: true
  },
  {
    id: "project-2",
    title: "Healthcare Operations Management Platform",
    subtitle: "Enterprise Appointment Capacity & Dynamic Queue Engine",
    category: "Full Stack",
    description: "A comprehensive healthcare appointment capacity and queue management platform featuring patient registration, appointment scheduling, doctor availability management, and dynamic queue reporting.",
    longDescription: "Engineered with Java 21 and Spring Boot to streamline hospital OPD workflows. The system prevents overbooking through atomic slot allocation, handles live queue movements via real-time WebSockets, and enforces strict role-based access control with stateless JSON Web Tokens (JWT).",
    technologies: ["Java 21", "Spring Boot", "React", "TypeScript", "MySQL", "Hibernate", "JWT", "WebSockets"],
    features: [
      "Atomic appointment slot reservation preventing double booking",
      "Real-time patient queue telemetry and OPD display broadcast with WebSockets",
      "Role-Based Access Control (Admin, Doctor, Receptionist, Patient) via Spring Security & JWT",
      "Hibernate ORM data persistence with audited transactional boundaries",
      "Interactive analytics reporting on doctor utilization and patient wait times"
    ],
    architectureNotes: "Clean layered architecture (Controller, Service, Repository, DTO) built on modern Java 21 virtual threads and Spring Boot 3.",
    featured: true
  },
  {
    id: "project-3",
    title: "Smart Campus Monitoring System",
    subtitle: "Real-time IoT Environmental & Campus Health Telemetry",
    category: "IoT / Cloud",
    description: "A real-time IoT monitoring platform designed to monitor environmental conditions such as soil moisture and pH levels with interactive dashboards and automated alerts.",
    longDescription: "An end-to-end telemetry system capturing real-world sensory data through ESP32 microcontrollers deployed across campus grounds. Ingested payloads trigger serverless AWS Lambda functions via Amazon API Gateway, storing time-series measurements in DynamoDB and rendering real-time metric visualizer dashboards in React with Tailwind CSS.",
    technologies: ["React.js", "Tailwind CSS", "AWS Lambda", "API Gateway", "DynamoDB", "ESP32"],
    features: [
      "Live environmental telemetry gathering (Soil Moisture, Ambient Temp, pH levels)",
      "Serverless event-driven ingestion pipeline on AWS Lambda",
      "High-throughput NoSQL document persistence in Amazon DynamoDB",
      "Automated threshold alert dispatch when metrics breach safe operational bounds",
      "Responsive analytics dashboards with interactive time-window filters"
    ],
    architectureNotes: "Zero-server footprint architecture utilizing AWS Serverless Application Model (SAM) and ESP32 HTTP/MQTT clients.",
    featured: true
  },
  {
    id: "project-4",
    title: "Life Lines – The 24-Hour Puzzle",
    subtitle: "Adult-Focused Interactive Decision-Making Timeline Game",
    category: "Web & Interactive",
    description: "An adult-focused interactive decision-making puzzle game where players manage a 24-hour timeline, investigate clues, allocate resources and experience different consequences based on their decisions.",
    longDescription: "Life Lines explores consequential branching narratives through state machines and resource allocation mechanics. Built with Phaser 3 and modern JavaScript, players navigate through time-sensitive clues, stress-testing logical deduction and decision prioritization against a dynamic ticking clock.",
    technologies: ["JavaScript", "Phaser 3", "HTML5", "CSS3", "Vite"],
    features: [
      "Dynamic 24-hour non-linear timeline simulation engine",
      "Branching narrative state machine with multi-ending decision tree",
      "Resource allocation and clue deduction mechanics",
      "Rich audiovisual feedback and responsive canvas scaling",
      "Zero-latency client-side state persistence"
    ],
    githubUrl: "https://github.com/bhavanavaidya50-cmd/life-lines-24-hour-puzzle",
    liveUrl: "https://bhavanavaidya50-cmd.github.io/life-lines-24-hour-puzzle/",
    featured: true
  },
  {
    id: "project-5",
    title: "Pulsebound – The Hidden Path",
    subtitle: "Interactive 2D Physics Browser Platformer",
    category: "Web & Interactive",
    description: "An interactive browser game featuring an energy pulse mechanic, hidden platforms, enemies and multiple challenging levels.",
    longDescription: "Developed using Phaser.js, this arcade-style browser game introduces an energy wave mechanic that reveals cloaked platforms and unveils secret navigation corridors. Features custom collision detection, entity state machines, physics acceleration curves, and interactive level checkpoints.",
    technologies: ["JavaScript", "Phaser.js", "HTML5", "CSS3", "Vite"],
    features: [
      "Custom energy pulse mechanic unveiling concealed level geometry",
      "Tilemap collision matrix with arcade physics acceleration",
      "Dynamic enemy AI patrol patterns and hazard zones",
      "Multi-stage progressive difficulty levels",
      "Fluid 60 FPS animation loop with keyboard control mapping"
    ],
    githubUrl: "https://github.com/bhavanavaidya50-cmd/pulsebound",
    liveUrl: "https://bhavanavaidya50-cmd.github.io/pulsebound/",
    featured: true
  },
  {
    id: "project-6",
    title: "Data Analytics Career Path Website",
    subtitle: "Interactive Technical Learning Pathways & Roadmaps",
    category: "Full Stack",
    description: "A responsive multi-page website showcasing career opportunities, technical skills and learning pathways in data analytics.",
    longDescription: "An educational resource engineered to break down industry demands for data engineers, analysts, and business intelligence specialists. Features curated skill requirements, recommended learning progressions, tooling landscapes, and interactive roadmaps tailored for aspiring data practitioners.",
    technologies: ["HTML5", "CSS3", "JavaScript"],
    features: [
      "Curated role profiles (Data Analyst, BI Developer, Data Engineer)",
      "Interactive skill matrices covering SQL, Python, Excel, and Power BI",
      "Structured milestone roadmaps with milestone self-assessment checklists",
      "Fully responsive mobile-first typography and accessibility structure"
    ],
    featured: false
  }
];

export const EDUCATION: EducationItem[] = [
  {
    id: "edu-1",
    degree: "Master of Computer Applications (MCA)",
    institution: "Acharya Institute of Management and Science",
    location: "Bengaluru, Karnataka",
    year: "2026",
    score: "CGPA: 8.82 / 10.0",
    highlights: [
      "Specialized in Advanced Java Enterprise Architecture, AI Systems, Cloud Technologies, and Relational Databases.",
      "Graduated with distinction with top academic performance (CGPA 8.82/10.0).",
      "Led technical project teams developing enterprise backend systems and AI search integrations."
    ]
  },
  {
    id: "edu-2",
    degree: "Bachelor of Computer Applications (BCA)",
    institution: "SGS College",
    location: "Bhatkal, Karnataka, India",
    year: "2024",
    score: "CGPA: 8.85 / 10.0",
    highlights: [
      "Core foundation in Data Structures & Algorithms, Object-Oriented Programming with C/Java, Database Systems, and Web Engineering.",
      "Graduated with distinction with top academic performance (CGPA 8.85/10.0).",
      "Participated actively in college coding hackathons and technical symposiums.",
      "Represented the institution in regional athletics and academic competitions."
    ]
  }
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: "cert-1",
    title: "Data Analytics Certification",
    issuer: "ICT Academy",
    date: "March 2024",
    topics: ["Data Wrangling", "Exploratory Data Analysis", "Statistical Thinking", "Business Reporting"]
  },
  {
    id: "cert-2",
    title: "Python Training",
    issuer: "Besant Technologies",
    date: "June 2025",
    topics: ["Python Core & OOP", "Data Structures", "Scripting & Automation", "API Integration"]
  },
  {
    id: "cert-3",
    title: "Data Science for Python",
    issuer: "NPTEL",
    date: "March 2025",
    topics: ["NumPy", "Pandas", "Matplotlib", "Predictive Modeling Basics"]
  },
  {
    id: "cert-4",
    title: "Advanced Excel & Power BI",
    issuer: "VAP",
    date: "March 2025",
    topics: ["DAX Formulas", "Power Query ETL", "Executive Dashboards", "Pivot Modeling"]
  },
  {
    id: "cert-5",
    title: "AI-Driven World: Innovation, Automation & Human Empowerment",
    issuer: "ATAL FDP",
    date: "September 2025",
    topics: ["AI Ethics", "Automation Architectures", "Emerging LLM Technologies", "Human-in-the-loop AI"]
  }
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: "ach-1",
    title: "District-Level Athlete (Discus Throw & Shot Put)",
    category: "Sports & Athletics",
    description: "Represented district and college in competitive Track & Field athletic meets, achieving podium finishes in Discus Throw and Shot Put.",
    icon: "Medal"
  },
  {
    id: "ach-2",
    title: "Smart India Hackathon (SIH) Participation",
    category: "Technical Hackathons",
    description: "Competed in national-level problem statements, designing technical software solutions addressing real-world operational challenges under tight deadlines.",
    icon: "Award"
  },
  {
    id: "ach-3",
    title: "Inter-Collegiate Technical Events",
    category: "Competitive Coding & Tech",
    description: "Active participant and contributor in inter-collegiate tech symposiums, coding challenges, web design contests, and algorithmic relays.",
    icon: "Trophy"
  },
  {
    id: "ach-4",
    title: "Technical Workshops & Symposiums",
    category: "Continuous Learning",
    description: "Participated in specialized technical faculty development programs, cloud engineering workshops, and deep-learning seminars.",
    icon: "GraduationCap"
  }
];
