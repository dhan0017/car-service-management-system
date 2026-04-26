package com.csms.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDate;

@Entity
@Table(name = "service_requests")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class ServiceRequest {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @ManyToOne
    @JoinColumn(name = "car_id", nullable = false)
    private Car car;

    @Column(name = "service_type")
    private String serviceType;

    @Column(name = "request_date")
    private LocalDate requestDate;

    @Column(nullable = false)
    private String status; // PENDING, IN_PROGRESS, COMPLETED, CANCELLED

    @Column(name = "thank_you_message")
    private String thankYouMessage;

    @Column(name = "payment_status")
    private String paymentStatus; // UNPAID, PAID

    @Column(name = "amount")
    private Double amount;

    @Column(name = "is_archived", nullable = false)
    private boolean isArchived = false;
}
