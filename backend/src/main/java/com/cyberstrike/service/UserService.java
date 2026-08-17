package com.cyberstrike.service;

import com.cyberstrike.dto.UserProfileDto;
import com.cyberstrike.entity.User;
import com.cyberstrike.exception.ResourceNotFoundException;
import com.cyberstrike.repository.ScoreRepository;
import com.cyberstrike.repository.UserAchievementRepository;
import com.cyberstrike.repository.UserMissionRepository;
import com.cyberstrike.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class UserService {

    private final UserRepository userRepository;
    private final UserMissionRepository userMissionRepository;
    private final UserAchievementRepository userAchievementRepository;
    private final ScoreRepository scoreRepository;

    public UserService(UserRepository userRepository,
                       UserMissionRepository userMissionRepository,
                       UserAchievementRepository userAchievementRepository,
                       ScoreRepository scoreRepository) {
        this.userRepository = userRepository;
        this.userMissionRepository = userMissionRepository;
        this.userAchievementRepository = userAchievementRepository;
        this.scoreRepository = scoreRepository;
    }

    public User getUserByEmail(String email) {
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with email: " + email));
    }

    public UserProfileDto getUserProfile(String email) {
        User user = getUserByEmail(email);

        UserProfileDto dto = new UserProfileDto();
        dto.setId(user.getId());
        dto.setUsername(user.getUsername());
        dto.setEmail(user.getEmail());
        dto.setRole(user.getRole());
        dto.setAvatar(user.getAvatar());
        dto.setLevel(user.getLevel());
        dto.setXp(user.getXp());
        dto.setCoins(user.getCoins());
        dto.setStatus(user.getStatus());
        dto.setCreatedAt(user.getCreatedAt());

        dto.setMissionsCompleted(userMissionRepository.countByUserIdAndCompletedTrue(user.getId()));
        dto.setAchievementsUnlocked(userAchievementRepository.countByUserId(user.getId()));
        dto.setTotalScore(scoreRepository.findHighestScoreByUserId(user.getId()));

        return dto;
    }

    @Transactional
    public UserProfileDto updateProfile(String email, String newUsername, String newAvatar) {
        User user = getUserByEmail(email);

        if (newUsername != null && !newUsername.isBlank() && !newUsername.equals(user.getUsername())) {
            if (userRepository.existsByUsername(newUsername)) {
                throw new IllegalArgumentException("Username is already taken");
            }
            user.setUsername(newUsername);
        }

        if (newAvatar != null && !newAvatar.isBlank()) {
            user.setAvatar(newAvatar);
        }

        userRepository.save(user);
        return getUserProfile(email);
    }

    @Transactional
    public void addXpAndCoins(User user, int xpToAdd, int coinsToAdd) {
        int newXp = user.getXp() + xpToAdd;
        int newCoins = user.getCoins() + coinsToAdd;
        int newLevel = 1 + (newXp / 1000);

        user.setXp(newXp);
        user.setCoins(newCoins);
        user.setLevel(newLevel);

        userRepository.save(user);
    }
}
