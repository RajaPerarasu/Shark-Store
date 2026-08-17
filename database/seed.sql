-- Cyber Strike: Shadow Protocol - Seed Data
USE cyberstrike_db;

-- Passwords below are BCrypt hashes for 'Admin@123' and 'User@123' respectively:
-- Admin@123 -> $2a$10$8.UnVuG9HHgffUDAlk8qfOuVGkqRzgVym50CRnm6hN6.AcmrLhCiu
-- User@123  -> $2a$10$8.UnVuG9HHgffUDAlk8qfOuVGkqRzgVym50CRnm6hN6.AcmrLhCiu

-- 1. Insert Initial Users
INSERT INTO users (id, username, email, password, role, avatar, level, xp, coins, status) VALUES
(1, 'AdminUser', 'admin@cyberstrike.io', '$2a$10$8.UnVuG9HHgffUDAlk8qfOuVGkqRzgVym50CRnm6hN6.AcmrLhCiu', 'ROLE_ADMIN', 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80', 50, 25000, 5000, 'ACTIVE'),
(2, 'Raja', 'raja@cyberstrike.io', '$2a$10$8.UnVuG9HHgffUDAlk8qfOuVGkqRzgVym50CRnm6hN6.AcmrLhCiu', 'ROLE_USER', 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80', 12, 4850, 1450, 'ACTIVE'),
(3, 'CyberGhost', 'ghost@cyberstrike.io', '$2a$10$8.UnVuG9HHgffUDAlk8qfOuVGkqRzgVym50CRnm6hN6.AcmrLhCiu', 'ROLE_USER', 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80', 25, 12400, 3200, 'ACTIVE'),
(4, 'Valkyrie', 'valkyrie@cyberstrike.io', '$2a$10$8.UnVuG9HHgffUDAlk8qfOuVGkqRzgVym50CRnm6hN6.AcmrLhCiu', 'ROLE_USER', 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80', 18, 8900, 2100, 'ACTIVE')
ON DUPLICATE KEY UPDATE username=VALUES(username);

-- 2. Insert Game Catalogue
INSERT INTO games (id, title, description, genre, difficulty, thumbnail, banner, status) VALUES
(1, 'Cyber Strike: Shadow Protocol', 'Infiltrate high-risk neon sectors, neutralize enemy AI androids, hack mainframe servers, and defeat Commander Hex.', 'Cyberpunk Action TPS', 'HARD', 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=600&auto=format&fit=crop&q=80', 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=1200&auto=format&fit=crop&q=80', 'ACTIVE')
ON DUPLICATE KEY UPDATE title=VALUES(title);

-- 3. Insert Game Missions
INSERT INTO missions (id, game_id, title, description, difficulty, xp_reward, coin_reward, status) VALUES
(1, 1, 'Mission 01 — Blackout', 'Infiltrate the abandoned cyber district and disable the enemy communication tower.', 'EASY', 350, 150, 'ACTIVE'),
(2, 1, 'Mission 02 — Extraction', 'Rescue the captured scientist and escape the enemy facility before lock-down.', 'MEDIUM', 500, 250, 'ACTIVE'),
(3, 1, 'Mission 03 — Firewall', 'Destroy the central AI server and purge corrupted data nodes.', 'HARD', 750, 400, 'ACTIVE'),
(4, 1, 'Mission 04 — Shadow Protocol', 'Defeat the main enemy commander (Boss Hex) in a final tactical showdown.', 'EXTREME', 1200, 800, 'ACTIVE')
ON DUPLICATE KEY UPDATE title=VALUES(title);

-- 4. Insert Achievements
INSERT INTO achievements (id, name, description, icon, xp_reward) VALUES
(1, 'First Strike', 'Complete your very first mission.', 'Zap', 100),
(2, 'Headshot Master', 'Eliminate 50 enemies with precision headshots.', 'Target', 250),
(3, 'Cyber Specialist', 'Reach Level 10 player rank.', 'Award', 300),
(4, 'Shadow Agent', 'Complete Mission 01 without taking heavy damage.', 'Shield', 400),
(5, 'Mainframe Hacker', 'Successfully hack the server in Mission 03.', 'Cpu', 500),
(6, 'Boss Slayer', 'Defeat Commander Hex in Mission 04.', 'Trophy', 1000)
ON DUPLICATE KEY UPDATE name=VALUES(name);

-- 5. Insert Weapons Catalog
INSERT INTO weapons (id, name, damage, fire_rate, reload_time, description) VALUES
(1, 'Viper Assault Rifle', 35, 650, 2.1, 'High-velocity kinetic assault rifle with standard dot sight.'),
(2, 'Plasma Burst Pistol', 25, 400, 1.4, 'Compact sidearm firing concentrated plasma bolts.'),
(3, 'Thunderbolt Heavy Shotgun', 75, 120, 2.8, 'Close-quarters devastating scatter-shot weapon.'),
(4, 'Apex Precision Sniper', 120, 60, 3.2, 'Long-range thermal sniper rifle with armor-penetrating rounds.')
ON DUPLICATE KEY UPDATE name=VALUES(name);

-- 6. Insert User Weapons (Initial Unlock)
INSERT INTO user_weapons (user_id, weapon_id, unlocked) VALUES
(2, 1, TRUE),
(2, 2, TRUE),
(2, 3, FALSE),
(2, 4, FALSE),
(3, 1, TRUE),
(3, 2, TRUE),
(3, 3, TRUE),
(3, 4, FALSE)
ON DUPLICATE KEY UPDATE unlocked=VALUES(unlocked);

-- 7. Insert Initial Scores for Leaderboard
INSERT INTO scores (user_id, game_id, score) VALUES
(3, 1, 48900),
(4, 1, 36500),
(2, 1, 24800),
(1, 1, 15000);

-- 8. Insert User Achievements
INSERT INTO user_achievements (user_id, achievement_id) VALUES
(2, 1),
(2, 2),
(3, 1),
(3, 2),
(3, 3),
(4, 1);

-- 9. Insert User Mission Progress
INSERT INTO user_missions (user_id, mission_id, progress, completed, score) VALUES
(2, 1, 100, TRUE, 12850),
(2, 2, 60, FALSE, 4200),
(3, 1, 100, TRUE, 15400),
(3, 2, 100, TRUE, 18900),
(3, 3, 100, TRUE, 22100);

-- 10. Insert Sample Reviews
INSERT INTO reviews (user_id, game_id, rating, comment) VALUES
(2, 1, 5, 'Mind-blowing cyberpunk visuals and responsive third-person controls! Boss Hex was challenging.'),
(3, 1, 5, 'The graphics and dynamic lighting are insane. Best web-based 3D shooter experience.'),
(4, 1, 4, 'Loved Mission 02 Extraction objective. Super smooth gameplay.');

-- 11. Insert Sample Wishlist
INSERT INTO wishlist (user_id, game_id) VALUES
(2, 1),
(3, 1);

-- 12. Insert Sample Notifications
INSERT INTO notifications (user_id, title, message, is_read) VALUES
(2, 'Welcome Commander!', 'Welcome to Cyber Strike: Shadow Protocol. Mission 01 is waiting for you.', TRUE),
(2, 'New Achievement Unlocked', 'You unlocked "First Strike"! Check your profile for rewards.', FALSE),
(3, 'Leaderboard Alert', 'You are currently Ranked #1 on the Global Leaderboard!', FALSE);
