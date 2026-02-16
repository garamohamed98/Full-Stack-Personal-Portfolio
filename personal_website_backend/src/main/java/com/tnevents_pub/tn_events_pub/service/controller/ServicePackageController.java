package com.tnevents_pub.tn_events_pub.service.controller;

import com.tnevents_pub.tn_events_pub.service.dto.request.ServicePackagePromotionRequest;
import com.tnevents_pub.tn_events_pub.service.dto.request.ServicePackageUpdateRequest;
import com.tnevents_pub.tn_events_pub.service.service.ServicePackageService;
import com.tnevents_pub.tn_events_pub.service.dto.request.ServicePackageRequest;
import com.tnevents_pub.tn_events_pub.service.dto.response.ServicePackageResponse;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequiredArgsConstructor
@RequestMapping("api/service_package")
public class ServicePackageController {

    private final ServicePackageService servicePackageService;
    @PostMapping("/service/{serviceId}")
    @PreAuthorize("hasAuthority('ROLE_ADMIN')")
    public ResponseEntity<ServicePackageResponse> addServicePackage(
            @PathVariable Long serviceId,
            @Valid @RequestBody ServicePackageRequest servicePackageRequest){
        ServicePackageResponse response = servicePackageService.addServicePackage(serviceId,servicePackageRequest);
        return ResponseEntity.ok(response);
    }
    @GetMapping("/{servicePackageId}")
    public ResponseEntity<ServicePackageResponse> getServicePackage(
            @PathVariable Long servicePackageId){
        ServicePackageResponse response = servicePackageService.getServicePackage(servicePackageId);
        return ResponseEntity.ok(response);
    }
    @PatchMapping("/{servicePackageId}")
    @PreAuthorize("hasAuthority('ROLE_ADMIN')")
    public ResponseEntity<ServicePackageResponse> updateServicePackage(
            @PathVariable Long servicePackageId,
            @Valid @RequestBody ServicePackageUpdateRequest servicePackageUpdateRequest){
        ServicePackageResponse response = servicePackageService.updateServicePackage(servicePackageId,servicePackageUpdateRequest);
        return ResponseEntity.ok(response);
    }
    @DeleteMapping("/{servicePackageId}")
    @PreAuthorize("hasAuthority('ROLE_ADMIN')")
    public ResponseEntity<Void> deleteServicePackage(@PathVariable Long servicePackageId){
        servicePackageService.deleteServicePackage(servicePackageId);
        return ResponseEntity.noContent().build();
    }
    @PatchMapping("/promotion/{servicePackageId}")
    @PreAuthorize("hasAuthority('ROLE_ADMIN')")
    public ResponseEntity<ServicePackageResponse> updateServicePackagePromotion(@PathVariable Long servicePackageId,
                                                                                @Valid @RequestBody ServicePackagePromotionRequest servicePackagePromotionRequest){
        ServicePackageResponse response = servicePackageService.updateServicePackagePromotion(servicePackageId,servicePackagePromotionRequest);
        return ResponseEntity.ok(response);
    }
}
