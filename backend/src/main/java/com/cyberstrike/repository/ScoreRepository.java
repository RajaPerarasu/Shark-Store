package com.cyberstrike.repository;

import com.cyberstrike.entity.Score;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ScoreRepository extends JpaRepository<Score, Long> {
    List<Score> findTop100ByOrderByScoreDesc();
    List<Score> findByUserId(Long userId);

    @Query("SELECT COALESCE(MAX(s.score), 0) FROM Score s WHERE s.user.id = :userId")
    Integer findHighestScoreByUserId(Long userId);
}
