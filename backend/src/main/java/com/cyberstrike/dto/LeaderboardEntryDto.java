package com.cyberstrike.dto;

public class LeaderboardEntryDto {

    private Integer rank;
    private Long userId;
    private String username;
    private String avatar;
    private Integer level;
    private Integer score;
    private Long missionsCompleted;
    private Integer xp;

    public LeaderboardEntryDto() {}

    public LeaderboardEntryDto(Integer rank, Long userId, String username, String avatar, Integer level, Integer score, Long missionsCompleted, Integer xp) {
        this.rank = rank;
        this.userId = userId;
        this.username = username;
        this.avatar = avatar;
        this.level = level;
        this.score = score;
        this.missionsCompleted = missionsCompleted;
        this.xp = xp;
    }

    public Integer getRank() { return rank; }
    public void setRank(Integer rank) { this.rank = rank; }

    public Long getUserId() { return userId; }
    public void setUserId(Long userId) { this.userId = userId; }

    public String getUsername() { return username; }
    public void setUsername(String username) { this.username = username; }

    public String getAvatar() { return avatar; }
    public void setAvatar(String avatar) { this.avatar = avatar; }

    public Integer getLevel() { return level; }
    public void setLevel(Integer level) { this.level = level; }

    public Integer getScore() { return score; }
    public void setScore(Integer score) { this.score = score; }

    public Long getMissionsCompleted() { return missionsCompleted; }
    public void setMissionsCompleted(Long missionsCompleted) { this.missionsCompleted = missionsCompleted; }

    public Integer getXp() { return xp; }
    public void setXp(Integer xp) { this.xp = xp; }
}
