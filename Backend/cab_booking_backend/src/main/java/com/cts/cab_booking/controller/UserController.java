package com.cts.cab_booking.controller;

import com.cts.cab_booking.entity.User;
import com.cts.cab_booking.exception.UserAlreadyFoundException;
import com.cts.cab_booking.helper.AuthRequest;
import com.cts.cab_booking.helper.AuthResponse;
import com.cts.cab_booking.helper.Role;
import com.cts.cab_booking.securityConfig.JwtUtil;
import com.cts.cab_booking.service.UserService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.web.bind.annotation.*;


import java.util.Optional;


@RestController
@RequestMapping("/api/users")
@Slf4j
@CrossOrigin(origins = "http://localhost:5173")
@Tag(name = "Users Controller", description = "User Crud operation and login page")
public class UserController {
    @Autowired
    private UserService userService;

    @Autowired
    private AuthenticationManager authenticationManager;

    @Autowired
    private JwtUtil jwtUtil;

    @Operation(summary = "User Registration")
    @PostMapping("/register")
    public ResponseEntity<String> saveUser(@RequestBody User user) {
        try {
            Optional<User> isUser = userService.getUserByEmail(user.getEmail());
            if (isUser.isPresent()) {
                throw new UserAlreadyFoundException("User is already found");
            }
            user.setRole(Role.USER);
            userService.saveUser(user);
        } catch (UserAlreadyFoundException e) {
            log.error("User is not saved ====" + e.getMessage());
            return ResponseEntity.ok("AlreadyFound");
        }
        return ResponseEntity.ok("SavedUser");
    }

    @Operation(summary = "Get User by id")
    @GetMapping("/profile/{id}")
    public ResponseEntity<User> getUserById(@PathVariable Integer id) {
        User user = userService.getUserById(id);
        System.out.println("==================" + user.getEmail());
        return ResponseEntity.ok(user);
    }


    @Operation(summary = "Authenticate user login by username and password")
    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody AuthRequest request) {
        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(request.getUsername(), request.getPassword())
        );
        log.info("User login started ============================== {}", request.getUsername());
        User user = userService.getUserByEmail(request.getUsername())
                .orElseThrow(() -> new UsernameNotFoundException("User not found"));
        String token = jwtUtil.generateToken(user.getEmail(), user.getRole().name());
        return ResponseEntity.ok(new AuthResponse(token, user.getRole()));
    }


    @Operation(summary = "Delete user by id")
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Integer id) {
        try {
            User user1 = userService.deleteUserById(id);
            if (user1 == null) {
                throw new UsernameNotFoundException("User not found with id: " + id);
            }
            log.info("User with id {} deleted successfully", id);
            return ResponseEntity.noContent().build();
        } catch (Exception ex) {
            log.error("Failed to delete user {}: {}", id, ex.getMessage());
            throw new UsernameNotFoundException("User not found or could not be deleted");
        }
    }

    @Operation(summary = "Get all the user details")
    @GetMapping
    public ResponseEntity<?> allUserDetails() {
        log.info("User is getting all user details");
        return ResponseEntity.ok(userService.getAllUser());
    }

    @Operation(summary="Get current user with token")
    @GetMapping("/current")
    public User getCurrentUser(@RequestHeader("Authorization") String authHeader){
        String token=authHeader.replace("Bearer ","");
        return userService.getUserByToken(token);
    }

    @Operation(summary = "Update user details")
    @PutMapping
    public ResponseEntity<?> updateDetails(@RequestHeader("Authorization") String authHeader,@RequestBody User userData) {
        log.info("Updated user details");
        String token=authHeader.replace("Bearer ","");
        return ResponseEntity.ok(userService.updateUser(token,userData));
    }
}