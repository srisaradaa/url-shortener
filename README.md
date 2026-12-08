# URL Shortener

A full-stack URL shortener with user accounts, per-user link management, and click analytics. Spring Boot REST API with JWT authentication, and a React dashboard.

**Live Demo:** [tinylink-0508.netlify.app](https://tinylink-0508.netlify.app)
> The backend runs on Render's free tier, so the first request after inactivity may take upto 1 minute.

![Dashboard](docs/dashboard.png)
![Analytics](docs/analytics.png)

## Features

- Register and log in with JWT authentication (BCrypt-hashed passwords)
- Create 8-character Base62 short links, visible only to the user who created them
- HTTP 302 redirection with click tracking
- Date-wise click analytics per link and aggregated across all links, shown in a Chart.js dashboard

## Tech Stack

- **Backend:** Java 17, Spring Boot, Spring Security, JWT, Spring Data JPA/Hibernate, PostgreSQL, Maven
- **Frontend:** React, Vite, Tailwind CSS, React Query, Axios, React Hook Form, Chart.js
- **Deployment:** Docker, Render (backend), Netlify (frontend)

## API Endpoints

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/auth/public/register` | No | Register |
| POST | `/api/auth/public/login` | No | Log in, returns JWT |
| POST | `/api/urls/shorten` | Yes | Create a short URL |
| GET | `/api/urls/myurls` | Yes | List your short URLs |
| GET | `/api/urls/analytics/{shortUrl}` | Yes | Clicks by date for one URL |
| GET | `/api/urls/totalClicks` | Yes | Clicks by date across all your URLs |
| GET | `/{shortUrl}` | No | Redirect and record a click |

## Run Locally

**Prerequisites:** Java 17, Node.js 18+, a PostgreSQL database

**Backend** (`url-shortener-sb`): set these environment variables, then run `./mvnw spring-boot:run`

```bash
DATABASE_URL=jdbc:postgresql://localhost:5432/urlshortener
DATABASE_USERNAME=postgres
DATABASE_PASSWORD=your_password
JWT_SECRET=your_base64_secret   # generate with: openssl rand -base64 32
FRONTEND_URL=http://localhost:5173
```

**Frontend** (`url-shortener-frontend`): create a `.env` file, then run `npm install` and `npm run dev`

```env
VITE_BACKEND_URL=http://localhost:8080
VITE_REACT_FRONT_END_URL=http://localhost:5173
```

## Author

**Sri Saradaa K** · [LinkedIn](https://www.linkedin.com/in/sri-saradaa-k-26b149277/) · [GitHub](https://github.com/srisaradaa)
