package com.csms.controller;

import com.csms.entity.ServiceRequest;
import com.csms.entity.User;
import com.csms.service.AuthService;
import com.csms.service.CarService;
import com.csms.service.ServiceRequestManagementService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.Map;

@RestController
@RequestMapping("/api/service-requests")
@CrossOrigin(origins = "*")
public class ServiceRequestController {

    @Autowired
    private ServiceRequestManagementService serviceRequestService;

    @Autowired
    private AuthService authService;

    @Autowired
    private CarService carService;

    @PostMapping
    public ResponseEntity<?> createRequest(@RequestBody Map<String, Object> payload) {
        try {
            Long userId = Long.valueOf(payload.get("userId").toString());
            Long carId = Long.valueOf(payload.get("carId").toString());
            String serviceType = payload.get("serviceType").toString();
            Double amount = payload.get("amount") != null ? Double.valueOf(payload.get("amount").toString()) : 0.0;

            ServiceRequest request = new ServiceRequest();
            request.setUser(authService.getUserById(userId));
            request.setCar(carService.getCarById(carId));
            request.setServiceType(serviceType);
            request.setAmount(amount);
            request.setRequestDate(java.time.LocalDate.now());

            return ResponseEntity.ok(serviceRequestService.createRequest(request));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @GetMapping("/user/{userId}")
    public ResponseEntity<?> getRequestsByUser(@PathVariable Long userId) {
        try {
            User user = authService.getUserById(userId);
            return ResponseEntity.ok(serviceRequestService.getRequestsByUser(user));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @GetMapping("/all")
    public ResponseEntity<?> getAllRequests() {
        try {
            return ResponseEntity.ok(serviceRequestService.getAllRequests());
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @PutMapping("/{requestId}/status")
    public ResponseEntity<?> updateStatus(@PathVariable Long requestId, @RequestBody Map<String, String> statusMap) {
        try {
            String status = statusMap.get("status");
            return ResponseEntity.ok(serviceRequestService.updateStatus(requestId, status));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @PutMapping("/{requestId}/thank-you")
    public ResponseEntity<?> updateThankYouMessage(@PathVariable Long requestId, @RequestBody Map<String, String> payload) {
        try {
            String message = payload.get("message");
            return ResponseEntity.ok(serviceRequestService.updateThankYouMessage(requestId, message));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @PutMapping("/{requestId}/payment")
    public ResponseEntity<?> updatePaymentStatus(@PathVariable Long requestId, @RequestBody Map<String, String> payload) {
        try {
            String status = payload.get("status");
            return ResponseEntity.ok(serviceRequestService.updatePaymentStatus(requestId, status));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @PutMapping("/{requestId}/archive")
    public ResponseEntity<?> archiveRequest(@PathVariable Long requestId) {
        try {
            return ResponseEntity.ok(serviceRequestService.archiveRequest(requestId));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
}
