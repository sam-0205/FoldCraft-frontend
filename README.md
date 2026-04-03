# 🐦 FoldCraft — Origami Learning Platform

A full-stack origami learning website with a beautiful Next.js frontend and a secure Spring Boot backend.

---

## 🗂 Project Structure

```
origami-app/
├── backend/        # Spring Boot (Java 17)
└── frontend/       # Next.js 14 (TypeScript)
```

---

## ⚙️ Backend Setup (Spring Boot)

### Prerequisites
- Java 17+
- Maven 3.8+
- A [Neon PostgreSQL](https://neon.tech) database

### 1. Configure database credentials
Edit `backend/src/main/resources/application.properties`:

```properties
spring.datasource.url=jdbc:postgresql://YOUR_NEON_HOST/YOUR_DB_NAME?sslmode=require
spring.datasource.username=YOUR_NEON_USERNAME
spring.datasource.password=YOUR_NEON_PASSWORD
```

### 2. Install dependencies & run

```bash
cd backend
mvn clean install
mvn spring-boot:run
```

The API will be available at `http://localhost:8080`.

### API Endpoints

| Method | Path | Auth | Description |
|--------|------|------|-------------|
| POST | `/api/auth/register` | Public | Register |
| POST | `/api/auth/login` | Public | Login → JWT |
| POST | `/api/auth/refresh` | Public | Refresh tokens |
| GET | `/api/origamis` | Public | List origamis (filter, paginate) |
| GET | `/api/origamis/:id` | Public | Get single origami |
| GET | `/api/origamis/featured` | Public | Featured origamis |
| GET | `/api/origamis/search?q=` | Public | Search |
| GET | `/api/origamis/categories` | Public | Available categories |
| POST | `/api/origamis` | ADMIN | Create origami |
| PUT | `/api/origamis/:id` | ADMIN | Update origami |
| DELETE | `/api/origamis/:id` | ADMIN | Delete origami |
| POST | `/api/origamis/:id/favorite` | User | Toggle favorite |
| POST | `/api/origamis/:id/complete` | User | Toggle completed |
| GET | `/api/users/me` | User | My profile |
| PUT | `/api/users/me` | User | Update profile |
| GET | `/api/users/me/favorites` | User | My favorites |
| GET | `/api/users/me/completed` | User | My completed |

### Making a user ADMIN
Run this SQL against your Neon DB:
```sql
UPDATE users SET role = 'ADMIN' WHERE username = 'your_username';
```

---

## 🎨 Frontend Setup (Next.js)

### Prerequisites
- Node.js 18+
- npm or yarn

### 1. Install dependencies

```bash
cd frontend
npm install
```

### 2. Configure environment

Edit `frontend/.env.local`:
```
NEXT_PUBLIC_API_URL=http://localhost:8080/api
NEXT_PUBLIC_APP_NAME=FoldCraft
```

### 3. Run development server

```bash
npm run dev
```

Frontend available at `http://localhost:3000`.

---

## 🌟 Features

### Frontend
- **Homepage** with animated hero, category grid, featured origamis, CTA
- **Explore page** with filtering by category + difficulty, sort, search, pagination
- **Origami detail page** with image, embedded YouTube tutorial, step-by-step guide
- **Tutorials page** showcasing video-enabled origamis
- **Categories page** browse by style and difficulty
- **Auth pages** — login & register with password strength meter
- **Profile page** with favorites and completed tabs
- Responsive on mobile, tablet, desktop
- JWT-based auth with auto token refresh
- Smooth animations via Framer Motion
- Toast notifications

### Backend
- JWT authentication (access + refresh tokens)
- Role-based access control (USER / ADMIN)
- Paginated, filtered, sortable origami listing
- Full-text search
- View count tracking
- Favorites & completion tracking per user
- Neon PostgreSQL with JPA/Hibernate
- Global exception handling
- CORS configured for local development

---

## 📦 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | Next.js 14, TypeScript, MUI v5, Framer Motion |
| State | Zustand, React Query |
| Backend | Spring Boot 3.2, Java 17 |
| Security | Spring Security + JWT (jjwt 0.12) |
| Database | Neon PostgreSQL (via JPA/Hibernate) |
| Auth | JWT access + refresh tokens |

---

## 🚀 Deployment Tips

- **Backend**: Deploy to Railway, Render, or any Java-compatible host. Set env vars for DB credentials and JWT secret.
- **Frontend**: Deploy to Vercel. Set `NEXT_PUBLIC_API_URL` to your deployed backend URL.
- **CORS**: Update `app.cors.allowed-origins` in `application.properties` to your production frontend URL.
