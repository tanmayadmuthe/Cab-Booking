package com.cts.cab_booking.service.impl;

import com.cts.cab_booking.entity.Driver;
import com.cts.cab_booking.entity.Payment;
import com.cts.cab_booking.entity.Ride;
import com.cts.cab_booking.entity.User;
import com.cts.cab_booking.helper.Method;
import com.cts.cab_booking.helper.Status;
import com.cts.cab_booking.repository.PaymentRepo;
import com.cts.cab_booking.repository.RideRepo;
import com.cts.cab_booking.service.UserService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;
import org.mockito.junit.jupiter.MockitoExtension;

import java.time.LocalDateTime;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class PaymentServiceImplTest {
    @Mock
    private PaymentRepo paymentRepo;
    @Mock
    private RideRepo rideRepo;
    @Mock
    private UserService userService;

    @InjectMocks
    private PaymentServiceImpl paymentService;

    private Payment samplePayment;
    private Ride sampleRide;
    private User sampleUser;
    private Driver sampleDriver;

    @BeforeEach
    void setUp() {

        MockitoAnnotations.openMocks(this);

        sampleUser = User.builder()
                .userId(1)
                .name("Rahul")
                .email("rahul@example.com")
                .build();

        sampleDriver = Driver.builder()
                .driverId(1)
                .name("Driver Kumar")
                .build();

        sampleRide = Ride.builder()
                .riderId(1)
                .userRide(sampleUser)
                .driver(sampleDriver)
                .build();

        samplePayment = Payment.builder()
                .paymentId(1)
                .ride(sampleRide)
                .userPayment(sampleUser)
                .amount(500)
                .method(Method.UPI)
                .status(Status.PENDING)
                .time(LocalDateTime.now())
                .build();

    }

    @DisplayName("Test Save Payment")
    @Test
    void testSavePayment() {

        when(paymentRepo.save(any(Payment.class))).thenReturn(samplePayment);

        Payment saved = paymentService.savePayment(samplePayment);

        assertNotNull(saved);
        assertEquals(Status.PENDING, saved.getStatus());
        verify(paymentRepo, times(1)).save(samplePayment);

    }


    @DisplayName("Testing Get Payment By Id")
    @Test
    void testGetPaymentById() {
        when(paymentRepo.findById(1)).thenReturn(Optional.of(samplePayment));

        Payment found = paymentService.getPaymentById(1);

        assertNotNull(found);
        assertEquals(1, found.getPaymentId());
    }


    @Test
    void deletePaymentById() {
    }


    @DisplayName("Updating Payment Status")
    @Test
    void testUpdatePayment() {
        samplePayment.setStatus(Status.SUCCESS);
        when(paymentRepo.findById(1)).thenReturn(Optional.of(samplePayment));
        when(paymentRepo.save(any(Payment.class))).thenReturn(samplePayment);

        Payment updated = paymentService.updatePayment(samplePayment);

        assertEquals(Status.SUCCESS, updated.getStatus());
        verify(paymentRepo).save(samplePayment);
    }


    @Test
    void testGetPaymentByRideId() {

        when(rideRepo.findById(1)).thenReturn(Optional.of(sampleRide));
        when(paymentRepo.findByRide(sampleRide)).thenReturn(samplePayment);
        Payment result = paymentService.getPaymentByRideId(1);

        assertNotNull(result);
        assertEquals(samplePayment.getPaymentId(), result.getPaymentId());
        verify(rideRepo).findById(1);
        verify(paymentRepo).findByRide(sampleRide);

    }


//    @Test
//    void testGetPaymentDetailsByPaymentId() {
//        when(paymentRepo.findById(1)).thenReturn(Optional.of(samplePayment));
//
//      PaymentResponse response = paymentService.getPaymentDetailsByPaymentId(1);
//
//        assertEquals(samplePayment.getPaymentId() response.g);
//    }


    @Test
    void getRideByPaymentId() {
        when(paymentRepo.findById(1)).thenReturn(Optional.of(samplePayment));
        Ride result = paymentService.getRideByPaymentId(1);
        assertEquals(result, sampleRide);
        assertEquals(result.getRiderId(), sampleRide.getRiderId());


    }
}