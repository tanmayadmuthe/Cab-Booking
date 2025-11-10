package com.cts.cab_booking.controller;

import com.cts.cab_booking.entity.Rating;
import com.cts.cab_booking.service.RatingService;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@Slf4j
@RestController
@RequestMapping("/api/ratings")
@CrossOrigin(origins = "http://localhost:5173", allowCredentials = "true")
public class RatingController {
    @Autowired
    private RatingService ratingService;

    @PostMapping("/{riderId}")
    public ResponseEntity<?> createRating(@PathVariable int riderId, @RequestBody Rating rating, @RequestHeader("Authorization") String authHeader) {
        String token = authHeader.substring(7);
        log.info("Rating is saving.........");
        return ResponseEntity.ok(ratingService.saveRating(riderId, rating, token));
    }
}
