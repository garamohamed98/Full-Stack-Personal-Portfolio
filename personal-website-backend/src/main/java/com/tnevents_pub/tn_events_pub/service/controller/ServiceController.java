package com.tnevents_pub.tn_events_pub.service.controller;

import com.tnevents_pub.tn_events_pub.service.service.ServiceService;
import com.tnevents_pub.tn_events_pub.service.dto.request.*;
import com.tnevents_pub.tn_events_pub.service.dto.response.ServiceResponse;
import com.tnevents_pub.tn_events_pub.service.dto.response.ServiceSummaryResponse;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("api/service")
public class ServiceController {
    private final ServiceService serviceService;

    @PostMapping
    @PreAuthorize("hasAuthority('ROLE_ADMIN')")
    public ResponseEntity<ServiceSummaryResponse> createService(@Valid @RequestBody ServiceRequest serviceRequest){
        ServiceSummaryResponse response = serviceService.createService(serviceRequest);
        return ResponseEntity.ok(response);
    }

    @GetMapping
    public ResponseEntity<List<ServiceSummaryResponse>> getServicesList(){
        List<ServiceSummaryResponse> response = serviceService.getServicesList();
        return ResponseEntity.ok(response);
    }

    @GetMapping("/{id}")
    public ResponseEntity<ServiceResponse> getService(@PathVariable Long id){
        ServiceResponse response = serviceService.getService(id);
        return ResponseEntity.ok(response);
    }

    @PatchMapping("/{id}")
    @PreAuthorize("hasAuthority('ROLE_ADMIN')")
    public ResponseEntity<ServiceSummaryResponse> updateService(
            @PathVariable Long id,
            @Valid @RequestBody ServiceUpdateRequest serviceUpdateRequest){
        ServiceSummaryResponse response = serviceService.updateService(id,serviceUpdateRequest);
        return ResponseEntity.ok(response);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasAuthority('ROLE_ADMIN')")
    public ResponseEntity<Void> deleteService(@PathVariable Long id){
        serviceService.deleteService(id);
        return ResponseEntity.noContent().build();
    }


}
