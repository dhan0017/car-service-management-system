package com.csms.service;

import com.csms.entity.ServiceRequest;
import com.csms.entity.User;
import com.csms.repository.ServiceRequestRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class ServiceRequestManagementService {

    @Autowired
    private ServiceRequestRepository serviceRequestRepository;

    public ServiceRequest createRequest(ServiceRequest request) {
        request.setStatus("PENDING");
        request.setPaymentStatus("UNPAID");
        return serviceRequestRepository.save(request);
    }

    public List<ServiceRequest> getRequestsByUser(User user) {
        return serviceRequestRepository.findByUser(user);
    }

    public List<ServiceRequest> getAllRequests() {
        return serviceRequestRepository.findAllByOrderByRequestDateDesc();
    }

    public ServiceRequest updateStatus(Long requestId, String status) {
        ServiceRequest request = serviceRequestRepository.findById(requestId)
                .orElseThrow(() -> new RuntimeException("Request not found!"));
        request.setStatus(status);
        return serviceRequestRepository.save(request);
    }

    public ServiceRequest updateThankYouMessage(Long requestId, String message) {
        ServiceRequest request = serviceRequestRepository.findById(requestId)
                .orElseThrow(() -> new RuntimeException("Request not found!"));
        request.setThankYouMessage(message);
        return serviceRequestRepository.save(request);
    }

    public ServiceRequest updatePaymentStatus(Long requestId, String status) {
        ServiceRequest request = serviceRequestRepository.findById(requestId)
                .orElseThrow(() -> new RuntimeException("Request not found!"));
        request.setPaymentStatus(status);
        return serviceRequestRepository.save(request);
    }

    public ServiceRequest archiveRequest(Long requestId) {
        ServiceRequest request = serviceRequestRepository.findById(requestId)
                .orElseThrow(() -> new RuntimeException("Request not found!"));
        request.setArchived(true);
        return serviceRequestRepository.save(request);
    }
}
