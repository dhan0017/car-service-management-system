package com.csms.repository;

import com.csms.entity.ServiceRequest;
import com.csms.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ServiceRequestRepository extends JpaRepository<ServiceRequest, Long> {
    List<ServiceRequest> findByUser(User user);
    List<ServiceRequest> findAllByOrderByRequestDateDesc();
}
