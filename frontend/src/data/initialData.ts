import { Profile, Skill, Project, Experience, Education, Certification, CodingProfile } from '../types/portfolio';

export const initialProfile: Profile = {
  fullName: "Ruchith Macha",
  headline: "Full-Stack Software Developer & AI/ML Systems Builder",
  bio: "Computer Science undergraduate at Anurag University (Class of 2028) engineering robust full-stack applications with React, Java Spring Boot, FastAPI, and Node.js. Passionate about machine learning pipelines, high-concurrency backend services, and clean scalable systems.",
  aboutDetails: [
    "I'm an undergraduate software engineer who thrives at the intersection of performant backend architectures and elegant, responsive interfaces.",
    "My hands-on engineering spans production-ready REST APIs, microservices with Java Spring Boot & FastAPI, real-time doctor appointment engines, credit appraisal ML platforms, and MERN stack systems.",
    "Beyond pure code, I lead technical content creation for 500+ members at the IEEE Computer Society AU CEG Student Branch and coordinate large-scale events for Malai Club, honing my communication, cross-functional leadership, and product mindset."
  ],
  avatarUrl: "/assets/ruchith-portrait.jpg",
  email: "macharuchith1@gmail.com",
  phone: "+91 6305239230",
  location: "Hyderabad, Telangana, India",
  githubUrl: "https://github.com/Ruchith4560",
  linkedinUrl: "https://www.linkedin.com/in/ruchith-macha",
  leetcodeUrl: "https://leetcode.com/u/macha_ruchith/",
  hackerrankUrl: "https://www.hackerrank.com/profile/24eg105q45",
  resumeUrl: "/assets/Ruchith_Macha_Resume.pdf",
  yearsOfExperienceText: "3rd Year",
  projectsCompletedText: "19+ Repos",
  communityMembersText: "500+ Members"
};

export const initialSkills: Skill[] = [
  // Programming Languages
  { name: "Java (JDK 21)", categoryName: "Programming Languages", level: "Proficient", isFeatured: true },
  { name: "Python", categoryName: "Programming Languages", level: "Proficient", isFeatured: true },
  { name: "C++", categoryName: "Programming Languages", level: "Intermediate", isFeatured: true },
  { name: "C", categoryName: "Programming Languages", level: "Intermediate", isFeatured: false },
  { name: "JavaScript (ES6+)", categoryName: "Programming Languages", level: "Proficient", isFeatured: true },
  { name: "TypeScript", categoryName: "Programming Languages", level: "Intermediate", isFeatured: true },
  { name: "SQL", categoryName: "Programming Languages", level: "Proficient", isFeatured: true },

  // Backend Development
  { name: "Java Spring Boot", categoryName: "Backend Development", level: "Proficient", isFeatured: true },
  { name: "FastAPI", categoryName: "Backend Development", level: "Proficient", isFeatured: true },
  { name: "Node.js & Express.js", categoryName: "Backend Development", level: "Proficient", isFeatured: true },
  { name: "RESTful API Design", categoryName: "Backend Development", level: "Proficient", isFeatured: true },
  { name: "JWT Authentication", categoryName: "Backend Development", level: "Proficient", isFeatured: true },
  { name: "Spring Security", categoryName: "Backend Development", level: "Intermediate", isFeatured: false },
  { name: "Microservices Concepts", categoryName: "Backend Development", level: "Intermediate", isFeatured: false },

  // Frontend Development
  { name: "React.js", categoryName: "Frontend Development", level: "Proficient", isFeatured: true },
  { name: "Vite", categoryName: "Frontend Development", level: "Proficient", isFeatured: false },
  { name: "Tailwind CSS", categoryName: "Frontend Development", level: "Proficient", isFeatured: true },
  { name: "HTML5 & Modern CSS", categoryName: "Frontend Development", level: "Proficient", isFeatured: false },
  { name: "Framer Motion", categoryName: "Frontend Development", level: "Intermediate", isFeatured: false },
  { name: "Bootstrap", categoryName: "Frontend Development", level: "Proficient", isFeatured: false },

  // Databases & ORM
  { name: "PostgreSQL", categoryName: "Databases & Storage", level: "Proficient", isFeatured: true },
  { name: "MongoDB", categoryName: "Databases & Storage", level: "Proficient", isFeatured: true },
  { name: "MySQL", categoryName: "Databases & Storage", level: "Proficient", isFeatured: false },
  { name: "SQLite", categoryName: "Databases & Storage", level: "Proficient", isFeatured: false },
  { name: "Spring Data JPA / Hibernate", categoryName: "Databases & Storage", level: "Proficient", isFeatured: true },
  { name: "Mongoose & SQLAlchemy", categoryName: "Databases & Storage", level: "Proficient", isFeatured: false },

  // AI & Machine Learning
  { name: "Scikit-Learn", categoryName: "AI & Machine Learning", level: "Intermediate", isFeatured: true },
  { name: "XGBoost", categoryName: "AI & Machine Learning", level: "Intermediate", isFeatured: true },
  { name: "Pandas & NumPy", categoryName: "AI & Machine Learning", level: "Proficient", isFeatured: true },
  { name: "OpenAI API Integration", categoryName: "AI & Machine Learning", level: "Intermediate", isFeatured: true },
  { name: "Audio Signal Classification", categoryName: "AI & Machine Learning", level: "Intermediate", isFeatured: false },

  // Tools & DevOps
  { name: "Git & GitHub", categoryName: "Tools & DevOps", level: "Proficient", isFeatured: true },
  { name: "Docker", categoryName: "Tools & DevOps", level: "Intermediate", isFeatured: true },
  { name: "Postman", categoryName: "Tools & DevOps", level: "Proficient", isFeatured: true },
  { name: "VS Code & IntelliJ", categoryName: "Tools & DevOps", level: "Proficient", isFeatured: false },
  { name: "Linux / Bash", categoryName: "Tools & DevOps", level: "Intermediate", isFeatured: false },

  // Core Computer Science
  { name: "Data Structures & Algorithms", categoryName: "Core Computer Science", level: "Strong", isFeatured: true },
  { name: "Object-Oriented Programming (OOP)", categoryName: "Core Computer Science", level: "Strong", isFeatured: true },
  { name: "Database Management Systems (DBMS)", categoryName: "Core Computer Science", level: "Strong", isFeatured: true },
  { name: "Operating Systems", categoryName: "Core Computer Science", level: "Strong", isFeatured: false },
  { name: "Computer Networks", categoryName: "Core Computer Science", level: "Strong", isFeatured: false },
  { name: "Software Development Life Cycle (SDLC)", categoryName: "Core Computer Science", level: "Strong", isFeatured: false },
];

