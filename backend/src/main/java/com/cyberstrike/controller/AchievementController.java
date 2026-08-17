package com.cyberstrike.controller;

import com.cyberstrike.entity.Achievement;
import com.cyberstrike.entity.UserAchievement;
import com.cyberstrike.exception.ResourceNotFoundException;
import com.cyberstrike.repository.AchievementRepository;
import com.cyberstrike.repository.UserAchievementRepository;
import com.cyberstrike.repository.UserRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/achievements")
public class AchievementController {

    private final AchievementRepository achievementRepository;
    private final UserAchievementRepository userAchievementRepository;
    private final UserRepository userRepository;

    public AchievementController(AchievementRepository achievementRepository,
                                 UserAchievementRepository userAchievementRepository,
                                 UserRepository userRepository) {
        this.achievementRepository = achievementRepository;
        this.userAchievementRepository = userAchievementRepository;
        this.userRepository = userRepository;
    }

    @GetMapping
    public ResponseEntity<List<Achievement>> getAllAchievements() {
        return ResponseEntity.ok(achievementRepository.findAll());
    }

    @GetMapping("/me")
    public ResponseEntity<List<UserAchievement>> getMyAchievements(@AuthenticationPrincipal UserDetails userDetails) {
        var user = userRepository.findByEmail(userDetails.getUsername())
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        return ResponseEntity.ok(userAchievementRepository.findByUserId(user.getId()));
    }
}
