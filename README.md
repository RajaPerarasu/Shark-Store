# Cyber Strike: Shadow Protocol

> **Production-Ready Full-Stack AAA-Inspired 3D Gaming Platform**

[![React](https://img.shields.io/badge/Frontend-React%2019%20%7C%20TypeScript%20%7C%20Vite-00F0FF?style=for-the-badge&logo=react)](https://react.dev)
[![Three.js](https://img.shields.io/badge/3D%20Engine-Three.js%20%7C%20React%20Three%20Fiber-8B5CF6?style=for-the-badge&logo=three.js)](https://docs.pmnd.rs/react-three-fiber)
[![Spring Boot](https://img.shields.io/badge/Backend-Spring%20Boot%203.2%20%7C%20Java%2017+-6DB33F?style=for-the-badge&logo=springboot)](https://spring.io)
[![MySQL](https://img.shields.io/badge/Database-MySQL%208.0%20%7C%20JPA%20Hibernate-4479A1?style=for-the-badge&logo=mysql)](https://www.mysql.com)

---

## ⚡ Overview

**Cyber Strike: Shadow Protocol** is a modern, AAA-inspired cyberpunk gaming platform featuring a fully playable 3D third-person tactical action game. Built with a realistic virtual human player character, dynamic camera controls, reactive enemy AI, and full full-stack persistence powered by Java Spring Boot and MySQL.

---

## 🎮 3D Playable Game Features

- **Realistic Virtual Human Character**: Detailed tactical body armor, glowing cyber visor, combat boots, and an animated skeletal hierarchy supporting 11 distinct movement & combat states (Idle, Walk, Run, Sprint, Jump, Crouch, Aim, Shoot, Reload, Hit Reaction, Death).
- **Tactical Third-Person Controls**: WASD movement, Mouse camera look, Aiming over the shoulder (Right-Click), Shooting (Left-Click), Reloading (R), Crouch (C), Sprint (Shift), Interact (E), Pause Menu (ESC).
- **Cyberpunk City Arena**: Volumetric fog, streetlamps, elevated skybridges, holographic billboards, cover barriers, and interactive objective server nodes.
- **Enemy AI System**:
  - **Soldier**: Patrols, detects player within radius, chases, shoots.
  - **Heavy**: High armor, heavy plasma weapon.
  - **Elite**: Fast movement, high accuracy.
  - **Boss Commander Hex**: Phase attack patterns, giant boss health bar overlay, area energy pulse attacks.
- **Synthesizer Web Audio Engine**: Procedurally generates gunshot SFX, footsteps, explosion sounds, hit marker ticks, victory jingles, and ambient synth BGM.

---

## 🔒 Full-Stack Platform Features

- **JWT Authentication & BCrypt Security**: Registration, Login, Logout, role-based authorization (`ROLE_USER`, `ROLE_ADMIN`).
- **Player Progression System**: Leveling up (Level = 1 + XP / 1000), coin rewards, mission progress tracking stored in MySQL.
- **Global Leaderboard**: Live high-score ranking table with global/weekly/monthly filters and player rank highlight.
- **Achievement Vault**: Unlockable combat badges (First Strike, Boss Slayer, Headshot Master).
- **Admin Control Suite (`/admin`)**: Real-time analytics dashboard, user status toggle/delete, mission editor, and review moderation.

---

## 🛠️ Technology Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React, TypeScript, Vite, Tailwind CSS, Three.js, React Three Fiber, `@react-three/drei`, Zustand, Axios, Lucide Icons, React Router v6 |
| **Backend** | Java, Spring Boot, Spring Web, Spring Security, JWT (JJWT), Spring Data JPA, Hibernate, Bean Validation, Maven |
| **Database** | MySQL 8.0+ (with automatic embedded H2 fallback for instant development execution) |

---

## 🔑 Default Development Credentials

| Account Role | Email | Username | Password |
| :--- | :--- | :--- | :--- |
| **ADMIN** | `admin@cyberstrike.io` | `AdminUser` | `Admin@123` |
| **USER** | `raja@cyberstrike.io` | `Raja` | `Admin@123` |

> [!WARNING]
> Change default development passwords before deploying to production environment.

---

## 📁 Directory Structure

```
cyber-strike/
├── frontend/                 # Vite React 19 + TypeScript + R3F Frontend
│   ├── src/
│   │   ├── components/       # Sticky Navbar, Footer, Protected Routes
│   │   ├── game/             # PlayerCharacter, CyberCityEnvironment, EnemyAI, HUDOverlay, GameCanvas
│   │   ├── pages/            # LandingPage, LoginPage, DashboardPage, MissionsPage, PlayGamePage, Leaderboard, Admin
│   │   ├── services/         # Axios REST API Client
│   │   ├── store/            # Zustand Stores (Auth, Settings)
│   │   └── utils/            # Web Audio Sound Synthesizer
│   └── package.json
├── backend/                  # Java Spring Boot REST Backend
│   ├── src/main/java/com/cyberstrike/
│   │   ├── config/           # DatabaseSeeder & Security Config
│   │   ├── controller/       # Auth, User, Mission, Score, Admin Controllers
│   │   ├── dto/              # Auth & Request DTOs
│   │   ├── entity/           # 11 JPA MySQL Entities
│   │   ├── repository/       # JPA Repositories
│   │   ├── security/         # JwtTokenProvider & Filter
│   │   └── service/          # Business Services
│   └── pom.xml
├── database/
│   ├── schema.sql            # MySQL Database DDL Schema
│   └── seed.sql              # Initial Seed Dataset
├── docs/                     # API, DATABASE, and SETUP Documentation
├── .env.example
└── README.md
```

---

## 🚀 Quick Setup & Execution

### 1. Database Setup
Create database in MySQL or execute:
```bash
mysql -u root -p < database/schema.sql
mysql -u root -p < database/seed.sql
```

### 2. Frontend Execution
```bash
cd frontend
npm install
npm run dev
```
Open browser at `http://localhost:5173`.
