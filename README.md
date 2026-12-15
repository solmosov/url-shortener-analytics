# URL Shortener Analytics

A self-hosted URL shortener with a real-time analytics dashboard. Every click is captured asynchronously, enriched (browser, OS, device, traffic source) and streamed live to the UI over WebSocket, so redirects stay fast no matter how much traffic a link gets.

![Dashboard demo](docs/demo.gif)

## Screenshots

<details>
<summary><b>Dashboard</b></summary>
<br>
<img src="docs/screenshots/dashboard.png" alt="Dashboard" width="800">
</details>

<details>
<summary><b>Analytics</b></summary>
<br>
<img src="docs/screenshots/analytics.png" alt="Analytics" width="800">
</details>

<details>
<summary><b>Links</b></summary>
<br>
<img src="docs/screenshots/links.png" alt="Links" width="800">
</details>

<details>
<summary><b>QR Codes</b></summary>
<br>
<img src="docs/screenshots/qr-codes.png" alt="QR Codes" width="800">
</details>

<details>
<summary><b>Notifications</b></summary>
<br>
<img src="docs/screenshots/notifications.png" alt="Notifications" width="800">
<br><br>
<img src="docs/screenshots/notifications-events.png" alt="Notification Events" width="800">
</details>

<details>
<summary><b>Settings</b></summary>
<br>
<img src="docs/screenshots/settings.png" alt="Settings" width="800">
<br><br>
<img src="docs/screenshots/settings-appearance.png" alt="Appearance" width="800">
</details>

## Highlights

- **Fast redirects**: link lookups are served from Redis; click recording never blocks the redirect.
- **Async click pipeline**: clicks go through RabbitMQ and are written to PostgreSQL in batches.
- **Real-time analytics**: clicks over time, hourly distribution, browsers, operating systems, device types, traffic sources and a world map. The dashboard updates live via WebSocket.
- **Privacy-friendly visitor counting**: visitors are identified by a salted hash, raw IPs are not stored.
- **Multi-channel notifications**: link expiring / expired and click milestone alerts via Browser Push (Firebase), Telegram bot and Email, with per-event preferences.
- **Auth**: JWT access tokens with rotating refresh tokens stored in HttpOnly cookies.
- **QR codes** for every short link.

## Tech Stack

| Layer | Technologies |
| --- | --- |
| Backend | Java 21, Spring Boot 4, Spring Security, Spring Data JPA, WebSocket |
| Data & messaging | PostgreSQL 18, Redis 8, RabbitMQ 4 |
| Frontend | React 19, TypeScript, Vite, MUI, TanStack Query, MUI X Charts, d3-geo |
| Integrations | Firebase Cloud Messaging, Telegram Bot API, SMTP, YAUAA (user-agent parsing) |
| Infra | Docker Compose, Nginx |

## Architecture

```mermaid
flowchart LR
    V[Visitor] -->|GET /code| N[Nginx]
    N --> B[Spring Boot]
    B -->|lookup| R[(Redis)]
    B -->|click event| Q[[RabbitMQ]]
    Q --> W[Batch writer]
    W --> P[(PostgreSQL)]
    W -->|clicks saved| S[WebSocket]
    S --> D[React dashboard]
    B -->|milestones, expiration| NS[Notifications]
    NS --> E[Push / Telegram / Email]
```

## Quick Start (Docker)

**Requirements:** Docker with Compose v2, Node.js 20+ and npm.

**Estimated time for the first run: about 5–10 minutes** (image pulls and the backend build dominate; later runs take under a minute).

```bash
git clone https://github.com/solmosov/url-shortener-analytics.git
cd url-shortener-analytics
cp .env.example .env
```

Fill in the required values in `.env`:

| Variable | How to get it |
| --- | --- |
| `JWT_SECRET` | `openssl rand -base64 32` |
| `CLICK_HASH_SECRET` | `openssl rand -base64 32` |
| `APP_BASE_URL` | Public URL of the app, e.g. `http://localhost` |
| `WEBSOCKET_ORIGINS` | Same origin as the frontend, e.g. `http://localhost` |
| `TELEGRAM_BOT_TOKEN` | Create a bot with [@BotFather](https://t.me/BotFather) |
| `MAIL_USERNAME`, `MAIL_PASSWORD` | Gmail address and an [App Password](https://support.google.com/accounts/answer/185833) |

Database, Redis and RabbitMQ values work out of the box with the defaults.

Add your Firebase service account key to `backend/src/main/resources/firebase-service-account.json` and fill the `VITE_FIREBASE_*` values below (needed for Browser Push).

Build the frontend and start everything:

```bash
cp frontend/.env.example frontend/.env
cd frontend && npm ci && npm run build && cd ..
docker compose up -d --build
```

Open `http://localhost` when all containers are healthy:

```bash
docker compose ps
```

## Local Development

Start only the infrastructure:

```bash
docker compose up -d db redis rabbitmq
```

Run the backend (dev profile, Swagger UI at `http://localhost:8080/swagger`):

```bash
cd backend
export POSTGRES_USER=postgres POSTGRES_PASSWORD=secret
export SPRING_DATASOURCE_URL=jdbc:postgresql://localhost:5434/url_shortener_analytics_db
export RABBITMQ_HOST=localhost
export JWT_SECRET=$(openssl rand -base64 32)
export CLICK_HASH_SECRET=$(openssl rand -base64 32)
export TELEGRAM_BOT_TOKEN=<token>
./mvnw spring-boot:run
```

Run the frontend (`http://localhost:5173`):

```bash
cd frontend
npm ci
npm run dev
```

## Configuration

| File | Purpose |
| --- | --- |
| `.env` | Backend, database and infrastructure settings (see `.env.example`) |
| `frontend/.env` | API URL and Firebase web config (see `frontend/.env.example`) |
| `backend/src/main/resources/application-*.yaml` | Per-profile Spring settings (`dev`, `prod`, `test`) |

## Project Structure

```
.
├── backend/              Spring Boot app (feature-based packages: link, click, analytics, notification, realtime, ...)
├── frontend/             React + Vite SPA
├── nginx/                Reverse proxy and static hosting config
└── docker-compose.yml    PostgreSQL, Redis, RabbitMQ, backend, Nginx
```

## License

MIT