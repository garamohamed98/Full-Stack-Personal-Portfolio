package com.tnevents_pub.tn_events_pub.service.service;

import com.tnevents_pub.tn_events_pub.common.exception.ServiceNotFoundException;
import com.tnevents_pub.tn_events_pub.common.exception.ServicePackageNotFoundException;
import com.tnevents_pub.tn_events_pub.service.dto.request.ServicePackagePromotionRequest;
import com.tnevents_pub.tn_events_pub.service.dto.request.ServicePackageRequest;
import com.tnevents_pub.tn_events_pub.service.dto.request.ServicePackageUpdateRequest;
import com.tnevents_pub.tn_events_pub.service.dto.response.ServicePackageResponse;
import com.tnevents_pub.tn_events_pub.service.entity.Service;
import com.tnevents_pub.tn_events_pub.service.entity.ServicePackage;
import com.tnevents_pub.tn_events_pub.service.mapper.request.ServicePackageRequestMapper;
import com.tnevents_pub.tn_events_pub.service.mapper.response.ServicePackageResponseMapper;
import com.tnevents_pub.tn_events_pub.service.repository.ServicePackageRepository;
import com.tnevents_pub.tn_events_pub.service.repository.ServiceRepository;
import lombok.RequiredArgsConstructor;

import java.util.List;

@org.springframework.stereotype.Service
@RequiredArgsConstructor
public class ServicePackageService {
    private final ServicePackageRepository servicePackageRepository;
    private final ServicePackageRequestMapper servicePackageRequestMapper;
    private final ServicePackageResponseMapper servicePackageResponseMapper;
    private final ServiceRepository serviceRepository;

    private ServicePackage fetchServicePackageById(Long servicePackageId){
        return servicePackageRepository.finServicePackageById(servicePackageId)
                .orElseThrow(()->new ServicePackageNotFoundException("Service package not found"));
    }

    public ServicePackageResponse addServicePackage(Long id, ServicePackageRequest servicePackageRequest) {
        ServicePackage servicePackageToSave = servicePackageRequestMapper.toServicePackage(servicePackageRequest);


        Service serviceToChange = serviceRepository.findServiceById(id).orElseThrow(()->new ServiceNotFoundException("Service not found"));
        servicePackageToSave.setService(serviceToChange);
        ServicePackage savedServicePackage = servicePackageRepository.save(servicePackageToSave);

        serviceToChange.getServicePackages().add(savedServicePackage);

        return  servicePackageResponseMapper.toServicePackageResponse(savedServicePackage);
    }

    public ServicePackageResponse updateServicePackage(Long servicePackageId, ServicePackageUpdateRequest servicePackageUpdateRequest) {
        ServicePackage servicePackageToUpdate = fetchServicePackageById(servicePackageId);
        if(servicePackageUpdateRequest.title() != null){
            servicePackageToUpdate.setTitle(servicePackageUpdateRequest.title());
        }
        if(servicePackageUpdateRequest.description() != null){
            servicePackageToUpdate.setDescription(servicePackageUpdateRequest.description());
        }
        if(servicePackageUpdateRequest.price() != null){
            servicePackageToUpdate.setPrice(servicePackageUpdateRequest.price());
        }
        ServicePackage updatedServicePackage = servicePackageRepository.save(servicePackageToUpdate);
        return servicePackageResponseMapper.toServicePackageResponse(updatedServicePackage);
    }

    public void deleteServicePackage(Long servicePackageId) {
        ServicePackage servicePackageToDelete = fetchServicePackageById(servicePackageId);
        servicePackageRepository.delete(servicePackageToDelete);
    }

    public ServicePackageResponse getServicePackage(Long servicePackageId) {
        ServicePackage servicePackage = fetchServicePackageById(servicePackageId);
        return servicePackageResponseMapper.toServicePackageResponse(servicePackage);
    }

    public ServicePackageResponse updateServicePackagePromotion(Long servicePackageId,ServicePackagePromotionRequest servicePackagePromotionRequest){
        ServicePackage servicePackageToUpdate = fetchServicePackageById(servicePackageId);
        if(servicePackagePromotionRequest.inPromotion() != null){
            servicePackageToUpdate.setInPromotion(servicePackagePromotionRequest.inPromotion());
        }
        if(servicePackagePromotionRequest.promotionPrice() != null){
            servicePackageToUpdate.setPromotionPrice(servicePackagePromotionRequest.promotionPrice());
        }

        ServicePackage updatedServicePackage = servicePackageRepository.save(servicePackageToUpdate);

        return servicePackageResponseMapper.toServicePackageResponse(updatedServicePackage);
    }

    public List<ServicePackage> getServicePackageList(List<Long> servicePackageIdList){
        List<ServicePackage> servicePackages = servicePackageIdList.stream().map(
                this::fetchServicePackageById
        ).toList();
        return servicePackages;
    }

}
