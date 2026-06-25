# Mohamed Gara — Personal Portfolio

A modern, full-stack personal portfolio website showcasing projects, services, and professional experience. Built with **Next.js 16** on the frontend and a **Spring Boot 3** REST API backend with PostgreSQL.

**Website:** [mohamed-gara.netlify.app](https://mohamed-gara.netlify.app/)

## Features

- **Internationalization (i18n)** — Full English and French translations via `next-intl`
- **Smooth Scrolling** — Fluid scroll experience powered by Lenis
- **Animated UI** — Framer Motion entrance animations, Swiper carousels, Three.js 3D starfield background
- **Service Pages & Multi-Step Requests** — Browse service packs with pricing, submit detailed project requests
- **Project Portfolio** — Dynamic project pages with slug-based routing
- **Contact Forms** — Full and partial contact forms with email notification to admin
- **JWT Authentication** — Secure login with access/refresh tokens, role-based authorization (`ROLE_ADMIN`) *(not implemented in the frontend yet)*
- **Email Notifications** — Asynchronous email alerts for new contact messages and service orders (with retry logic) *(email config management not implemented in the frontend yet)*
- **Database Migrations** — Flyway-managed PostgreSQL schema with 13 versioned migrations
- **Admin Dashboard** — Manage services, packages, features, users, and view messages/orders *(not implemented in the frontend yet)*
- **Responsive Design** — Mobile sidebar navigation, adaptive layouts with Tailwind CSS v4 and DaisyUI
- **API Documentation** — Swagger UI at `/swagger-ui.html` *(backend only)*

## Screenshots

### Desktop

![Desktop Screenshot 1](personal_website_frontend/public/screenshots/screenshot1.png)

![Desktop Screenshot 2](personal_website_frontend/public/screenshots/screenshot3.png)

### Mobile
![Mobile Screenshot](personal_website_frontend/public/screenshots/screenshot2.png)



## Technical Implementation

- **Architecture** — Monorepo with decoupled Next.js frontend and Spring Boot REST API, communicating over HTTP
- **Component-Driven Frontend** — 28+ reusable UI components (Button, Card, Modal, Badge, etc.) with section wrappers for consistent layout
- **Type Safety** — Full TypeScript frontend with strict typing; Java 17 with MapStruct DTO mapping and Bean Validation
- **Server State Management** — React Hook Form + Zod for form validation; Java Records/DTOs for API contracts
- **Security** — JWT-based authentication with 15-min access tokens and 7-day refresh tokens (stored in DB, httpOnly cookies)
- **Event-Driven Architecture** — Spring ApplicationEventPublisher for async email notifications with retry (5 attempts, 2s backoff)
- **Database** — PostgreSQL with Flyway migrations (`ddl-auto: validate` for production safety)
- **Error Handling** — Comprehensive global exception handler, error boundaries, and structured error responses
- **Testing** — Testcontainers for PostgreSQL integration tests, Mockito for unit tests
- **Performance** — Server Components (Next.js RSC), memoization, lazy loading, optimized re-renders

## Tech Stack

| Technology | Purpose |
|---|---|
| **Next.js 16** (App Router) | React framework with server components, file-based routing |
| **React 19** | UI library |
| **TypeScript** | Type-safe frontend development |
| **Tailwind CSS v4** | Utility-first CSS framework |
| **DaisyUI** | Tailwind CSS component library |
| **framer-motion** | Declarative animations |
| **swiper** | Touch-enabled carousels |
| **three.js** | 3D starfield background |
| **lenis** | Smooth scrolling |
| **react-hook-form + zod** | Form state management & validation |
| **next-intl** | Internationalization |
| **Java 17** | Backend language |
| **Spring Boot 3.5** | REST API framework |
| **Spring Security** | JWT authentication & authorization |
| **Spring Data JPA** | ORM / database access |
| **PostgreSQL** | Relational database |
| **Flyway** | Database migrations |
| **jjwt** | JWT token generation & parsing |
| **MapStruct** | Java object mapping |
| **Lombok** | Boilerplate reduction |
| **Spring Mail** | Email notifications |
| **Spring Retry** | Retryable email sending |
| **Testcontainers** | Integration testing with PostgreSQL |
| **OpenAPI / Swagger** | API documentation |

## Installation & Setup

### Prerequisites

- Node.js 20+
- pnpm 9+
- Java 17+
- Maven (wrapper included)
- PostgreSQL 16+

### 1. Clone the repository

```bash
git clone <repository-url>
cd frontend
```

### 2. Database

Create a PostgreSQL database:

```bash
createdb tneventsandpub
```

Or via Docker:

```bash
docker run -d --name pg \
  -e POSTGRES_DB=tneventsandpub \
  -e POSTGRES_USER=admin \
  -e POSTGRES_PASSWORD=password \
  -p 5432:5432 postgres:16
```

### 3. Backend setup

```bash
cd personal_website_backend
```

Create `.env` in this directory:

```env
DB_HOST=localhost
DB_PORT=5432
DB_NAME=tneventsandpub
DB_USER=admin
DB_PASSWORD=password

JWT_ACCESS_SECRET_KEY=<your-secret>
JWT_REFRESH_SECRET_KEY=<your-secret>
ENCRYPTION_KEY=<your-encryption-key>
SALT=<your-salt>

MAIL_HOST=smtp.gmail.com
MAIL_PORT=587
MAIL_USERNAME=
MAIL_PASSWORD=
```

Run the backend:

```bash
./mvnw spring-boot:run
```

API available at `http://localhost:8080` — Swagger UI at `http://localhost:8080/swagger-ui.html`.

### 4. Frontend setup

```bash
cd ../personal_website_frontend
pnpm install
pnpm dev
```

App available at `http://localhost:3000`.

## Project Structure

```
frontend/
├── personal_website_frontend/      # Next.js 16 frontend
│   ├── messages/                   # i18n translation files (en, fr)
│   ├── public/                     # Static assets
│   ├── src/
│   │   ├── app/                    # App Router pages (/, /about, /services, /projects, /contact)
│   │   ├── components/             # React components (features, forms, layout, sections, ui)
│   │   ├── data/                   # Static content (services, projects)
│   │   ├── i18n/                   # next-intl configuration
│   │   ├── lib/                    # Utilities (routes)
│   │   └── types/                  # TypeScript type definitions
│   └── package.json
│
└── personal_website_backend/       # Spring Boot 3 REST API
    ├── src/main/java/.../
    │   ├── app_user/               # Users, roles, user management
    │   ├── common/                 # Exception handlers, test endpoints
    │   ├── config/                 # Security, JPA auditing, common beans
    │   ├── contact_message/        # Contact form messages
    │   ├── notification/           # Email config, dynamic mail sending, event listeners
    │   ├── security/               # JWT auth, filters, login/logout
    │   ├── service/                # Services, packages, features CRUD
    │   ├── service_order/          # Service order management
    │   └── token/                  # Refresh token persistence
    ├── src/main/resources/db/migration/  # 13 Flyway migrations
    ├── pom.xml
    └── mvnw / mvnw.cmd
```

## API Overview

| Endpoint | Method | Auth | Description |
|---|---|---|---|
| `/api/auth/login` | POST | Public | Login, returns JWT |
| `/api/auth/refresh` | POST | Public | Refresh access token |
| `/api/service` | GET | Public | List all services |
| `/api/service/{id}` | GET | Public | Service details |
| `/api/service_package/{id}` | GET | Public | Package details |
| `/api/contact_message` | POST | Public | Submit contact message |
| `/api/service_order` | POST | Public | Submit service order |
| `/api/test/db` | GET | Public | Test database connection |
| `/api/user/**` | * | ADMIN | User management |
| `/api/email_config/**` | * | ADMIN | Email configuration |
| `/api/service/**` | POST/PATCH/DELETE | ADMIN | Service CRUD |
| `/api/service_package/**` | POST/PATCH/DELETE | ADMIN | Package CRUD |
| `/api/package_feature/**` | POST/PATCH/DELETE | ADMIN | Feature CRUD |
| `/api/contact_message` | GET | ADMIN | List messages |
| `/api/service_order` | GET | ADMIN | List orders |

## Environment Variables

| Variable | Default | Description |
|---|---|---|
| `DB_HOST` | `localhost` | PostgreSQL host |
| `DB_PORT` | `5432` | PostgreSQL port |
| `DB_NAME` | `tneventsandpub` | Database name |
| `DB_USER` | `admin` | Database user |
| `DB_PASSWORD` | `password` | Database password |
| `SERVER_PORT` | `8080` | Backend port |
| `JWT_ACCESS_SECRET_KEY` | — | JWT access token secret |
| `JWT_REFRESH_SECRET_KEY` | — | JWT refresh token secret |
| `ENCRYPTION_KEY` | — | Email password encryption key |
| `SALT` | — | Email password encryption salt |
| `MAIL_HOST` | `smtp.gmail.com` | SMTP server |
| `MAIL_PORT` | `587` | SMTP port |
| `MAIL_USERNAME` | — | SMTP username (Gmail App Email) |
| `MAIL_PASSWORD` | — | SMTP app password |

## Scripts

### Frontend

| Script | Command |
|---|---|
| `pnpm dev` | Start development server |
| `pnpm build` | Production build |
| `pnpm start` | Start production server |
| `pnpm lint` | Run ESLint |

### Backend

| Command | Description |
|---|---|
| `./mvnw spring-boot:run` | Run development server |
| `./mvnw clean package -DskipTests` | Build JAR |
| `java -jar target/tn-events-and-pub-0.0.1-SNAPSHOT.jar` | Run production JAR |

## Deployment

### Frontend

```bash
cd personal_website_frontend
pnpm build
```

Deploy `.next/` output to **Vercel**, **Netlify**, or any Node.js host.

### Backend

```bash
cd personal_website_backend
./mvnw clean package -DskipTests
```

Deploy the JAR to **Render**, **Railway**, **VPS**, or any Java host.

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## About the Developer

Built by **Mohamed Gara** — a Full Stack Engineer passionate about building scalable, modern, and production-ready web applications, from database architecture to responsive frontend experiences.

**Connect with me:**
- GitHub: [github.com/garamohamed98](https://github.com/garamohamed98)
- LinkedIn: [linkedin.com/in/gara-mohamed-62516419a](https://www.linkedin.com/in/gara-mohamed-62516419a/)
