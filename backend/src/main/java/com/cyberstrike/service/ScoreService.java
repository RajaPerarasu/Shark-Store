package com.cyberstrike.service;

import com.cyberstrike.dto.LeaderboardEntryDto;
import com.cyberstrike.entity.Score;
import com.cyberstrike.entity.User;
import com.cyberstrike.repository.ScoreRepository;
import com.cyberstrike.repository.UserMissionRepository;
import com.cyberstrike.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.concurrent.atomic.AtomicInteger;

@Service
public class ScoreService {

    private final ScoreRepository scoreRepository;
    private final UserMissionRepository userMissionRepository;

    public ScoreService(ScoreRepository scoreRepository, UserMissionRepository userMissionRepository) {
        this.scoreRepository = scoreRepository;
        this.userMissionRepository = userMissionRepository;
    }

    public List<LeaderboardEntryDto> getLeaderboard() {
        List<Score> scores = scoreRepository.findTop100ByOrderByScoreDesc();
        Map<Long, LeaderboardEntryDto> bestScores = new HashMap<>();

        for (Score s : scores) {
            User u = s.getUser();
            if (!bestScores.containsKey(u.getId()) || s.getScore() > bestScores.get(u.getId()).getScore()) {
                Long completedMissions = userMissionRepository.countByUserIdAndCompletedTrue(u.getId());
                LeaderboardEntryDto entry = new LeaderboardEntryDto(
                    0,
                    u.getId(),
                    u.getUsername(),
                    u.getAvatar(),
                    u.getLevel(),
                    s.getScore(),
                    completedMissions,
                    u.getXp()
                );
                bestScores.put(u.getId(), entry);
            }
        }

        List<LeaderboardEntryDto> leaderboard = new ArrayList<>(bestScores.values());
        leaderboard.sort((a, b) -> Integer.compare(b.getScore(), a.getScore()));

        AtomicInteger rank = new AtomicInteger(1);
        leaderboard.forEach(e -> e.setRank(rank.getAndIncrement()));

        return leaderboard;
    }
}