export const initialProjects: Project[] = [
  {
    id: 1,
    slug: "smart-ai-healthcare-system",
    title: "Smart AI Healthcare System",
    subtitle: "Real-Time Doctor Appointment & Diagnostic Availability Platform",
    shortDescription: "A full-stack healthcare scheduling and appointment platform with real-time doctor availability management, async FastAPI backend, and sub-200ms latency.",
    category: "Full Stack",
    technologies: ["React.js", "FastAPI", "Python", "JWT", "REST APIs", "Render", "PostgreSQL"],
    githubUrl: "https://github.com/Ruchith4560/smart-ai-healthcare-system",
    liveUrl: "https://smart-ai-healthcare-system.onrender.com",
    isFeatured: true,
    displayOrder: 1,
    caseStudy: {
      overview: "Smart AI Healthcare System streamlines patient-doctor interactions by modernizing appointment scheduling, medical department filtering, and slot allocation.",
      problemStatement: "Traditional clinical booking workflows cause high scheduling conflicts, long phone wait times, and manual overhead for hospital administration.",
      solution: "Engineered an asynchronous web portal combining a modern React interface with an asynchronous Python FastAPI REST backend delivering sub-200ms response times, JWT session security, and automated slot locking.",
      keyFeatures: [
        "Real-time doctor calendar and slot availability tracker",
        "Role-based authentication (Patient vs. Clinical Admin) with JWT",
        "Instant booking confirmation and appointment status updates",
        "Asynchronous non-blocking API architecture with optimized database querying",
        "Production-tested deployment with automated health check pipelines"
      ],
      architecture: "Decoupled Single Page Application (SPA) on React communicating via HTTPS REST with a Python FastAPI microservice layer backed by transactional database storage.",
      challenges: "Eliminating race conditions during peak concurrent booking hours when multiple patients attempt to reserve identical 15-minute consultation slots.",
      lessonsLearned: "Mastered FastAPI asynchronous dependency injection, database connection pooling, and strict schema validation with Pydantic."
    }
  },
  {
    id: 2,
    slug: "fraudlens-ai",
    title: "FraudLens AI – Financial Fraud Investigation Platform",
    subtitle: "Real-Time Anomaly Detection & Financial Crime Investigation Engine",
    shortDescription: "AI-driven financial fraud investigation platform that analyzes transactional streams, detects behavioral anomalies, and flags suspicious activity in real time.",
    category: "AI/ML",
    technologies: ["TypeScript", "React.js", "Python", "FastAPI", "Scikit-Learn", "XGBoost", "Tailwind CSS"],
    githubUrl: "https://github.com/Ruchith4560/finiancial-fraud-investigation-platform",
    liveUrl: "https://fraudlens-ai.vercel.app",
    isFeatured: true,
    displayOrder: 2,
    caseStudy: {
      overview: "FraudLens AI equips financial compliance teams and forensic analysts with ML-powered automated transaction screening and risk scoring dashboards.",
      problemStatement: "Financial institutions handle millions of digital transactions daily. Manual audits catch less than 12% of fraudulent anomalies and suffer high false positive rates.",
      solution: "Trained an ensemble anomaly detection model combining isolation forests and XGBoost classification to compute dynamic risk scores (0–100) per transaction within milliseconds.",
      keyFeatures: [
        "Real-time transactional anomaly scoring engine",
        "Investigator workbench with transaction graph visualization",
        "Configurable threshold rules engine for high-velocity fraud flags",
        "Automated audit trail generation for regulatory compliance",
        "Interactive analytics dashboards built with React and Tailwind CSS"
      ],
      architecture: "React/TypeScript frontend with live WebSocket event streaming connected to a Python analytics backend executing low-latency model inference.",
      challenges: "Handling severely imbalanced fraud datasets (0.1% fraud vs. 99.9% legitimate) without degrading model recall or triggering excessive false alarms.",
      lessonsLearned: "Implemented SMOTE oversampling and PR-AUC threshold tuning for highly skewed financial distribution datasets."
    }
  },
  {
    id: 3,
    slug: "intelli-credit",
    title: "Intelli-Credit – Corporate Credit Appraisal Engine",
    subtitle: "Automated Corporate Solvency & Default Risk Assessment",
    shortDescription: "An AI-powered corporate credit appraisal engine analyzing balance sheets, debt-to-equity ratios, and financial metrics to predict commercial default probability.",
    category: "AI/ML",
    technologies: ["Python", "FastAPI", "Pandas", "NumPy", "XGBoost", "Scikit-Learn", "Matplotlib"],
    githubUrl: "https://github.com/Ruchith4560/INTELLI-CREDIT",
    liveUrl: "https://intelli-credit.onrender.com",
    isFeatured: true,
    displayOrder: 3,
    caseStudy: {
      overview: "Intelli-Credit accelerates commercial loan underwriting by transforming unstructured balance sheet statements into quantitative creditworthiness ratings.",
      problemStatement: "Corporate credit risk appraisal is typically manual, requiring weeks of accounting review and subject to human confirmation bias.",
      solution: "Built an end-to-end Python pipeline extracting Altman Z-score metrics, liquidity indices, and historical repayment trends to generate automated credit sanction recommendations.",
      keyFeatures: [
        "Multi-ratio corporate solvency analysis (Altman Z-Score, EBITDA margin, DSCR)",
        "Automated credit tier classification (AAA to C) with risk factor breakdown",
        "PDF financial statement data extraction and parsing",
        "Scenario simulation for stress-testing interest rate fluctuations",
        "Exportable appraisal memos for banking loan committees"
      ],
      architecture: "Python analytical service leveraging NumPy and Pandas vectorization with FastAPI endpoints serving calculated risk indices to client dashboards.",
      challenges: "Normalizing disparate corporate accounting formats and inconsistent historical fiscal year intervals.",
      lessonsLearned: "Gained deep proficiency in feature engineering for numerical tabular datasets and building explainable AI scorecards."
    }
  },
  {
    id: 4,
    slug: "dhvanisense",
    title: "DhvaniSense – Voice Detection & Audio API System",
    subtitle: "Acoustic Signal Processing & Real-Time Audio Event Classifier",
    shortDescription: "A specialized audio processing system and REST API performing voice activity detection (VAD), acoustic feature extraction, and audio pattern classification.",
    category: "Backend",
    technologies: ["Python", "FastAPI", "Librosa", "NumPy", "REST APIs", "Docker", "JWT"],
    githubUrl: "https://github.com/Ruchith4560/DHVANISENSE",
    liveUrl: "https://dhvanisense-api.onrender.com",
    isFeatured: true,
    displayOrder: 4,
    caseStudy: {
      overview: "DhvaniSense is a high-speed audio engineering microservice providing noise-tolerant voice activity detection and acoustic frequency analysis.",
      problemStatement: "Transcribing and indexing audio streams in noisy ambient settings requires fast signal pre-filtering before feeding heavy speech-to-text models.",
      solution: "Implemented spectrogram Fourier transformations and energy-threshold spectral centroid extraction to isolate human voice boundaries in real time.",
      keyFeatures: [
        "Low-latency voice activity boundary detection",
        "Fast Fourier Transform (FFT) and Mel-frequency cepstral coefficients (MFCC) extraction",
        "REST API endpoints accepting streaming audio chunks (WAV, MP3)",
        "Docker containerization for portable cloud deployment",
        "Benchmarked audio chunk ingestion with minimal memory footprint"
      ],
      architecture: "Containerized Python service exposed through documented OpenAPI endpoints with in-memory audio buffer processing.",
      challenges: "Minimizing memory leaks when continuous multipart binary audio files are uploaded simultaneously.",
      lessonsLearned: "Acquired practical knowledge of digital signal processing (DSP), byte streaming in Python, and containerized memory limits."
    }
  },
  {
    id: 5,
    slug: "mern-internship-manager",
    title: "MERN Stack Internship Management Platform",
    subtitle: "Multi-Role Student Portal & Workflow Automation Engine",
    shortDescription: "A full-stack workflow automation portal managing student internship applications, milestone submissions, evaluations, and administrative oversight.",
    category: "Full Stack",
    technologies: ["MongoDB", "Express.js", "React.js", "Node.js", "JWT", "Tailwind CSS"],
    githubUrl: "https://github.com/Ruchith4560/mern-full-stack-task-1",
    liveUrl: "https://mern-intern-flow.vercel.app",
    isFeatured: true,
    displayOrder: 5,
    caseStudy: {
      overview: "MERN Stack platform built to automate institutional internship tracking, weekly progress reports, and mentor feedback loops.",
      problemStatement: "University career coordinators struggle with email-based report submissions, missing deadline visibility, and unstandardized evaluation records.",
      solution: "Engineered a centralized web application featuring role-based dashboards (Student, Mentor, Admin) with granular permission trees and automated status tracking.",
      keyFeatures: [
        "Role-based access control (RBAC) with secure JWT and bcrypt password hashing",
        "Task submission pipelines with file attachments and deadline validation",
        "Mentor grading interface with structured rubrics and milestone completion metrics",
        "Responsive, mobile-optimized UI using React and Tailwind CSS",
        "MongoDB indexing and schema validation for high-throughput queries"
      ],
      architecture: "Classic MERN architecture with modular Express route controllers, Mongoose schemas, and single-page React client.",
      challenges: "Designing granular permission middleware ensuring students could only view their own records while mentors maintained multi-student cohorts.",
      lessonsLearned: "Solidified production practices for Express middleware chaining, MongoDB aggregation pipelines, and secure token lifecycle management."
    }
  },
  {
    id: 6,
    slug: "nextmail-ai",
    title: "NextMail AI – Smart Email Assistant",
    subtitle: "Java 21 & Spring Boot Intelligent Email Categorization Service",
    shortDescription: "A backend service built with Java 21, Spring Boot, and AI integration for automated email categorization, priority ranking, and context-aware drafting.",
    category: "Backend",
    technologies: ["Java 21", "Spring Boot", "Spring Data JPA", "PostgreSQL", "REST APIs", "OpenAI API"],
    githubUrl: "https://github.com/Ruchith4560/NextMail_Ai",
    liveUrl: "https://github.com/Ruchith4560/NextMail_Ai",
    isFeatured: true,
    displayOrder: 6,
    caseStudy: {
      overview: "NextMail AI explores enterprise-grade Java 21 backend engineering to automate triage of incoming correspondence and contextual response generation.",
      problemStatement: "Professionals spend up to 28% of their workday filtering mundane inquiries and sorting high-priority customer tickets.",
      solution: "Architected a Spring Boot service leveraging Java 21 virtual threads, JPA repositories, and LLM completions to summarize threads and suggest one-click replies.",
      keyFeatures: [
        "Java 21 modern records and pattern matching for clean domain modeling",
        "Spring Boot RESTful controller architecture with OpenAPI documentation",
        "Intelligent multi-tier categorization (Urgent, Action Required, Informational)",
        "Context-sensitive draft response generator using prompt engineering",
        "PostgreSQL persistence with JPA relationships and optimistic locking"
      ],
      architecture: "Clean layered Spring Boot application: Controller -> Service -> Repository -> Database with external AI client adapters.",
      challenges: "Safely handling LLM latency without blocking HTTP request threads in a high-concurrency enterprise backend.",
      lessonsLearned: "Gained first-hand experience with Java 21 virtual threads (`Project Loom`), Spring Data JPA transactions, and clean DTO mapping."
    }
  }
];

