import { Profile, Skill, Project, Experience, Education, Certification, Achievement, CodingProfile } from '../types/portfolio';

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
  linkedinUrl: "https://www.linkedin.com/in/ruchith-macha-504704327/",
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
    role: "Content Specialist & Lead (2026–27)",
    organization: "IEEE Computer Society AU CEG Student Branch",
    type: "Leadership",
    startDate: "Jun 2025",
    endDate: "Present",
    isCurrent: true,
    location: "Anurag University, Hyderabad",
    description: [
      "Appointed Content Lead for 2026–27; author and publish technical architectural breakdowns, software engineering tutorials, and event insights for an active audience of 500+ student members.",
      "Contributed to organizing AHCSSC 2026 at Anurag University, collaborating with IEEE Hyderabad Section technical leaders, Chairs, and student volunteers.",
      "Collaborate with branch leadership to curate technical workshops, hackathons, and speaker sessions across LinkedIn and Instagram."
    ],
    technologies: ["Technical Writing", "Software Engineering Concepts", "Community Leadership", "Event Strategy"]
  },
  {
    id: 2,
    role: "MERN Stack Developer Intern",
    organization: "Alfido Tech",
    type: "Internship",
    startDate: "May 10, 2026",
    endDate: "Jul 10, 2026",
    isCurrent: false,
    location: "Remote · Hyderabad",
    description: [
      "Completed 2-month MERN Stack Developer Internship program (May 10, 2026 – Jul 10, 2026; Candidate ID: BS/REG/120097; AICTE, ISO 9001:2015 & MSME recognized).",
      "Engineered full-stack workflow automation systems and REST APIs using MongoDB, Express.js, React.js, Node.js, JWT authentication, and Tailwind CSS.",
      "Delivered multi-stage production full-stack engineering tasks (`mern-full-stack-task-1/2/3`) with optimized database indexing and role-based access control."
    ],
    technologies: ["MongoDB", "Express.js", "React.js", "Node.js", "JWT", "Tailwind CSS"]
  },
  {
    id: 3,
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
    title: "Programming In Java (12-Week Elite Certification)",
    issuingOrganization: "NPTEL · IIT Kharagpur (SWAYAM)",
    issueDate: "Jul – Oct 2025",
    credentialId: "NPTEL25CS110S358206082",
    imageUrl: "/assets/certs/nptel-java.jpg",
    badge: "Elite · 78% Score",
    category: "Core & Backend"
  },
  {
    id: 2,
    title: "MongoDB Java Developer Path",
    issuingOrganization: "MongoDB, Inc.",
    issueDate: "Mar 23, 2026",
    credentialId: "MDBmng70fu6zt",
    imageUrl: "/assets/certs/mongodb-java.jpg",
    badge: "Verified Path",
    category: "Databases & Backend"
  },
  {
    id: 3,
    title: "Fundamental Algorithms: Design and Analysis",
    issuingOrganization: "NPTEL · IIT Kharagpur (SWAYAM)",
    issueDate: "Jan – Feb 2026",
    credentialId: "NPTEL26CS42S557304867",
    imageUrl: "/assets/certs/nptel-algorithms.jpg",
    badge: "51% Consolidated Score",
    category: "Algorithms & CS"
  },
  {
    id: 4,
    title: "JavaScript Essentials 2",
    issuingOrganization: "Cisco Networking Academy · JS Institute",
    issueDate: "Mar 24, 2026",
    imageUrl: "/assets/certs/cisco-js2.jpg",
    badge: "Cisco NetAcad",
    category: "Web Development"
  },
  {
    id: 5,
    title: "JavaScript Essentials 1",
    issuingOrganization: "Cisco Networking Academy · JS Institute",
    issueDate: "Mar 24, 2026",
    imageUrl: "/assets/certs/cisco-js1.jpg",
    badge: "Cisco NetAcad",
    category: "Web Development"
  },
  {
    id: 6,
    title: "CSS Essentials",
    issuingOrganization: "Cisco Networking Academy · JS Institute",
    issueDate: "Mar 24, 2026",
    imageUrl: "/assets/certs/cisco-css.jpg",
    badge: "Cisco NetAcad",
    category: "Web Development"
  },
  {
    id: 7,
    title: "HTML Essentials",
    issuingOrganization: "Cisco Networking Academy · JS Institute",
    issueDate: "Mar 17, 2026",
    imageUrl: "/assets/certs/cisco-html.jpg",
    badge: "Cisco NetAcad",
    category: "Web Development"
  },
  {
    id: 8,
    title: "HP Power Lab 2.0 – National Assessment Round 1",
    issuingOrganization: "Unstop / HP",
    issueDate: "Nov 2025",
    credentialId: "5dd72d99-a246-4470-832d-ead05f00e045",
    credentialUrl: "https://unstop.com/certificate-preview/5dd72d99-a246-4470-832d-ead05f00e045",
    badge: "Assessment",
    category: "National Assessment"
  },
  {
    id: 9,
    title: "FIGMANIA UI/UX Design Workshop",
    issuingOrganization: "Dept. of CSE, Anurag University",
    issueDate: "Aug 21, 2025",
    imageUrl: "/assets/certs/figmania-uiux.jpg",
    badge: "UI/UX Design",
    category: "Design"
  },
  {
    id: 10,
    title: "Develop AI-Powered Prototypes in Google AI Studio",
    issuingOrganization: "Google Cloud",
    issueDate: "Aug 23, 2026",
    credentialUrl: "https://www.credly.com/go/lbtPh6zi",
    imageUrl: "/assets/certs/google-ai-studio.jpg",
    badge: "AI Skill Badge",
    category: "AI & Cloud"
  },
  {
    id: 11,
    title: "MERN Stack Developer Internship – Certificate of Completion",
    issuingOrganization: "Alfido Tech · AICTE / ISO 9001:2015",
    issueDate: "May 10 – Jul 10, 2026",
    credentialId: "BS/REG/120097",
    credentialUrl: "/assets/certs/alfido-completion.pdf",
    imageUrl: "/assets/certs/alfido-completion.jpg",
    badge: "2-Month Internship",
    category: "Internship & Full-Stack"
  },
  {
    id: 12,
    title: "Get started with Microsoft Copilot",
    issuingOrganization: "Microsoft",
    issueDate: "Sep 1, 2026",
    credentialUrl: "/assets/certs/microsoft-copilot-start.pdf",
    imageUrl: "/assets/certs/microsoft-copilot-start.jpg",
    badge: "Microsoft Copilot",
    category: "AI & Cloud"
  },
  {
    id: 13,
    title: "Explore prebuilt Microsoft 365 Copilot agents",
    issuingOrganization: "Microsoft",
    issueDate: "Sep 1, 2026",
    credentialUrl: "/assets/certs/microsoft-copilot-agents.pdf",
    imageUrl: "/assets/certs/microsoft-copilot-agents.jpg",
    badge: "Copilot Agents",
    category: "AI & Cloud"
  },
  {
    id: 14,
    title: "Problem Solving & Innovation (Microcertificate)",
    issuingOrganization: "Wadhwani Foundation",
    issueDate: "Sep 15, 2026",
    credentialUrl: "/assets/certs/wadhwani-problem-solving.pdf",
    imageUrl: "/assets/certs/wadhwani-problem-solving.jpg",
    badge: "4 Hours Training",
    category: "Problem Solving"
  }
];

