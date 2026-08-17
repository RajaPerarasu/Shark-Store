package com.cyberstrike.service;

import com.cyberstrike.dto.ReviewDto;
import com.cyberstrike.entity.Game;
import com.cyberstrike.entity.Review;
import com.cyberstrike.entity.User;
import com.cyberstrike.exception.ResourceNotFoundException;
import com.cyberstrike.repository.GameRepository;
import com.cyberstrike.repository.ReviewRepository;
import com.cyberstrike.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class ReviewService {

    private final ReviewRepository reviewRepository;
    private final GameRepository gameRepository;
    private final UserRepository userRepository;

    public ReviewService(ReviewRepository reviewRepository, GameRepository gameRepository, UserRepository userRepository) {
        this.reviewRepository = reviewRepository;
        this.gameRepository = gameRepository;
        this.userRepository = userRepository;
    }

    public List<ReviewDto> getReviewsByGame(Long gameId) {
        return reviewRepository.findByGameIdOrderByCreatedAtDesc(gameId)
                .stream().map(this::mapToDto).collect(Collectors.toList());
    }

    public List<ReviewDto> getAllReviews() {
        return reviewRepository.findAllByOrderByCreatedAtDesc()
                .stream().map(this::mapToDto).collect(Collectors.toList());
    }

    public ReviewDto addReview(Long gameId, String userEmail, Integer rating, String comment) {
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new ResourceNotFoundException("User not found: " + userEmail));
        Game game = gameRepository.findById(gameId)
                .orElseThrow(() -> new ResourceNotFoundException("Game not found: " + gameId));

        Review review = new Review(user, game, rating, comment);
        Review saved = reviewRepository.save(review);
        return mapToDto(saved);
    }

    public void deleteReview(Long reviewId) {
        reviewRepository.deleteById(reviewId);
    }

    private ReviewDto mapToDto(Review review) {
        ReviewDto dto = new ReviewDto();
        dto.setId(review.getId());
        dto.setUserId(review.getUser().getId());
        dto.setUsername(review.getUser().getUsername());
        dto.setAvatar(review.getUser().getAvatar());
        dto.setGameId(review.getGame().getId());
        dto.setRating(review.getRating());
        dto.setComment(review.getComment());
        dto.setCreatedAt(review.getCreatedAt());
        return dto;
    }
}
