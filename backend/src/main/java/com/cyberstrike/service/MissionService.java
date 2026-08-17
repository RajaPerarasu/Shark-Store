package com.cyberstrike.service;

import com.cyberstrike.dto.MissionCompleteRequest;
import com.cyberstrike.dto.MissionDto;
import com.cyberstrike.entity.*;
import com.cyberstrike.exception.ResourceNotFoundException;
import com.cyberstrike.repository.*;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
public class MissionService {

    private final MissionRepository missionRepository;
    private final UserMissionRepository userMissionRepository;
    private final UserRepository userRepository;
    private final ScoreRepository scoreRepository;
    private final NotificationRepository notificationRepository;
    private final AchievementRepository achievementRepository;
    private final UserAchievementRepository userAchievementRepository;
    private final UserService userService;

    public MissionService(MissionRepository missionRepository,
                          UserMissionRepository userMissionRepository,
                          UserRepository userRepository,
                          ScoreRepository scoreRepository,
                          NotificationRepository notificationRepository,
                          AchievementRepository achievementRepository,
                          UserAchievementRepository userAchievementRepository,
                          UserService userService) {
        this.missionRepository = missionRepository;
        this.userMissionRepository = userMissionRepository;
        this.userRepository = userRepository;
        this.scoreRepository = scoreRepository;
        this.notificationRepository = notificationRepository;
        this.achievementRepository = achievementRepository;
        this.userAchievementRepository = userAchievementRepository;
        this.userService = userService;
    }

    public List<MissionDto> getAllMissions(String userEmail) {
        List<Mission> missions = missionRepository.findAll();
        User user = userEmail != null ? userRepository.findByEmail(userEmail).orElse(null) : null;

        return missions.stream().map(m -> mapToDto(m, user)).collect(Collectors.toList());
    }

    public MissionDto getMissionById(Long id, String userEmail) {
        Mission mission = missionRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Mission not found with id: " + id));
        User user = userEmail != null ? userRepository.findByEmail(userEmail).orElse(null) : null;
        return mapToDto(mission, user);
    }

    @Transactional
    public MissionDto completeMission(Long missionId, String userEmail, MissionCompleteRequest request) {
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new ResourceNotFoundException("User not found: " + userEmail));

        Mission mission = missionRepository.findById(missionId)
                .orElseThrow(() -> new ResourceNotFoundException("Mission not found: " + missionId));

        // 1. Record UserMission progress
        UserMission um = userMissionRepository.findByUserIdAndMissionId(user.getId(), mission.getId())
                .orElse(new UserMission(user, mission, 0, false, 0));

        um.setProgress(100);
        um.setCompleted(true);
        if (request.getScore() > um.getScore()) {
            um.setScore(request.getScore());
        }
        um.setCompletedAt(LocalDateTime.now());
        userMissionRepository.save(um);

        // 2. Save Leaderboard score entry
        scoreRepository.save(new Score(user, mission.getGame(), request.getScore()));

        // 3. Grant XP and Coins to user
        userService.addXpAndCoins(user, mission.getXpReward(), mission.getCoinReward());

        // 4. Create Notification
        notificationRepository.save(new Notification(
            user,
            "Mission Completed!",
            "You completed " + mission.getTitle() + "! Earned +" + mission.getXpReward() + " XP and +" + mission.getCoinReward() + " Coins."
        ));

        // 5. Unlock achievements automatically
        unlockAchievementIfEligible(user, "First Strike");
        if (mission.getTitle().toLowerCase().contains("shadow protocol")) {
            unlockAchievementIfEligible(user, "Boss Slayer");
        }

        return mapToDto(mission, user);
    }

    private void unlockAchievementIfEligible(User user, String achievementName) {
        Optional<Achievement> achOpt = achievementRepository.findByName(achievementName);
        if (achOpt.isPresent()) {
            Achievement ach = achOpt.get();
            if (!userAchievementRepository.existsByUserIdAndAchievementId(user.getId(), ach.getId())) {
                userAchievementRepository.save(new UserAchievement(user, ach));
                userService.addXpAndCoins(user, ach.getXpReward(), 50);
                notificationRepository.save(new Notification(
                    user,
                    "Achievement Unlocked!",
                    "Unlocked: " + ach.getName() + " (+" + ach.getXpReward() + " XP)"
                ));
            }
        }
    }

    private MissionDto mapToDto(Mission mission, User user) {
        MissionDto dto = new MissionDto();
        dto.setId(mission.getId());
        dto.setGameId(mission.getGame().getId());
        dto.setTitle(mission.getTitle());
        dto.setDescription(mission.getDescription());
        dto.setDifficulty(mission.getDifficulty());
        dto.setXpReward(mission.getXpReward());
        dto.setCoinReward(mission.getCoinReward());
        dto.setStatus(mission.getStatus());

        if (user != null) {
            userMissionRepository.findByUserIdAndMissionId(user.getId(), mission.getId())
                .ifPresent(um -> {
                    dto.setUserProgress(um.getProgress());
                    dto.setCompleted(um.getCompleted());
                    dto.setUserHighScore(um.getScore());
                });
        }
        return dto;
    }
}
