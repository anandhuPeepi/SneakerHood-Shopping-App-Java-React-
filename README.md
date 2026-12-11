# SneakerHood

A full-stack sneaker shop built with **Spring Boot** and **React**. Browse a seeded catalogue, search and filter by category, view product details, and manage a cart. A JWT-secured REST API sits behind the storefront, with admin-only endpoints for managing products.

### 🔗 [Live demo](https://sneakerhood-shopping-app-java-react-1.onrender.com)

> The demo runs on Render's free tier. If it has been idle, the first request can take about a minute while the server wakes up.

---

## Screenshots

> Screenshots coming soon. They will live in [`docs/screenshots/`](docs/screenshots/).

<!--
| Home | Product details | Cart |
| --- | --- | --- |
| ![Home](docs/screenshots/home.png) | ![Product](docs/screenshots/product.png) | ![Cart](docs/screenshots/cart.png) |
-->

## Features

- **Product catalogue** with search, category filter and paginated listing
- **Product details** page with images, price, stock and release date
- **Shopping cart** with a checkout dialog
- **Admin product management**: add, update and delete products
- **JWT authentication**: register and log in through `/api/auth`, stateless sessions
- **Role-based access**: public reads, admin-only writes (`ROLE_ADMIN`)
- **Consistent error handling**: a global `@RestControllerAdvice` plus custom JSON 401 and 403 responses
- **Single deployable**: the React build is bundled into the Spring Boot jar and served from the same origin

## Tech stack

| Layer | Technologies |
| --- | --- |
| Backend | Java 21, Spring Boot 3.5, Spring Web, Spring Data JPA, Bean Validation |
| Security | Spring Security, JWT (jjwt 0.11.5), BCrypt password hashing |
| Database | H2 (in-memory for the demo, file-based for local development) |
| Frontend | React 18, Vite 5, React Router 6, Bootstrap 5 / React-Bootstrap, Axios |
| Build and deploy | Maven, multi-stage Docker build, Render |

## Architecture

```
Browser (React SPA)
      │  HTTP / JSON  (Axios, baseURL /api)
      ▼
Spring Boot application (one jar, one port)
  ├── Static files: React build from Frontend/dist, plus SPA route forwarding
  ├── Security filter chain: JwtAuthFilter → role checks → 401/403 handler
  ├── Controllers:  ProductController (/api/products…), AuthController (/api/auth…)
  ├── Services:     ProductService
  └── Repositories: Spring Data JPA → H2
```

The Docker build runs in three stages: Node builds the React app, Maven packages it inside the Spring Boot jar, and a slim JRE image runs the jar.

### Project layout

```
Backend/    Spring Boot API (controllers, service, JPA repos, security, error handling)
Frontend/   React + Vite storefront
Dockerfile  Builds the frontend and backend into one image
```

### REST API

| Method | Endpoint | Access |
| --- | --- | --- |
| GET | `/api/products` | Public |
| GET | `/api/products/page` | Public |
| GET | `/api/products/search` | Public |
| GET | `/api/products/category/{category}` | Public |
| GET | `/api/product/{id}` | Public |
| GET | `/api/product/{id}/image` | Public |
| POST | `/api/auth/register` | Public |
| POST | `/api/auth/login` | Public, returns a JWT |
| POST | `/api/product` | Admin |
| PUT | `/api/product/{id}` | Admin |
| DELETE | `/api/product/{id}` | Admin |

## Run locally

**Prerequisites:** Java 21 and Node.js 20 or newer. Maven is included through the wrapper (`mvnw`).

The backend needs a JWT signing secret of at least 32 characters:

```bash
export APP_JWT_SECRET="change-me-to-a-long-random-string-of-32+-chars"
```

### Option 1: backend and frontend dev servers

```bash
# Terminal 1: API on http://localhost:8080 (demo profile seeds the catalogue)
cd Backend
SPRING_PROFILES_ACTIVE=demo ./mvnw spring-boot:run

# Terminal 2: React dev server on http://localhost:5173 (proxies /api to :8080)
cd Frontend
npm install
npm run dev
```

Without the `demo` profile the backend uses a file-based H2 database in `Backend/data/` and the H2 console at `/h2-console`.

### Option 2: Docker (same as the live demo)

```bash
docker build -t sneakerhood .
docker run -p 8080:8080 -e APP_JWT_SECRET="$APP_JWT_SECRET" -e SPRING_PROFILES_ACTIVE=demo sneakerhood
```

Then open http://localhost:8080.

## Roadmap

- Login and registration UI, with the token sent on API calls
- Server-side orders and checkout
- Backend and frontend tests, plus CI with GitHub Actions
- PostgreSQL with Flyway migrations, and OpenAPI docs

## Author

Built by [Anandhu](https://github.com/anandhuPeepi).
