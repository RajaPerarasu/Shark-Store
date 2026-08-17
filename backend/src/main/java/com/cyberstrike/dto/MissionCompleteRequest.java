package com.cyberstrike.dto;

public class MissionCompleteRequest {

    private Integer score = 0;
    private Integer enemiesDefeated = 0;
    private Integer headshots = 0;
    private Integer timeTakenSeconds = 0;

    public MissionCompleteRequest() {}

    public MissionCompleteRequest(Integer score, Integer enemiesDefeated, Integer headshots, Integer timeTakenSeconds) {
        this.score = score;
        this.enemiesDefeated = enemiesDefeated;
        this.headshots = headshots;
        this.timeTakenSeconds = timeTakenSeconds;
    }

    public Integer getScore() { return score; }
    public void setScore(Integer score) { this.score = score; }

    public Integer getEnemiesDefeated() { return enemiesDefeated; }
    public void setEnemiesDefeated(Integer enemiesDefeated) { this.enemiesDefeated = enemiesDefeated; }

    public Integer getHeadshots() { return headshots; }
    public void setHeadshots(Integer headshots) { this.headshots = headshots; }

    public Integer getTimeTakenSeconds() { return timeTakenSeconds; }
    public void setTimeTakenSeconds(Integer timeTakenSeconds) { this.timeTakenSeconds = timeTakenSeconds; }
}
