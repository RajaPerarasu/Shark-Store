# Cyber Strike: Shadow Protocol — REST API Reference

All API requests expect JSON input and return JSON responses.
Base URL: `http://localhost:8080/api`

---

## 1. Authentication Endpoints (`/api/auth`)

### Register New Operative
- **URL**: `POST /api/auth/register`
- **Request Body**:
  ```json
  {
    "username": "Raja",
    "email": "raja@cyberstrike.io",
    "password": "Admin@123",
    "avatar": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80"
  }
  ```
- **Response**: `200 OK` (AuthResponse with JWT Token)

### Login Operative
- **URL**: `POST /api/auth/login`
- **Request Body**:
  ```json
  {
    "emailOrUsername": "admin@cyberstrike.io",
    "password": "Admin@123"
  }
  ```
- **Response**: `200 OK` (AuthResponse containing JWT Token)

---

## 2. User & Profile Endpoints (`/api/users`)

### Get Current User Profile
- **URL**: `GET /api/users/me`
- **Headers**: `Authorization: Bearer <JWT_TOKEN>`
- **Response**: User Profile object with level, XP, coins, score.

### Update Profile
- **URL**: `PUT /api/users/me`
- **Headers**: `Authorization: Bearer <JWT_TOKEN>`
- **Request Body**:
  ```json
  {
    "username": "VanguardRaja",
    "avatar": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80"
  }
  ```

---

## 3. Mission Endpoints (`/api/missions`)

### List All Missions
- **URL**: `GET /api/missions`
- **Response**: Array of 4 active game missions with difficulty, rewards, and user progress.

### Complete Mission & Claim Rewards
- **URL**: `POST /api/missions/{id}/complete`
- **Headers**: `Authorization: Bearer <JWT_TOKEN>`
- **Request Body**:
  ```json
  {
    "score": 12850,
    "enemiesDefeated": 12,
    "headshots": 5,
    "timeTakenSeconds": 90
  }
  ```

---

## 4. Leaderboard Endpoints (`/api/scores`)

### Get Global Leaderboard
- **URL**: `GET /api/scores/leaderboard`
- **Response**: Top 100 players sorted by highest tactical score.

---

## 5. Admin Endpoints (`/api/admin`)

### Get Admin Dashboard Metrics
- **URL**: `GET /api/admin/dashboard`
- **Headers**: `Authorization: Bearer <ADMIN_JWT_TOKEN>`

### Toggle User Account Status
- **URL**: `PUT /api/admin/users/{id}/status`
- **Headers**: `Authorization: Bearer <ADMIN_JWT_TOKEN>`
- **Request Body**: `{ "status": "DISABLED" }`
