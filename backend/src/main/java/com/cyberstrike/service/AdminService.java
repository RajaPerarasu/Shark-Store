package com.cyberstrike.service;

import com.cyberstrike.dto.AdminDashboardDto;
import com.cyberstrike.dto.UserProfileDto;
import com.cyberstrike.entity.Game;
import com.cyberstrike.entity.Mission;
import com.cyberstrike.entity.User;
import com.cyberstrike.exception.ResourceNotFoundException;
import com.cyberstrike.repository.*;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class AdminService {

    private final UserRepository userRepository;
    private final MissionRepository missionRepository;
    private final UserMissionRepository userMissionRepository;
    private final ReviewRepository reviewRepository;
    private final ScoreRepository scoreRepository;
    private final GameRepository gameRepository;
    private final UserService userService;

    public AdminService(UserRepository userRepository,
                        MissionRepository missionRepository,
                        UserMissionRepository userMissionRepository,
                        ReviewRepository reviewRepository,
                        ScoreRepository scoreRepository,
                        GameRepository gameRepository,
                        UserService userService) {
        this.userRepository = userRepository;
        this.missionRepository = missionRepository;
        this.userMissionRepository = userMissionRepository;
        this.reviewRepository = reviewRepository;
        this.scoreRepository = scoreRepository;
        this.gameRepository = gameRepository;
        this.userService = userService;
    }

    public AdminDashboardDto getDashboardStats() {
        AdminDashboardDto dto = new AdminDashboardDto();
        dto.setTotalUsers(userRepository.count());
        dto.setActiveUsers(userRepository.findAll().stream().filter(u -> "ACTIVE".equalsIgnoreCase(u.getStatus())).count());
        dto.setTotalMissions(missionRepository.count());
        dto.setCompletedMissions(userMissionRepository.count());
        dto.setTotalReviews(reviewRepository.count());
        dto.setTotalScores(scoreRepository.count());

        List<UserProfileDto> recents = userRepository.findAll().stream()
                .limit(5)
                .map(u -> userService.getUserProfile(u.getEmail()))
                .collect(Collectors.toList());
        dto.setRecentUsers(recents);

        return dto;
    }

    public List<UserProfileDto> getAllUsers() {
        return userRepository.findAll().stream()
                .map(u -> userService.getUserProfile(u.getEmail()))
                .collect(Collectors.toList());
    }

    @Transactional
    public UserProfileDto updateUserStatus(Long userId, String status) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with id: " + userId));
        user.setStatus(status.toUpperCase());
        userRepository.save(user);
        return userService.getUserProfile(user.getEmail());
    }

    @Transactional
    public void deleteUser(Long userId) {
        userRepository.deleteById(userId);
    }

    @Transactional
    public Mission createMission(Mission mission) {
        if (mission.getGame() == null || mission.getGame().getId() == null) {
            Game defaultGame = gameRepository.findAll().stream().findFirst()
                    .orElseThrow(() -> new ResourceNotFoundException("No game exists to attach mission to"));
            mission.setGame(defaultGame);
        }
        return missionRepository.save(mission);
    }

    @Transactional
    public Mission updateMission(Long id, Mission updated) {
        Mission existing = missionRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Mission not found with id: " + id));
        existing.setTitle(updated.getTitle());
        existing.setDescription(updated.getDescription());
        existing.setDifficulty(updated.getDifficulty());
        existing.setXpReward(updated.getXpReward());
        existing.setCoinReward(updated.getCoinReward());
        existing.setStatus(updated.getStatus());
        return missionRepository.save(existing);
    }

    @Transactional
    public void deleteMission(Long id) {
        missionRepository.deleteById(id);
    }
}
