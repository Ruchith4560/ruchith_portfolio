package com.ruchith.portfolio.config;

import com.ruchith.portfolio.entity.*;
import com.ruchith.portfolio.repository.*;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

@Component
public class DataSeeder implements CommandLineRunner {

    private final ProfileRepository profileRepository;
    private final ProjectRepository projectRepository;
    private final SkillRepository skillRepository;
    private final ExperienceRepository experienceRepository;
    private final EducationRepository educationRepository;
    private final CertificationRepository certificationRepository;
    private final CodingProfileRepository codingProfileRepository;
    private final AdminUserRepository adminUserRepository;
    private final PasswordEncoder passwordEncoder;

    @Value("${portfolio.admin.initial-username:admin}")
    private String adminUsername;

    @Value("${portfolio.admin.initial-password:Admin@12345}")
    private String adminPassword;

    @Value("${portfolio.admin.initial-email:macharuchith1@gmail.com}")
    private String adminEmail;

    public DataSeeder(
            ProfileRepository profileRepository,
            ProjectRepository projectRepository,
            SkillRepository skillRepository,
            ExperienceRepository experienceRepository,
            EducationRepository educationRepository,
            CertificationRepository certificationRepository,
            CodingProfileRepository codingProfileRepository,
            AdminUserRepository adminUserRepository,
            PasswordEncoder passwordEncoder) {
        this.profileRepository = profileRepository;
        this.projectRepository = projectRepository;
        this.skillRepository = skillRepository;
        this.experienceRepository = experienceRepository;
        this.educationRepository = educationRepository;
        this.certificationRepository = certificationRepository;
        this.codingProfileRepository = codingProfileRepository;
        this.adminUserRepository = adminUserRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    @Transactional
    public void run(String... args) {
        seedAdminUser();
        if (profileRepository.count() == 0) {
            seedProfile();
            seedProjects();
            seedSkills();
            seedExperiences();
            seedEducation();
            seedCertifications();
            seedCodingProfiles();
        }
    }

    private void seedAdminUser() {
        if (adminUserRepository.findByUsername(adminUsername).isEmpty()) {
            AdminUserEntity admin = new AdminUserEntity(
                    adminUsername,
                    passwordEncoder.encode(adminPassword),
                    adminEmail
            );
            adminUserRepository.save(admin);
        }
    }

    private void seedProfile() {
        ProfileEntity p = new ProfileEntity();
        p.setFullName("Ruchith Macha");
        p.setHeadline("Full-Stack Software Developer & AI/ML Systems Builder");
        p.setBio("Computer Science undergraduate at Anurag University (Class of 2028) engineering robust full-stack applications with React, Java Spring Boot, FastAPI, and Node.js. Passionate about machine learning pipelines, high-concurrency backend services, and clean scalable systems.");
        p.setAvatarUrl("/assets/ruchith-portrait.jpg");
        p.setEmail("macharuchith1@gmail.com");
        p.setPhone("+91 6305239230");
        p.setLocation("Hyderabad, Telangana, India");
        p.setGithubUrl("https://github.com/Ruchith4560");
        p.setLinkedinUrl("https://www.linkedin.com/in/ruchith-macha-504704327/");
        p.setLeetcodeUrl("https://leetcode.com/u/macha_ruchith/");
        p.setHackerrankUrl("https://www.hackerrank.com/profile/24eg105q45");
        p.setResumeUrl("/assets/Ruchith_Macha_Resume.pdf");
        p.setYearsOfExperienceText("3rd Year");
        p.setProjectsCompletedText("19+ Repos");
        p.setCommunityMembersText("500+ Members");

        profileRepository.save(p);
    }

    private void seedProjects() {
        // Project 1
        ProjectEntity p1 = new ProjectEntity();
        p1.setSlug("smart-ai-healthcare-system");
        p1.setTitle("Smart AI Healthcare System");
        p1.setSubtitle("Real-Time Doctor Appointment & Diagnostic Availability Platform");
        p1.setShortDescription("A full-stack healthcare scheduling and appointment platform with real-time doctor availability management, async FastAPI backend, and sub-200ms latency.");
        p1.setCategory("Full Stack");
        p1.setTechnologies("React.js,FastAPI,Python,JWT,REST APIs,Render,PostgreSQL");
        p1.setGithubUrl("https://github.com/Ruchith4560/smart-ai-healthcare-system");
        p1.setLiveUrl("https://smart-ai-healthcare-system.onrender.com");
        p1.setFeatured(true);
        p1.setDisplayOrder(1);
        p1.setOverview("Smart AI Healthcare System streamlines patient-doctor interactions by modernizing appointment scheduling, medical department filtering, and slot allocation.");
        p1.setProblemStatement("Traditional clinical booking workflows cause high scheduling conflicts, long phone wait times, and manual overhead for hospital administration.");
        p1.setSolution("Engineered an asynchronous web portal combining a modern React interface with an asynchronous Python FastAPI REST backend delivering sub-200ms response times, JWT session security, and automated slot locking.");
        p1.setKeyFeatures("Real-time doctor calendar and slot availability tracker\nRole-based authentication with JWT\nInstant booking confirmation\nAsynchronous non-blocking architecture");
        p1.setArchitecture("Decoupled SPA on React communicating via HTTPS REST with a Python FastAPI microservice layer.");
        p1.setChallenges("Eliminating race conditions during peak concurrent booking hours.");
        p1.setLessonsLearned("Mastered FastAPI asynchronous dependency injection and schema validation with Pydantic.");
        projectRepository.save(p1);

        // Project 2
        ProjectEntity p2 = new ProjectEntity();
        p2.setSlug("fraudlens-ai");
        p2.setTitle("FraudLens AI – Financial Fraud Investigation Platform");
        p2.setSubtitle("Real-Time Anomaly Detection & Financial Crime Investigation Engine");
        p2.setShortDescription("AI-driven financial fraud investigation platform that analyzes transactional streams, detects behavioral anomalies, and flags suspicious activity in real time.");
        p2.setCategory("AI/ML");
        p2.setTechnologies("TypeScript,React.js,Python,FastAPI,Scikit-Learn,XGBoost,Tailwind CSS");
        p2.setGithubUrl("https://github.com/Ruchith4560/finiancial-fraud-investigation-platform");
        p2.setLiveUrl("https://fraudlens-ai.vercel.app");
        p2.setFeatured(true);
        p2.setDisplayOrder(2);
        p2.setOverview("FraudLens AI equips financial compliance teams and forensic analysts with ML-powered automated transaction screening and risk scoring dashboards.");
        p2.setProblemStatement("Financial institutions handle millions of digital transactions daily. Manual audits catch less than 12% of fraudulent anomalies.");
        p2.setSolution("Trained an ensemble anomaly detection model combining isolation forests and XGBoost classification to compute dynamic risk scores.");
        p2.setKeyFeatures("Real-time transactional anomaly scoring engine\nInvestigator workbench with transaction graph visualization\nConfigurable threshold rules engine\nAutomated audit trail generation");
        p2.setArchitecture("React/TypeScript frontend with live WebSocket event streaming connected to a Python analytics backend.");
        p2.setChallenges("Handling severely imbalanced fraud datasets.");
        p2.setLessonsLearned("Implemented SMOTE oversampling and PR-AUC threshold tuning.");
        projectRepository.save(p2);

        // Project 3
        ProjectEntity p3 = new ProjectEntity();
        p3.setSlug("intelli-credit");
        p3.setTitle("Intelli-Credit – Corporate Credit Appraisal Engine");
        p3.setSubtitle("Automated Corporate Solvency & Default Risk Assessment");
        p3.setShortDescription("An AI-powered corporate credit appraisal engine analyzing balance sheets, debt-to-equity ratios, and financial metrics to predict commercial default probability.");
        p3.setCategory("AI/ML");
        p3.setTechnologies("Python,FastAPI,Pandas,NumPy,XGBoost,Scikit-Learn");
        p3.setGithubUrl("https://github.com/Ruchith4560/INTELLI-CREDIT");
        p3.setLiveUrl("https://intelli-credit.onrender.com");
        p3.setFeatured(true);
        p3.setDisplayOrder(3);
        p3.setOverview("Intelli-Credit accelerates commercial loan underwriting by transforming unstructured balance sheet statements into quantitative creditworthiness ratings.");
        p3.setProblemStatement("Corporate credit risk appraisal is typically manual, requiring weeks of accounting review.");
        p3.setSolution("Built an end-to-end Python pipeline extracting Altman Z-score metrics, liquidity indices, and historical repayment trends.");
        p3.setKeyFeatures("Multi-ratio corporate solvency analysis\nAutomated credit tier classification (AAA to C)\nPDF financial statement data extraction\nScenario simulation for stress-testing");
        p3.setArchitecture("Python analytical service leveraging NumPy and Pandas vectorization with FastAPI endpoints.");
        p3.setChallenges("Normalizing disparate corporate accounting formats.");
        p3.setLessonsLearned("Gained deep proficiency in feature engineering for numerical tabular datasets.");
        projectRepository.save(p3);

        // Project 4
        ProjectEntity p4 = new ProjectEntity();
        p4.setSlug("dhvanisense");
        p4.setTitle("DhvaniSense – Voice Detection & Audio API System");
        p4.setSubtitle("Acoustic Signal Processing & Real-Time Audio Event Classifier");
        p4.setShortDescription("A specialized audio processing system and REST API performing voice activity detection (VAD), acoustic feature extraction, and audio pattern classification.");
        p4.setCategory("Backend");
        p4.setTechnologies("Python,FastAPI,Librosa,NumPy,REST APIs,Docker");
        p4.setGithubUrl("https://github.com/Ruchith4560/DHVANISENSE");
        p4.setLiveUrl("https://dhvanisense-api.onrender.com");
        p4.setFeatured(true);
        p4.setDisplayOrder(4);
        p4.setOverview("DhvaniSense is a high-speed audio engineering microservice providing noise-tolerant voice activity detection.");
        p4.setProblemStatement("Transcribing audio streams in noisy ambient settings requires fast signal pre-filtering.");
        p4.setSolution("Implemented spectrogram Fourier transformations and energy-threshold spectral centroid extraction.");
        p4.setKeyFeatures("Low-latency voice activity boundary detection\nFast Fourier Transform (FFT) extraction\nREST API endpoints accepting streaming chunks\nDocker containerization");
        p4.setArchitecture("Containerized Python service exposed through documented OpenAPI endpoints.");
        p4.setChallenges("Minimizing memory leaks when continuous multipart binary audio files are uploaded simultaneously.");
        p4.setLessonsLearned("Acquired practical knowledge of digital signal processing (DSP) and byte streaming.");
        projectRepository.save(p4);

        // Project 5
        ProjectEntity p5 = new ProjectEntity();
        p5.setSlug("mern-internship-manager");
        p5.setTitle("MERN Stack Internship Management Platform");
        p5.setSubtitle("Multi-Role Student Portal & Workflow Automation Engine");
        p5.setShortDescription("A full-stack workflow automation portal managing student internship applications, milestone submissions, evaluations, and administrative oversight.");
        p5.setCategory("Full Stack");
        p5.setTechnologies("MongoDB,Express.js,React.js,Node.js,JWT,Tailwind CSS");
        p5.setGithubUrl("https://github.com/Ruchith4560/mern-full-stack-task-1");
        p5.setLiveUrl("https://mern-intern-flow.vercel.app");
        p5.setFeatured(true);
        p5.setDisplayOrder(5);
        p5.setOverview("MERN Stack platform built to automate institutional internship tracking and weekly reports.");
        p5.setProblemStatement("University coordinators struggle with email-based report submissions and missing deadline visibility.");
        p5.setSolution("Engineered a centralized web application featuring role-based dashboards with granular permission trees.");
        p5.setKeyFeatures("Role-based access control (RBAC) with JWT and bcrypt\nTask submission pipelines\nMentor grading interface\nResponsive UI using React and Tailwind CSS");
        p5.setArchitecture("Classic MERN architecture with modular Express route controllers and Mongoose schemas.");
        p5.setChallenges("Designing granular permission middleware.");
        p5.setLessonsLearned("Solidified production practices for Express middleware and MongoDB aggregation.");
        projectRepository.save(p5);

        // Project 6
        ProjectEntity p6 = new ProjectEntity();
        p6.setSlug("nextmail-ai");
        p6.setTitle("NextMail AI – Smart Email Assistant");
        p6.setSubtitle("Java 21 & Spring Boot Intelligent Email Categorization Service");
        p6.setShortDescription("A backend service built with Java 21, Spring Boot, and AI integration for automated email categorization, priority ranking, and context-aware drafting.");
        p6.setCategory("Backend");
        p6.setTechnologies("Java 21,Spring Boot,Spring Data JPA,PostgreSQL,REST APIs,OpenAI API");
        p6.setGithubUrl("https://github.com/Ruchith4560/NextMail_Ai");
        p6.setLiveUrl("https://github.com/Ruchith4560/NextMail_Ai");
        p6.setFeatured(true);
        p6.setDisplayOrder(6);
        p6.setOverview("NextMail AI explores enterprise-grade Java 21 backend engineering to automate incoming correspondence triage.");
        p6.setProblemStatement("Professionals spend up to 28% of their workday sorting high-priority customer tickets.");
        p6.setSolution("Architected a Spring Boot service leveraging virtual threads and JPA repositories.");
        p6.setKeyFeatures("Java 21 modern records and pattern matching\nSpring Boot RESTful controller architecture\nIntelligent multi-tier categorization\nContext-sensitive draft response generator");
        p6.setArchitecture("Layered Spring Boot application: Controller -> Service -> Repository -> Database.");
        p6.setChallenges("Safely handling external AI latency without blocking HTTP request threads.");
        p6.setLessonsLearned("Gained first-hand experience with Java 21 virtual threads and Spring Data JPA transactions.");
        projectRepository.save(p6);
    }

    private void seedSkills() {
        // Programming Languages
        skillRepository.save(new SkillEntity("Java (JDK 21)", "Programming Languages", "Proficient", true));
        skillRepository.save(new SkillEntity("Python", "Programming Languages", "Proficient", true));
        skillRepository.save(new SkillEntity("C++", "Programming Languages", "Intermediate", true));
        skillRepository.save(new SkillEntity("C", "Programming Languages", "Intermediate", false));
        skillRepository.save(new SkillEntity("JavaScript (ES6+)", "Programming Languages", "Proficient", true));
        skillRepository.save(new SkillEntity("TypeScript", "Programming Languages", "Intermediate", true));
        skillRepository.save(new SkillEntity("SQL", "Programming Languages", "Proficient", true));

        // Backend Development
        skillRepository.save(new SkillEntity("Java Spring Boot", "Backend Development", "Proficient", true));
        skillRepository.save(new SkillEntity("FastAPI", "Backend Development", "Proficient", true));
        skillRepository.save(new SkillEntity("Node.js & Express.js", "Backend Development", "Proficient", true));
        skillRepository.save(new SkillEntity("RESTful API Design", "Backend Development", "Proficient", true));
        skillRepository.save(new SkillEntity("JWT Authentication", "Backend Development", "Proficient", true));
        skillRepository.save(new SkillEntity("Spring Security", "Backend Development", "Intermediate", false));

        // Frontend Development
        skillRepository.save(new SkillEntity("React.js", "Frontend Development", "Proficient", true));
        skillRepository.save(new SkillEntity("Vite", "Frontend Development", "Proficient", false));
        skillRepository.save(new SkillEntity("Tailwind CSS", "Frontend Development", "Proficient", true));
        skillRepository.save(new SkillEntity("HTML5 & Modern CSS", "Frontend Development", "Proficient", false));
        skillRepository.save(new SkillEntity("Bootstrap", "Frontend Development", "Proficient", false));

        // Databases & Storage
        skillRepository.save(new SkillEntity("PostgreSQL", "Databases & Storage", "Proficient", true));
        skillRepository.save(new SkillEntity("MongoDB", "Databases & Storage", "Proficient", true));
        skillRepository.save(new SkillEntity("MySQL", "Databases & Storage", "Proficient", false));
        skillRepository.save(new SkillEntity("Spring Data JPA / Hibernate", "Databases & Storage", "Proficient", true));

        // AI & Machine Learning
        skillRepository.save(new SkillEntity("Scikit-Learn", "AI & Machine Learning", "Intermediate", true));
        skillRepository.save(new SkillEntity("XGBoost", "AI & Machine Learning", "Intermediate", true));
        skillRepository.save(new SkillEntity("Pandas & NumPy", "AI & Machine Learning", "Proficient", true));
        skillRepository.save(new SkillEntity("OpenAI API Integration", "AI & Machine Learning", "Intermediate", true));

        // Tools & DevOps
        skillRepository.save(new SkillEntity("Git & GitHub", "Tools & DevOps", "Proficient", true));
        skillRepository.save(new SkillEntity("Docker", "Tools & DevOps", "Intermediate", true));
        skillRepository.save(new SkillEntity("Postman", "Tools & DevOps", "Proficient", true));
        skillRepository.save(new SkillEntity("VS Code & IntelliJ", "Tools & DevOps", "Proficient", false));

        // Core Computer Science
        skillRepository.save(new SkillEntity("Data Structures & Algorithms", "Core Computer Science", "Strong", true));
        skillRepository.save(new SkillEntity("Object-Oriented Programming (OOP)", "Core Computer Science", "Strong", true));
        skillRepository.save(new SkillEntity("Database Management Systems (DBMS)", "Core Computer Science", "Strong", true));
        skillRepository.save(new SkillEntity("Operating Systems", "Core Computer Science", "Strong", false));
        skillRepository.save(new SkillEntity("Computer Networks", "Core Computer Science", "Strong", false));
    }

    private void seedExperiences() {
        ExperienceEntity e1 = new ExperienceEntity();
        e1.setRole("Content Specialist & Lead (2026–27)");
        e1.setOrganization("IEEE Computer Society AU CEG Student Branch");
        e1.setType("Leadership");
        e1.setStartDate("Jun 2025");
        e1.setEndDate("Present");
        e1.setCurrent(true);
        e1.setLocation("Anurag University, Hyderabad");
        e1.setDescription("Appointed Content Lead for 2026–27; author and publish technical architectural breakdowns, software engineering tutorials, and event insights for an active audience of 500+ student members.\nContributed to organizing AHCSSC 2026 at Anurag University, collaborating with IEEE Hyderabad Section technical leaders, Chairs, and student volunteers.\nCollaborate with branch leadership to curate technical workshops, hackathons, and speaker sessions.");
        e1.setTechnologies("Technical Writing,Software Engineering Concepts,Community Leadership,Event Strategy");
        experienceRepository.save(e1);

        ExperienceEntity e2 = new ExperienceEntity();
        e2.setRole("MERN Stack Developer Intern");
        e2.setOrganization("Alfido Tech");
        e2.setType("Internship");
        e2.setStartDate("May 10, 2026");
        e2.setEndDate("Jul 10, 2026");
        e2.setCurrent(false);
        e2.setLocation("Remote · Hyderabad");
        e2.setDescription("Completed 2-month MERN Stack Developer Internship program (May 10, 2026 – Jul 10, 2026; Candidate ID: BS/REG/120097; AICTE, ISO 9001:2015 & MSME recognized).\nEngineered full-stack workflow automation systems and REST APIs using MongoDB, Express.js, React.js, Node.js, JWT authentication, and Tailwind CSS.\nDelivered multi-stage production full-stack engineering tasks with optimized database indexing and role-based access control.");
        e2.setTechnologies("MongoDB,Express.js,React.js,Node.js,JWT,Tailwind CSS");
        experienceRepository.save(e2);

        ExperienceEntity e3 = new ExperienceEntity();
        e3.setRole("Hospitality Lead");
        e3.setOrganization("Malai Club, Anurag University");
        e3.setType("Leadership");
        e3.setStartDate("Jun 2025");
        e3.setEndDate("Present");
        e3.setCurrent(true);
        e3.setLocation("Anurag University, Hyderabad");
        e3.setDescription("Plan and run cultural and technical events for 100+ students, handling scheduling, vendor coordination, and on-the-day logistics.\nLiaise with external guests, faculty coordinators, and student teams to ensure punctual, seamless event execution under tight timelines.");
        e3.setTechnologies("Operations Management,Cross-Functional Collaboration,Public Relations,Event Logistics");
        experienceRepository.save(e3);

        ExperienceEntity e4 = new ExperienceEntity();
        e4.setRole("Event Coordinator");
        e4.setOrganization("Kriya Club, Anurag University");
        e4.setType("Leadership");
        e4.setStartDate("Jun 2025");
        e4.setEndDate("Present");
        e4.setCurrent(true);
        e4.setLocation("Anurag University, Hyderabad");
        e4.setDescription("Coordinated ~25 club events since Jun 2025, handling end-to-end event planning, scheduling, and on-the-day execution.\nRepresented Kriya Club on stage during Anurag University Orientation Day 2026 in front of ~3,000 incoming students.");
        e4.setTechnologies("Event Planning,Public Speaking,Team Coordination,Student Engagement");
        experienceRepository.save(e4);
    }

    private void seedEducation() {
        EducationEntity edu = new EducationEntity();
        edu.setInstitution("Anurag University, Hyderabad");
        edu.setDegree("Bachelor of Technology (B.Tech)");
        edu.setFieldOfStudy("Computer Science and Engineering");
        edu.setStartDate("2024");
        edu.setEndDate("2028");
        edu.setGrade("CGPA: 9.05");
        edu.setActivities("IEEE Computer Society AU CEG Student Branch Member & Content Lead\nKRIYA Club Member\nMalai Club Coordinator & Hospitality Lead");
        edu.setCoursework("Data Structures & Algorithms,Object-Oriented Programming (Java/C++),Database Management Systems (SQL & Relational Design),Operating Systems,Computer Networks,Software Engineering");
        educationRepository.save(edu);
    }

    private void saveCert(String title, String issuer, String date, String id, String url, String imageUrl, String badge, String category) {
        CertificationEntity c = new CertificationEntity();
        c.setTitle(title);
        c.setIssuingOrganization(issuer);
        c.setIssueDate(date);
        c.setCredentialId(id);
        c.setCredentialUrl(url);
        c.setImageUrl(imageUrl);
        c.setBadge(badge);
        c.setCategory(category);
        certificationRepository.save(c);
    }

    private void seedCertifications() {
        saveCert("Programming In Java (12-Week Elite Certification)", "NPTEL · IIT Kharagpur (SWAYAM)", "Jul – Oct 2025", "NPTEL25CS110S358206082", null, "/assets/certs/nptel-java.jpg", "Elite · 78% Score", "Core & Backend");
        saveCert("MongoDB Java Developer Path", "MongoDB, Inc.", "Mar 23, 2026", "MDBmng70fu6zt", null, "/assets/certs/mongodb-java.jpg", "Verified Path", "Databases & Backend");
        saveCert("Fundamental Algorithms: Design and Analysis", "NPTEL · IIT Kharagpur (SWAYAM)", "Jan – Feb 2026", "NPTEL26CS42S557304867", null, "/assets/certs/nptel-algorithms.jpg", "51% Consolidated Score", "Algorithms & CS");
        saveCert("JavaScript Essentials 2", "Cisco Networking Academy · JS Institute", "Mar 24, 2026", null, null, "/assets/certs/cisco-js2.jpg", "Cisco NetAcad", "Web Development");
        saveCert("JavaScript Essentials 1", "Cisco Networking Academy · JS Institute", "Mar 24, 2026", null, null, "/assets/certs/cisco-js1.jpg", "Cisco NetAcad", "Web Development");
        saveCert("CSS Essentials", "Cisco Networking Academy · JS Institute", "Mar 24, 2026", null, null, "/assets/certs/cisco-css.jpg", "Cisco NetAcad", "Web Development");
        saveCert("HTML Essentials", "Cisco Networking Academy · JS Institute", "Mar 17, 2026", null, null, "/assets/certs/cisco-html.jpg", "Cisco NetAcad", "Web Development");
        saveCert("HP Power Lab 2.0 – National Assessment Round 1", "Unstop / HP", "Nov 2025", "5dd72d99-a246-4470-832d-ead05f00e045", "https://unstop.com/certificate-preview/5dd72d99-a246-4470-832d-ead05f00e045", null, "Assessment", "National Assessment");
        saveCert("FIGMANIA UI/UX Design Workshop", "Dept. of CSE, Anurag University", "Aug 21, 2025", null, null, "/assets/certs/figmania-uiux.jpg", "UI/UX Design", "Design");
        saveCert("Develop AI-Powered Prototypes in Google AI Studio", "Google Cloud", "Aug 23, 2026", null, "https://www.credly.com/go/lbtPh6zi", "/assets/certs/google-ai-studio.jpg", "AI Skill Badge", "AI & Cloud");
        saveCert("MERN Stack Developer Internship – Certificate of Completion", "Alfido Tech · AICTE / ISO 9001:2015", "May 10 – Jul 10, 2026", "BS/REG/120097", "/assets/certs/alfido-completion.pdf", "/assets/certs/alfido-completion.jpg", "2-Month Internship", "Internship & Full-Stack");
        saveCert("Get started with Microsoft Copilot", "Microsoft", "Sep 1, 2026", null, "/assets/certs/microsoft-copilot-start.pdf", "/assets/certs/microsoft-copilot-start.jpg", "Microsoft Copilot", "AI & Cloud");
        saveCert("Explore prebuilt Microsoft 365 Copilot agents", "Microsoft", "Sep 1, 2026", null, "/assets/certs/microsoft-copilot-agents.pdf", "/assets/certs/microsoft-copilot-agents.jpg", "Copilot Agents", "AI & Cloud");
        saveCert("Problem Solving & Innovation (Microcertificate)", "Wadhwani Foundation", "Sep 15, 2026", null, "/assets/certs/wadhwani-problem-solving.pdf", "/assets/certs/wadhwani-problem-solving.jpg", "4 Hours Training", "Problem Solving");
    }

    private void seedCodingProfiles() {
        codingProfileRepository.save(new CodingProfileEntity(
                "LeetCode",
                "macha_ruchith",
                "https://leetcode.com/u/macha_ruchith/",
                "Active problem solver practicing Data Structures, Dynamic Programming, and Algorithms in Java & C++.",
                "Active Solver"
        ));
        codingProfileRepository.save(new CodingProfileEntity(
                "HackerRank",
                "24eg105q45",
                "https://www.hackerrank.com/profile/24eg105q45",
                "Verified programming problem solver across Java, C, and SQL domain tracks.",
                "Problem Solving"
        ));
        codingProfileRepository.save(new CodingProfileEntity(
                "GitHub",
                "Ruchith4560",
                "https://github.com/Ruchith4560",
                "19+ public repositories showcasing full-stack systems, machine learning pipelines, and backend architectures.",
                "19+ Repos"
        ));
    }
}
