package com.cyberstrike.controller;

import com.cyberstrike.dto.ReviewDto;
import com.cyberstrike.service.ReviewService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api")
public class ReviewController {

    private final ReviewService reviewService;

    public ReviewController(ReviewService reviewService) {
        this.reviewService = reviewService;
    }

    @GetMapping("/games/{gameId}/reviews")
    public ResponseEntity<List<ReviewDto>> getGameReviews(@PathVariable Long gameId) {
        return ResponseEntity.ok(reviewService.getReviewsByGame(gameId));
    }

    @PostMapping("/games/{gameId}/reviews")
    public ResponseEntity<ReviewDto> addReview(
            @PathVariable Long gameId,
            @AuthenticationPrincipal UserDetails userDetails,
            @RequestBody Map<String, Object> body) {
        Integer rating = (Integer) body.get("rating");
        String comment = (String) body.get("comment");
        return ResponseEntity.ok(reviewService.addReview(gameId, userDetails.getUsername(), rating, comment));
    }
}
