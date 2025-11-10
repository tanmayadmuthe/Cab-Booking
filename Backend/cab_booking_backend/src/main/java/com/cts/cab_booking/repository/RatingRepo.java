package com.cts.cab_booking.repository;

import com.cts.cab_booking.entity.Rating;
import org.springframework.data.jpa.repository.JpaRepository;

public interface RatingRepo extends JpaRepository<Rating, Integer> {
}
