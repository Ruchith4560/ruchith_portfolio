# Ruchith Macha – Dynamic Full-Stack Developer Portfolio & CMS

A full-stack developer portfolio and dynamic content management platform engineered with **React 18 + TypeScript + Vite + Tailwind CSS** on the frontend, and **Java 21 + Spring Boot 3.3 + Spring Security + JPA / Hibernate** on the backend, backed by **PostgreSQL**.

Inspired by an editorial dark aesthetic featuring crimson typography, glassmorphism card surfaces, and dynamic administrative content controls.

---

## 🚀 Key Highlights & Architectural Features

- **Editorial Design System**: High-contrast dark theme with crimson red accents (`#e11d48`), animated typography watermarks, and smooth Light/Dark theme switching.
- **Dynamic Content Management (CMS)**: Dedicated secure `/admin` console to modify bio, manage projects, edit skills, view recruiter inquiries, and update resumes without rebuilding frontend code.
- **Verified Engineering Projects**: Deep case-study modals for 6 production projects including *Smart AI Healthcare System*, *FraudLens AI*, *Intelli-Credit*, *DhvaniSense*, *MERN Internship Manager*, and *NextMail AI*.
- **Spring Boot 3.3 & Java 21 REST API**: Layered architecture (Controllers, Services, Repositories, Entities, DTOs) with stateless JWT authentication, password hashing using BCrypt, and input validation.
- **Dual Persistence Architecture**: In-memory H2 database for local development and PostgreSQL for production cloud deployment.
- **Offline / Standalone Hydration**: Frontend includes client caching and fallback hydration to guarantee 100% uptime even during cold backend starts.
- **Interactive OpenAPI 3.0 Docs**: Built-in Swagger UI at `/swagger-ui.html`.
- **Containerization Ready**: Production Dockerfiles and `docker-compose.yml` for single-command orchestration.

---

## 🛠️ Technology Stack

### Frontend
- **Framework**: React 18 with TypeScript
- **Tooling**: Vite 6
- **Styling**: Tailwind CSS with custom editorial crimson color system
- **Routing**: React Router v6
- **Forms & Validation**: React Hook Form with Zod schema resolution
- **Icons**: Lucide React
- **Animations**: Framer Motion & CSS keyframe transitions

### Backend
- **Language**: Java 21 (LTS)
- **Framework**: Spring Boot 3.3.5
- **Security**: Spring Security 6 with stateless JWT Bearer token authentication
- **Data Access**: Spring Data JPA & Hibernate ORM
- **Validation**: Jakarta Bean Validation
- **Documentation**: Springdoc OpenAPI 3.0 / Swagger UI
- **Build Tool**: Apache Maven 3.10

### Databases & DevOps
- **Development Database**: H2 In-Memory
- **Production Database**: PostgreSQL 16
- **Containerization**: Docker & Docker Compose
- **Deployment**: Vercel / Netlify (Frontend) + Render / Railway (Backend) + Managed PostgreSQL

---

## 📁 Repository Structure

```
d:/portfolio/
├── frontend/                     # React + TypeScript + Vite Application
│   ├── public/
│   │   └── assets/               # Real portrait & asset files
│   ├── src/
│   │   ├── components/
│   │   │   ├── common/           # Navbar, Footer, ProjectModal
│   │   │   └── portfolio/        # Hero, About, Skills, Projects, Experience,
│   │   │                         # Education, CodingProfiles, Resume, Contact
│   │   ├── context/              # ThemeContext, AuthContext
│   │   ├── data/                 # Verified initial profile data
│   │   ├── pages/                # HomePage, AdminLoginPage, AdminDashboardPage, NotFoundPage
│   │   ├── services/             # Axios API client with offline hydration
│   │   └── types/                # Strict TypeScript domain interfaces
│   ├── package.json
│   ├── tailwind.config.js
│   └── vite.config.ts
├── backend/                      # Java 21 Spring Boot REST Service
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/com/ruchith/portfolio/
│   │   │   │   ├── config/       # OpenAPI & Initial DataSeeder
│   │   │   │   ├── controller/   # Public & Admin REST Controllers
│   │   │   │   ├── dto/          # Data Transfer Objects (Records)
│   │   │   │   ├── entity/       # JPA Entities
│   │   │   │   ├── exception/    # Global Exception Handler
│   │   │   │   ├── repository/   # Spring Data JPA Repositories
│   │   │   │   ├── security/     # JWT Token Provider & Security Config
│   │   │   │   └── service/      # Business logic & authentication services
│   │   │   └── resources/        # application.yml & application-prod.yml
│   │   └── test/                 # Spring Boot integration & context tests
│   ├── mvnw.cmd
│   └── pom.xml
├── Dockerfile.frontend
├── Dockerfile.backend
├── docker-compose.yml
├── .gitignore
└── README.md
```