export const initialAchievements: Achievement[] = [
  {
    id: 1,
    badge: "🎤 Public Speaking · 3,000+ Student Audience",
    title: "Anurag University Orientation Day 2026 — Keynote & Student Testimonial Speaker",
    organization: "Anurag University · Kriya Club, IEEE CS & Malai Club",
    date: "Aug 19, 2026",
    summary: "Delivered a live keynote and student testimonial speech on stage in front of ~3,000 incoming 2026 batch engineering freshers across Anurag University's Orientation Day, representing Kriya Club alongside two days of community activities with IEEE CS Student Chapter and Malai (AI & ML) Club.",
    highlights: [
      "Addressed an auditorium audience of ~3,000 incoming first-year students on Day 2, sharing personal engineering insights, campus leadership lessons, and growth advice.",
      "Represented Kriya Club on stage while actively coordinating Day 1 onboarding activities for IEEE Computer Society Student Chapter and Malai AI & ML Club.",
      "Guided incoming students on balancing academics, real-world software engineering projects, and technical community involvement."
    ],
    tags: ["Public Speaking", "Kriya Club", "IEEE CS", "Malai Club", "Anurag University"],
    postUrl: "https://www.linkedin.com/feed/update/urn:li:activity:7495876588392058880/",
    images: [
      {
        url: "/assets/achievements/orientation-speech-6.jpg",
        caption: "Delivering the Orientation Day keynote & testimonial speech at the Anurag University podium"
      },
      {
        url: "/assets/achievements/orientation-speech-2.jpg",
        caption: "Addressing the incoming 2026 B.Tech batch on stage"
      },
      {
        url: "/assets/achievements/orientation-speech-1.jpg",
        caption: "Speaking on stage about student leadership and technical communities"
      },
      {
        url: "/assets/achievements/orientation-speech-5.jpg",
        caption: "With student coordinators at the B.Tech Orientation Day backdrop"
      },
      {
        url: "/assets/achievements/orientation-speech-4.jpg",
        caption: "At the Anurag University Vision Board ('Dream It. Write It. Live It.')"
      },
      {
        url: "/assets/achievements/orientation-speech-3.jpg",
        caption: "Representing Kriya Club during the Orientation Day session"
      }
    ]
  },
  {
    id: 2,
    badge: "🏆 Student Leadership · 500+ Chapter Members",
    title: "Appointed Content Lead (2026–27) & AHCSSC 2026 Organizer",
    organization: "IEEE Computer Society Student Chapter, Anurag University",
    date: "Aug – Oct 2026",
    summary: "Appointed Content Lead for the IEEE Computer Society Student Chapter (2026–27) and served on the organizing committee for AHCSSC 2026, engaging directly with IEEE Hyderabad Section Chairs and technical leaders.",
    highlights: [
      "Selected as Content Lead for 2026–27 to lead technical storytelling, announcements, and community publications for 500+ chapter members.",
      "Co-organized AHCSSC 2026 at Anurag University, interacting directly with current and former Chairs and Vice Chairs of the IEEE Hyderabad Section.",
      "Coordinated multi-institution volunteer communications, sessions, and technical outreach."
    ],
    tags: ["IEEE Computer Society", "Content Lead", "AHCSSC 2026", "IEEE Hyderabad Section"],
    postUrl: "https://www.linkedin.com/in/ruchith-macha-504704327/recent-activity/images/",
    images: [
      {
        url: "/assets/achievements/ieee-content-lead.jpg",
        caption: "Official IEEE Computer Society Content Lead 2026–27 badge and chapter apparel"
      },
      {
        url: "/assets/achievements/ahcssc-2026.jpg",
        caption: "With IEEE Hyderabad Section leadership during AHCSSC 2026 at Anurag University"
      }
    ]
  },
  {
    id: 3,
    badge: "💼 Completed Internship · 2 Months",
    title: "MERN Stack Developer Internship — Alfido Tech",
    organization: "Alfido Tech · AICTE / ISO 9001:2015 Recognized",
    date: "May 10 – Jul 10, 2026",
    summary: "Successfully completed a 2-month MERN Stack Developer Internship at Alfido Tech (Candidate ID: BS/REG/120097), building production-grade full-stack applications and RESTful architectures.",
    highlights: [
      "Completed 2-month end-to-end engineering internship from May 10, 2026 to Jul 10, 2026 with official Certificate of Completion.",
      "Delivered multi-stage full-stack modules (`mern-full-stack-task-1/2/3`) using MongoDB, Express.js, React.js, Node.js, JWT, and Tailwind CSS."
    ],
    tags: ["MERN Stack", "Completed Internship", "Full-Stack Engineering", "Alfido Tech"],
    postUrl: "https://www.linkedin.com/in/ruchith-macha-504704327/recent-activity/documents/",
    images: [
      {
        url: "/assets/certs/alfido-completion.jpg",
        caption: "Alfido Tech 2-Month MERN Stack Developer Internship Certificate of Completion (BS/REG/120097)"
      },
      {
        url: "/assets/certs/alfido-offer-1.jpg",
        caption: "Alfido Tech MERN Stack Developer Internship Offer Letter"
      }
    ]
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
