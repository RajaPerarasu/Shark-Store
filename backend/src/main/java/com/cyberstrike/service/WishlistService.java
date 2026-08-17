package com.cyberstrike.service;

import com.cyberstrike.entity.Game;
import com.cyberstrike.entity.User;
import com.cyberstrike.entity.Wishlist;
import com.cyberstrike.exception.ResourceNotFoundException;
import com.cyberstrike.repository.GameRepository;
import com.cyberstrike.repository.UserRepository;
import com.cyberstrike.repository.WishlistRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class WishlistService {

    private final WishlistRepository wishlistRepository;
    private final GameRepository gameRepository;
    private final UserRepository userRepository;

    public WishlistService(WishlistRepository wishlistRepository, GameRepository gameRepository, UserRepository userRepository) {
        this.wishlistRepository = wishlistRepository;
        this.gameRepository = gameRepository;
        this.userRepository = userRepository;
    }

    public List<Game> getUserWishlist(String userEmail) {
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new ResourceNotFoundException("User not found: " + userEmail));
        return wishlistRepository.findByUserId(user.getId())
                .stream().map(Wishlist::getGame).collect(Collectors.toList());
    }

    @Transactional
    public void addToWishlist(String userEmail, Long gameId) {
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new ResourceNotFoundException("User not found: " + userEmail));
        Game game = gameRepository.findById(gameId)
                .orElseThrow(() -> new ResourceNotFoundException("Game not found: " + gameId));

        if (!wishlistRepository.existsByUserIdAndGameId(user.getId(), game.getId())) {
            wishlistRepository.save(new Wishlist(user, game));
        }
    }

    @Transactional
    public void removeFromWishlist(String userEmail, Long gameId) {
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new ResourceNotFoundException("User not found: " + userEmail));
        wishlistRepository.deleteByUserIdAndGameId(user.getId(), gameId);
    }
}
