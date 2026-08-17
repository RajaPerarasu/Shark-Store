package com.cyberstrike.config;

import com.cyberstrike.entity.*;
import com.cyberstrike.repository.*;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.util.List;

@Component
public class DatabaseSeeder implements CommandLineRunner {

    private final UserRepository userRepository;
    private final GameRepository gameRepository;
    private final MissionRepository missionRepository;
    private final AchievementRepository achievementRepository;
    private final WeaponRepository weaponRepository;
    private final ScoreRepository scoreRepository;
    private final ReviewRepository reviewRepository;
    private final PasswordEncoder passwordEncoder;

    public DatabaseSeeder(UserRepository userRepository,
                          GameRepository gameRepository,
                          MissionRepository missionRepository,
                          AchievementRepository achievementRepository,
                          WeaponRepository weaponRepository,
                          ScoreRepository scoreRepository,
                          ReviewRepository reviewRepository,
                          PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.gameRepository = gameRepository;
        this.missionRepository = missionRepository;
        this.achievementRepository = achievementRepository;
        this.weaponRepository = weaponRepository;
        this.scoreRepository = scoreRepository;
        this.reviewRepository = reviewRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public void run(String... args) {
        // 1. Seed Users if empty
        if (userRepository.count() == 0) {
            User admin = new User("AdminUser", "admin@cyberstrike.io", passwordEncoder.encode("Admin@123"), "ROLE_ADMIN");
            admin.setLevel(50);
            admin.setXp(25000);
            admin.setCoins(5000);
            admin.setAvatar("https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80");
            userRepository.save(admin);

            User raja = new User("Raja", "raja@cyberstrike.io", passwordEncoder.encode("Admin@123"), "ROLE_USER");
            raja.setLevel(12);
            raja.setXp(4850);
            raja.setCoins(1450);
            raja.setAvatar("https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80");
            userRepository.save(raja);

            User ghost = new User("CyberGhost", "ghost@cyberstrike.io", passwordEncoder.encode("Admin@123"), "ROLE_USER");
            ghost.setLevel(25);
            ghost.setXp(12400);
            ghost.setCoins(3200);
            ghost.setAvatar("https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80");
            userRepository.save(ghost);
        }

        // 2. Seed Game if empty
        Game mainGame;
        if (gameRepository.count() == 0) {
            mainGame = new Game(
                "Cyber Strike: Shadow Protocol",
                "Infiltrate high-risk neon sectors, neutralize enemy AI androids, hack mainframe servers, and defeat Commander Hex.",
                "Cyberpunk Action TPS",
                "HARD",
                "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=600&auto=format&fit=crop&q=80",
                "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=1200&auto=format&fit=crop&q=80"
            );
            mainGame = gameRepository.save(mainGame);
        } else {
            mainGame = gameRepository.findAll().get(0);
        }

        // 3. Seed Missions if empty
        if (missionRepository.count() == 0) {
            missionRepository.saveAll(List.of(
                new Mission(mainGame, "Mission 01 — Blackout", "Infiltrate the abandoned cyber district and disable the enemy communication tower.", "EASY", 350, 150),
                new Mission(mainGame, "Mission 02 — Extraction", "Rescue the captured scientist and escape the enemy facility before lock-down.", "MEDIUM", 500, 250),
                new Mission(mainGame, "Mission 03 — Firewall", "Destroy the central AI server and purge corrupted data nodes.", "HARD", 750, 400),
                new Mission(mainGame, "Mission 04 — Shadow Protocol", "Defeat the main enemy commander (Boss Hex) in a final tactical showdown.", "EXTREME", 1200, 800)
            ));
        }

        // 4. Seed Achievements if empty
        if (achievementRepository.count() == 0) {
            achievementRepository.saveAll(List.of(
                new Achievement("First Strike", "Complete your very first mission.", "Zap", 100),
                new Achievement("Headshot Master", "Eliminate 50 enemies with precision headshots.", "Target", 250),
                new Achievement("Cyber Specialist", "Reach Level 10 player rank.", "Award", 300),
                new Achievement("Shadow Agent", "Complete Mission 01 without taking heavy damage.", "Shield", 400),
                new Achievement("Mainframe Hacker", "Successfully hack the server in Mission 03.", "Cpu", 500),
                new Achievement("Boss Slayer", "Defeat Commander Hex in Mission 04.", "Trophy", 1000)
            ));
        }

        // 5. Seed Weapons if empty
        if (weaponRepository.count() == 0) {
            weaponRepository.saveAll(List.of(
                new Weapon("Viper Assault Rifle", 35, 650, 2.1, "High-velocity kinetic assault rifle with standard dot sight."),
                new Weapon("Plasma Burst Pistol", 25, 400, 1.4, "Compact sidearm firing concentrated plasma bolts."),
                new Weapon("Thunderbolt Heavy Shotgun", 75, 120, 2.8, "Close-quarters devastating scatter-shot weapon."),
                new Weapon("Apex Precision Sniper", 120, 60, 3.2, "Long-range thermal sniper rifle with armor-penetrating rounds.")
            ));
        }

        // 6. Seed Scores if empty
        if (scoreRepository.count() == 0) {
            User ghost = userRepository.findByUsername("CyberGhost").orElse(null);
            User raja = userRepository.findByUsername("Raja").orElse(null);
            User admin = userRepository.findByUsername("AdminUser").orElse(null);

            if (ghost != null && mainGame != null) scoreRepository.save(new Score(ghost, mainGame, 48900));
            if (raja != null && mainGame != null) scoreRepository.save(new Score(raja, mainGame, 24800));
            if (admin != null && mainGame != null) scoreRepository.save(new Score(admin, mainGame, 15000));
        }

        // 7. Seed Reviews if empty
        if (reviewRepository.count() == 0) {
            User raja = userRepository.findByUsername("Raja").orElse(null);
            User ghost = userRepository.findByUsername("CyberGhost").orElse(null);
            if (raja != null && mainGame != null) {
                reviewRepository.save(new Review(raja, mainGame, 5, "Mind-blowing cyberpunk visuals and responsive third-person controls! Boss Hex was challenging."));
            }
            if (ghost != null && mainGame != null) {
                reviewRepository.save(new Review(ghost, mainGame, 5, "The graphics and dynamic lighting are insane. Best web-based 3D shooter experience."));
            }
        }
    }
}
