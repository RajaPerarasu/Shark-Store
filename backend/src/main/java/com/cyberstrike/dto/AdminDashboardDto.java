package com.cyberstrike.dto;

import java.util.List;

public class AdminDashboardDto {

    private Long totalUsers;
    private Long activeUsers;
    private Long totalMissions;
    private Long completedMissions;
    private Long totalReviews;
    private Long totalScores;
    private List<UserProfileDto> recentUsers;

    public AdminDashboardDto() {}

    public Long getTotalUsers() { return totalUsers; }
    public void setTotalUsers(Long totalUsers) { this.totalUsers = totalUsers; }

    public Long getActiveUsers() { return activeUsers; }
    public void setActiveUsers(Long activeUsers) { this.activeUsers = activeUsers; }

    public Long getTotalMissions() { return totalMissions; }
    public void setTotalMissions(Long totalMissions) { this.totalMissions = totalMissions; }

    public Long getCompletedMissions() { return completedMissions; }
    public void setCompletedMissions(Long completedMissions) { this.completedMissions = completedMissions; }

    public Long getTotalReviews() { return totalReviews; }
    public void setTotalReviews(Long totalReviews) { this.totalReviews = totalReviews; }

    public Long getTotalScores() { return totalScores; }
    public void setTotalScores(Long totalScores) { this.totalScores = totalScores; }

    public List<UserProfileDto> getRecentUsers() { return recentUsers; }
    public void setRecentUsers(List<UserProfileDto> recentUsers) { this.recentUsers = recentUsers; }
}
