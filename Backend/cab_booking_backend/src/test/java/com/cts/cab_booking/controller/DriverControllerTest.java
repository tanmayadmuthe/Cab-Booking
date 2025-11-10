package com.cts.cab_booking.controller;

import com.cts.cab_booking.entity.Driver;
import com.cts.cab_booking.entity.User;
import com.cts.cab_booking.helper.DriverRegistration;
import com.cts.cab_booking.service.DriverService;
import com.cts.cab_booking.service.UserService;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;

import java.util.ArrayList;
import java.util.List;

import static org.mockito.Mockito.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
class DriverControllerTest {

    private MockMvc mockMvc;

    @Mock
    private DriverService driverService;

    @Mock
    private UserService userService;

    @InjectMocks
    private DriverController driverController;

    private ObjectMapper objectMapper;

    private Driver sampleDriver;
    private DriverRegistration sampleRegistration;
    private User sampleUser;

    @BeforeEach
    void setUp() {
        MockitoAnnotations.openMocks(this);
        mockMvc = MockMvcBuilders.standaloneSetup(driverController).build();
        objectMapper = new ObjectMapper();
//        sampleUser = new User(1, "rahul@example.com", "Rahul", 9634236534L, Role.DRIVER,"securePass");
        sampleDriver = new Driver(1, sampleUser, "Rahul", 99992231243L, "Mp0892367832893793", "Xuv 500", new ArrayList<>());

        sampleRegistration = new DriverRegistration();
        sampleRegistration.setName("Rahul");
        sampleRegistration.setPhone(99992231243L);
        sampleRegistration.setLicenseNumber("Mp0892367832893793");
        sampleRegistration.setVehicleDetails("Xuv 500");
        sampleRegistration.setPasswordHash("securePass");
        sampleRegistration.setEmail("rahul@example.com");
    }

    @Test
    void testRegisterDriverSuccess() throws Exception {
        doNothing().when(driverService).saveDriver(any(Driver.class));
        doNothing().when(userService).saveUser(any(User.class));

        mockMvc.perform(post("/api/drivers/register")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(sampleRegistration)))
                .andExpect(status().isOk())
                .andExpect(content().string("Driver is saved"));
    }

    @Test
    void testRegisterDriverFailure() throws Exception {
        doThrow(new RuntimeException("DB error")).when(driverService).saveDriver(any(Driver.class));

        mockMvc.perform(post("/api/drivers/register")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(sampleRegistration)))
                .andExpect(status().isInternalServerError())
                .andExpect(content().string("Driver registration failed"));
    }

    @Test
    void testAllDriverDetails() throws Exception {
        List<Driver> drivers = List.of(sampleDriver);
        when(driverService.getAllDriver()).thenReturn(drivers);

        mockMvc.perform(get("/api/drivers"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].name").value("Rahul"));
    }

    @Test
    void testDriverDetailByIdFound() throws Exception {
        when(driverService.getDriverById(1)).thenReturn(sampleDriver);

        mockMvc.perform(get("/api/drivers/1"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.name").value("Rahul"));
    }

    @Test
    void testDriverDetailByIdNotFound() throws Exception {
        when(driverService.getDriverById(1)).thenThrow(new RuntimeException("Driver not found"));

        mockMvc.perform(get("/api/drivers/1"))
                .andExpect(status().isNotFound())
                .andExpect(content().string("Driver not found"));
    }
}
