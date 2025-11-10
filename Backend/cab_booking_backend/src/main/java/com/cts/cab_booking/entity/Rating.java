package com.cts.cab_booking.entity;

import com.fasterxml.jackson.annotation.JsonBackReference;
import jakarta.persistence.*;
import lombok.*;

@Entity
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Rating {
    @Id
    @Column(name = "RatingId")
    @GeneratedValue(strategy = GenerationType.AUTO)
    private int ratingId;


    @ManyToOne
    @JoinColumn(name = "RideId")
    @JsonBackReference("rating-ride")
    private Ride rides;


    @ManyToOne
    @JoinColumn(name = "FromUserId")
    @JsonBackReference("rating-user")
    private User fromUserId;

    @ManyToOne
    @JoinColumn(name = "ToUserId")
    @JsonBackReference("rating-driver")
    private User toUserId;

    @Column(name = "Score")
    private int score;

    @Column(name = "Comment")
    private String comment;

}
