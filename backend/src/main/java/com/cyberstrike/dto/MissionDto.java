package com.cyberstrike.dto;

public class MissionDto {

    private Long id;
    private Long gameId;
    private String title;
    private String description;
    private String difficulty;
    private Integer xpReward;
    private Integer coinReward;
    private String status;
    private Integer userProgress = 0;
    private Boolean completed = false;
    private Integer userHighScore = 0;

    public MissionDto() {}

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public Long getGameId() { return gameId; }
    public void setGameId(Long gameId) { this.gameId = gameId; }

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public String getDifficulty() { return difficulty; }
    public void setDifficulty(String difficulty) { this.difficulty = difficulty; }

    public Integer getXpReward() { return xpReward; }
    public void setXpReward(Integer xpReward) { this.xpReward = xpReward; }

    public Integer getCoinReward() { return coinReward; }
    public void setCoinReward(Integer coinReward) { this.coinReward = coinReward; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public Integer getUserProgress() { return userProgress; }
    public void setUserProgress(Integer userProgress) { this.userProgress = userProgress; }

    public Boolean getCompleted() { return completed; }
    public void setCompleted(Boolean completed) { this.completed = completed; }

    public Integer getUserHighScore() { return userHighScore; }
    public void setUserHighScore(Integer userHighScore) { this.userHighScore = userHighScore; }
}
