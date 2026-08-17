package com.cyberstrike.dto;

import java.time.LocalDateTime;

public class UserProfileDto {

    private Long id;
    private String username;
    private String email;
    private String role;
    private String avatar;
    private Integer level;
    private Integer xp;
    private Integer coins;
    private Integer totalScore;
    private Long missionsCompleted;
    private Long achievementsUnlocked;
    private String status;
    private LocalDateTime createdAt;

    public UserProfileDto() {}

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getUsername() { return username; }
    public void setUsername(String username) { this.username = username; }

    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }

    public String getRole() { return role; }
    public void setRole(String role) { this.role = role; }

    public String getAvatar() { return avatar; }
    public void setAvatar(String avatar) { this.avatar = avatar; }

    public Integer getLevel() { return level; }
    public void setLevel(Integer level) { this.level = level; }

    public Integer getXp() { return xp; }
    public void setXp(Integer xp) { this.xp = xp; }

    public Integer getCoins() { return coins; }
    public void setCoins(Integer coins) { this.coins = coins; }

    public Integer getTotalScore() { return totalScore; }
    public void setTotalScore(Integer totalScore) { this.totalScore = totalScore; }

    public Long getMissionsCompleted() { return missionsCompleted; }
    public void setMissionsCompleted(Long missionsCompleted) { this.missionsCompleted = missionsCompleted; }

    public Long getAchievementsUnlocked() { return achievementsUnlocked; }
    public void setAchievementsUnlocked(Long achievementsUnlocked) { this.achievementsUnlocked = achievementsUnlocked; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
}
