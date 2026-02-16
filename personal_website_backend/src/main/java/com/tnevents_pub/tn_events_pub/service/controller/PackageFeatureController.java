package com.tnevents_pub.tn_events_pub.service.controller;

import com.tnevents_pub.tn_events_pub.service.dto.request.PackageFeatureRequest;
import com.tnevents_pub.tn_events_pub.service.dto.request.PackageFeatureUpdateRequest;
import com.tnevents_pub.tn_events_pub.service.dto.response.PackageFeatureResponse;
import com.tnevents_pub.tn_events_pub.service.service.PackageFeatureService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequiredArgsConstructor
@RequestMapping("api/package_feature")
public class PackageFeatureController {
    private final PackageFeatureService packageFeatureService;
    @PostMapping("/service_package/{servicePackageId}")
    @PreAuthorize("hasAuthority('ROLE_ADMIN')")
    public ResponseEntity<PackageFeatureResponse> addPackageFeature(
            @PathVariable Long servicePackageId,
            @Valid @RequestBody PackageFeatureRequest packageFeatureRequest){
        PackageFeatureResponse response = packageFeatureService.addPackageFeature(servicePackageId,packageFeatureRequest);
        return ResponseEntity.ok(response);
    }

    @PatchMapping("/{id}")
    @PreAuthorize("hasAuthority('ROLE_ADMIN')")
    public ResponseEntity<PackageFeatureResponse> updatePackageFeature(
            @PathVariable Long id,
            @Valid @RequestBody PackageFeatureUpdateRequest packageFeatureUpdateRequest
    ){
        PackageFeatureResponse response = packageFeatureService.updatePackageFeature(id,packageFeatureUpdateRequest);
        return ResponseEntity.ok(response);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasAuthority('ROLE_ADMIN')")
    public ResponseEntity<Void> deletePackageFeature(
            @PathVariable Long id
    ){
        packageFeatureService.deletePackageFeature(id);
        return ResponseEntity.noContent().build();
    }
}