export const initialExperiences: Experience[] = [
  {
    id: 1,
    role: "Content Specialist & Lead",
    organization: "IEEE Computer Society AU CEG Student Branch",
    type: "Leadership",
    startDate: "Jun 2025",
    endDate: "Present",
    isCurrent: true,
    location: "Anurag University, Hyderabad",
    description: [
      "Author and publish technical architectural breakdowns, software engineering tutorials, and event insights for an active audience of 500+ student members.",
      "Demystify complex computer science concepts—including distributed systems, full-stack development, and data structures—into engaging, high-impact content.",
      "Collaborate with branch leadership to curate technical workshops, hackathons, and speaker sessions, maintaining consistent multi-channel communication across LinkedIn and Instagram."
    ],
    technologies: ["Technical Writing", "Software Engineering Concepts", "Community Leadership", "Event Strategy"]
  },
  {
    id: 2,
    role: "Event Coordinator & Hospitality Lead",
    organization: "Malai Club",
    type: "Leadership",
    startDate: "Jun 2025",
    endDate: "Present",
    isCurrent: true,
    location: "Anurag University, Hyderabad",
    description: [
      "Direct end-to-end logistics, schedule management, and hospitality operations for institutional cultural and technical events hosting 100+ attendees.",
      "Liaise with external guests, faculty coordinators, and student teams to ensure punctual, seamless event execution under tight timelines.",
      "Hone cross-functional stakeholder collaboration, critical crisis management, and budget tracking alongside core engineering studies."
    ],
    technologies: ["Operations Management", "Cross-Functional Collaboration", "Public Relations", "Crisis Management"]
  }
];

