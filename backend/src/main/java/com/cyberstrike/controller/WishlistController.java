package com.cyberstrike.controller;

import com.cyberstrike.entity.Game;
import com.cyberstrike.service.WishlistService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/wishlist")
public class WishlistController {

    private final WishlistService wishlistService;

    public WishlistController(WishlistService wishlistService) {
        this.wishlistService = wishlistService;
    }

    @GetMapping
    public ResponseEntity<List<Game>> getWishlist(@AuthenticationPrincipal UserDetails userDetails) {
        return ResponseEntity.ok(wishlistService.getUserWishlist(userDetails.getUsername()));
    }

    @PostMapping("/{gameId}")
    public ResponseEntity<Map<String, String>> addToWishlist(
            @PathVariable Long gameId,
            @AuthenticationPrincipal UserDetails userDetails) {
        wishlistService.addToWishlist(userDetails.getUsername(), gameId);
        return ResponseEntity.ok(Map.of("message", "Game added to wishlist"));
    }

    @DeleteMapping("/{gameId}")
    public ResponseEntity<Map<String, String>> removeFromWishlist(
            @PathVariable Long gameId,
            @AuthenticationPrincipal UserDetails userDetails) {
        wishlistService.removeFromWishlist(userDetails.getUsername(), gameId);
        return ResponseEntity.ok(Map.of("message", "Game removed from wishlist"));
    }
}
