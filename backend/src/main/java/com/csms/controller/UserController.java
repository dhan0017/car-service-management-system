package com.csms.controller;

import com.csms.entity.Car;
import com.csms.entity.User;
import com.csms.service.AuthService;
import com.csms.service.CarService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/users")
@CrossOrigin(origins = "*")
public class UserController {

    @Autowired
    private CarService carService;

    @Autowired
    private AuthService authService;

    @PostMapping("/{userId}/cars")
    public ResponseEntity<?> addCar(@PathVariable Long userId, @RequestBody Car car) {
        try {
            User user = authService.getUserById(userId);
            car.setUser(user);
            return ResponseEntity.ok(carService.addCar(car));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @GetMapping("/{userId}/cars")
    public ResponseEntity<?> getCars(@PathVariable Long userId) {
        try {
            User user = authService.getUserById(userId);
            return ResponseEntity.ok(carService.getCarsByUser(user));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
}