---

## 🔌 REST API Endpoints Overview

### Public Endpoints
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/profile` | Retrieve personal biography, contact, and headline |
| `GET` | `/api/skills` | List verified skills categorized across technical domains |
| `GET` | `/api/projects` | List all verified projects with case study details |
| `GET` | `/api/projects/{slug}` | Retrieve deep project case study by slug |
| `GET` | `/api/experience` | Fetch leadership and campus positions |
| `GET` | `/api/education` | Retrieve academic records and coursework |
| `GET` | `/api/certifications` | Fetch verified certifications |
| `GET` | `/api/coding-profiles` | Get LeetCode, HackerRank, and GitHub profiles |
| `POST` | `/api/contact` | Submit recruiter inquiry or collaboration message |

### Admin Endpoints (Requires Bearer JWT)
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/api/admin/auth/login` | Authenticate admin credentials and generate JWT token |
| `GET` | `/api/admin/dashboard/stats` | Aggregate dashboard metrics and unread messages |
| `PUT` | `/api/admin/profile` | Update profile information |
| `POST` | `/api/admin/projects` | Create a new project |
| `PUT` | `/api/admin/projects/{id}` | Edit an existing project |
| `DELETE` | `/api/admin/projects/{id}` | Remove a project |
| `POST` | `/api/admin/skills` | Add a new skill |
| `DELETE` | `/api/admin/skills/{id}` | Remove a skill |
| `GET` | `/api/admin/messages` | View all incoming recruiter messages |
| `PUT` | `/api/admin/messages/{id}/read`| Mark message as read |
| `DELETE` | `/api/admin/messages/{id}` | Delete message |

---

## 💻 Local Quickstart

### Prerequisites
- Node.js 18+ (tested on Node 24)
- Java 21 JDK
- Git

### 1. Running the Frontend
```bash
cd frontend
npm install
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 2. Running the Spring Boot Backend
```bash
cd backend
mvn clean spring-boot:run
```
The backend initializes an in-memory H2 database and seeds verified profile data on port `8080`.
- Swagger UI Documentation: [http://localhost:8080/swagger-ui.html](http://localhost:8080/swagger-ui.html)
- H2 Database Console: [http://localhost:8080/h2-console](http://localhost:8080/h2-console) (JDBC URL: `jdbc:h2:mem:portfoliodb`)

### 3. Running with Docker Compose (Full-Stack + PostgreSQL)
```bash
docker compose up --build
```
This launches:
- Frontend on `http://localhost:80`
- Backend on `http://localhost:8080`
- PostgreSQL on `localhost:5432`

---

## 🛡️ Admin Dashboard & Security

- Access the Admin Portal at `/admin` or `/admin/login`.
- Authentication uses BCrypt password hashing and signed JWT bearer tokens stored securely.
- Initial admin credentials can be set via environment variables:
  - `ADMIN_USERNAME=admin`
  - `ADMIN_PASSWORD=YourSecurePassword123!`
  - `ADMIN_EMAIL=macharuchith1@gmail.com`

---

## 🌐 Production Deployment Guide

### Frontend Deployment (Vercel / Netlify)
1. Push this repository to GitHub: `git push -u origin master`.
2. Connect the repository to **Vercel** or **Netlify**.
3. Set **Root Directory** to `frontend`.
4. Build Command: `npm run build`, Output Directory: `dist`.
5. Add Environment Variable:
   - `VITE_API_URL=https://your-backend.onrender.com/api`

### Backend Deployment (Render / Railway)
1. In **Render** or **Railway**, create a new Web Service from this repository with root directory `backend`.
2. Choose **Java 21 / Maven** or Docker with `Dockerfile.backend`.
3. Create a managed **PostgreSQL** instance and copy the connection URL.
4. Set Environment Variables:
   - `SPRING_PROFILES_ACTIVE=prod`
   - `DATABASE_URL=jdbc:postgresql://<host>:<port>/<dbname>`
   - `DATABASE_USERNAME=<user>`
   - `DATABASE_PASSWORD=<password>`
   - `ADMIN_USERNAME=<your-username>`
   - `ADMIN_PASSWORD=<your-strong-password>`

---

## 👤 Profile & Author

- **Engineer**: Ruchith Macha
- **Institution**: Anurag University, Hyderabad (Class of 2028)
- **Email**: macharuchith1@gmail.com
- **GitHub**: [github.com/Ruchith4560](https://github.com/Ruchith4560)
- **LeetCode**: [leetcode.com/u/macha_ruchith/](https://leetcode.com/u/macha_ruchith/)
- **HackerRank**: [hackerrank.com/profile/24eg105q45](https://www.hackerrank.com/profile/24eg105q45)
- **LinkedIn**: [linkedin.com/in/ruchith-macha](https://www.linkedin.com/in/ruchith-macha)
