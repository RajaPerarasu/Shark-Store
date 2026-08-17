package com.cyberstrike.controller;

import com.cyberstrike.dto.MissionCompleteRequest;
import com.cyberstrike.dto.MissionDto;
import com.cyberstrike.service.MissionService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/missions")
public class MissionController {

    private final MissionService missionService;

    public MissionController(MissionService missionService) {
        this.missionService = missionService;
    }

    @GetMapping
    public ResponseEntity<List<MissionDto>> getAllMissions(@AuthenticationPrincipal UserDetails userDetails) {
        String email = userDetails != null ? userDetails.getUsername() : null;
        return ResponseEntity.ok(missionService.getAllMissions(email));
    }

    @GetMapping("/{id}")
    public ResponseEntity<MissionDto> getMissionById(@PathVariable Long id, @AuthenticationPrincipal UserDetails userDetails) {
        String email = userDetails != null ? userDetails.getUsername() : null;
        return ResponseEntity.ok(missionService.getMissionById(id, email));
    }

    @PostMapping("/{id}/complete")
    public ResponseEntity<MissionDto> completeMission(
            @PathVariable Long id,
            @AuthenticationPrincipal UserDetails userDetails,
            @RequestBody MissionCompleteRequest request) {
        return ResponseEntity.ok(missionService.completeMission(id, userDetails.getUsername(), request));
    }
}
