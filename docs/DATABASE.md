# Database Architecture — Cyber Strike: Shadow Protocol

## Schema Visual ERD Overview

- **users**: Master account entity storing username, email, BCrypt password, role (`ROLE_USER` / `ROLE_ADMIN`), level, xp, coins, and account status (`ACTIVE` / `DISABLED`).
- **games**: Catalog of games (`Cyber Strike: Shadow Protocol`).
- **missions**: Individual campaign levels (Mission 01 Blackout, Mission 02 Extraction, Mission 03 Firewall, Mission 04 Shadow Protocol).
- **user_missions**: Tracks player completion, completion timestamp, and high score per mission.
- **scores**: Global high score entries per player and game.
- **achievements**: Unlockable badges (First Strike, Boss Slayer, Headshot Master).
- **user_achievements**: User-unlocked achievement records.
- **weapons**: Armory items (Viper Assault Rifle, Plasma Burst Pistol, Thunderbolt Shotgun, Apex Precision Sniper).
- **user_weapons**: Unlocked weapons per user.
- **wishlist**: User wishlist items.
- **reviews**: Player ratings and reviews.
- **notifications**: In-app player notification drawer.

---

## MySQL Initialization

Execute `database/schema.sql` followed by `database/seed.sql` to populate MySQL database `cyberstrike_db`.