export const initialEducation: Education[] = [
  {
    id: 1,
    institution: "Anurag University",
    degree: "Bachelor of Technology (B.Tech)",
    fieldOfStudy: "Computer Science and Engineering",
    startDate: "2024",
    endDate: "2028",
    grade: "Pursuing (Class of 2028)",
    activities: [
      "IEEE Computer Society AU CEG Student Branch Member & Content Lead",
      "KRIYA Club Member",
      "Malai Club Coordinator & Hospitality Lead"
    ],
    coursework: [
      "Data Structures & Algorithms",
      "Object-Oriented Programming (Java/C++)",
      "Database Management Systems (SQL & Relational Design)",
      "Operating Systems & Process Concurrency",
      "Computer Networks",
      "Software Engineering & Agile Methodologies"
    ]
  }
];

export const initialCertifications: Certification[] = [
  {
    id: 1,
    title: "HP Power Lab 2.0 – National Assessment Round 1",
    issuingOrganization: "Unstop / HP",
    issueDate: "Nov 2025",
    credentialId: "5dd72d99-a246-4470-832d-ead05f00e045",
    credentialUrl: "https://unstop.com/certificate-preview/5dd72d99-a246-4470-832d-ead05f00e045"
  }
];

export const initialCodingProfiles: CodingProfile[] = [
  {
    platform: "LeetCode",
    username: "macha_ruchith",
    profileUrl: "https://leetcode.com/u/macha_ruchith/",
    headline: "Active problem solver practicing Data Structures, Dynamic Programming, and Algorithms in Java & C++.",
    badge: "Active Solver"
  },
  {
    platform: "HackerRank",
    username: "24eg105q45",
    profileUrl: "https://www.hackerrank.com/profile/24eg105q45",
    headline: "Verified programming problem solver across Java, C, and SQL domain tracks.",
    badge: "Problem Solving"
  },
  {
    platform: "GitHub",
    username: "Ruchith4560",
    profileUrl: "https://github.com/Ruchith4560",
    headline: "19+ public repositories showcasing full-stack systems, machine learning pipelines, and backend architectures.",
    badge: "19+ Repos"
  }
];
