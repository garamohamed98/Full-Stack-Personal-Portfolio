package com.tnevents_pub.tn_events_pub.service.service;

import com.tnevents_pub.tn_events_pub.common.exception.PackageFeatureNotFoundException;
import com.tnevents_pub.tn_events_pub.common.exception.ServicePackageNotFoundException;
import com.tnevents_pub.tn_events_pub.service.dto.request.PackageFeatureRequest;
import com.tnevents_pub.tn_events_pub.service.dto.request.PackageFeatureUpdateRequest;
import com.tnevents_pub.tn_events_pub.service.dto.response.PackageFeatureResponse;
import com.tnevents_pub.tn_events_pub.service.entity.PackageFeature;
import com.tnevents_pub.tn_events_pub.service.entity.ServicePackage;
import com.tnevents_pub.tn_events_pub.service.mapper.request.PackageFeatureRequestMapper;
import com.tnevents_pub.tn_events_pub.service.mapper.response.PackageFeatureResponseMapper;
import com.tnevents_pub.tn_events_pub.service.repository.PackageFeatureRepository;
import com.tnevents_pub.tn_events_pub.service.repository.ServicePackageRepository;
import lombok.RequiredArgsConstructor;

@org.springframework.stereotype.Service
@RequiredArgsConstructor
public class PackageFeatureService {
    private final PackageFeatureRequestMapper packageFeatureRequestMapper;
    private final PackageFeatureRepository packageFeatureRepository;
    private final PackageFeatureResponseMapper packageFeatureResponseMapper;
    private final ServicePackageRepository servicePackageRepository;

    private PackageFeature fetchPackageFeatureById(Long packageFeatureId){
        return packageFeatureRepository.findPackageFeatureById(packageFeatureId).orElseThrow(()-> new PackageFeatureNotFoundException("package feature not found"));
    }

    public PackageFeatureResponse addPackageFeature(Long id, PackageFeatureRequest packageFeatureRequest) {
        PackageFeature packageFeatureToSave = packageFeatureRequestMapper.toPackageFeature(packageFeatureRequest);
        ServicePackage servicePackageToChange = servicePackageRepository.finServicePackageById(id)
                .orElseThrow(()->new ServicePackageNotFoundException("Service package not found"));
        packageFeatureToSave.setServicePackage(servicePackageToChange);
        PackageFeature savedPackageFeature = packageFeatureRepository.save(packageFeatureToSave);

        servicePackageToChange.getPackageFeatures().add(savedPackageFeature);

        return packageFeatureResponseMapper.toPackageFeatureResponse(savedPackageFeature);
    }

    public PackageFeatureResponse updatePackageFeature(Long servicePackageId, PackageFeatureUpdateRequest packageFeatureUpdateRequest) {
        PackageFeature packageFeatureToUpdate = fetchPackageFeatureById(servicePackageId);
        if(packageFeatureUpdateRequest.feature() != null){
            packageFeatureToUpdate.setFeature(packageFeatureUpdateRequest.feature());
        }
        PackageFeature updatedPackageFeature = packageFeatureRepository.save(packageFeatureToUpdate);
        return packageFeatureResponseMapper.toPackageFeatureResponse(updatedPackageFeature);
    }

    public void deletePackageFeature(Long packageFeatureId) {
        PackageFeature packageFeature = fetchPackageFeatureById(packageFeatureId);
        packageFeatureRepository.delete(packageFeature);
    }
}
