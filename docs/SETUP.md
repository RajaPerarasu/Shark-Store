# Setup & Quick Start Guide — Cyber Strike: Shadow Protocol

## Prerequisites
- Node.js (v18+)
- Java JDK 17+ or Java 21/25
- MySQL 8.0+ (Optional: Embedded H2 database runs automatically if MySQL server is offline)

---

## 1. Backend Setup
1. Open terminal in `backend/`
2. Configure `application.yml` or set environment variables (`DB_URL`, `DB_USERNAME`, `DB_PASSWORD`, `JWT_SECRET`).
3. Run Spring Boot application using Java:
   ```bash
   # Using Maven wrapper or java launcher
   mvn spring-boot:run
   ```

---

## 2. Frontend Setup
1. Open terminal in `frontend/`
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start Vite Development Server:
   ```bash
   npm run dev
   ```
4. Access web application at `http://localhost:5173`.
