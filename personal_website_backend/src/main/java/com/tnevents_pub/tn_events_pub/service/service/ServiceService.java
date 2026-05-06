package com.tnevents_pub.tn_events_pub.service.service;


import com.tnevents_pub.tn_events_pub.common.exception.ServiceNotFoundException;
import com.tnevents_pub.tn_events_pub.service.dto.request.*;
import com.tnevents_pub.tn_events_pub.service.dto.response.ServiceResponse;
import com.tnevents_pub.tn_events_pub.service.dto.response.ServiceSummaryResponse;
import com.tnevents_pub.tn_events_pub.service.entity.Service;
import com.tnevents_pub.tn_events_pub.service.mapper.request.ServiceRequestMapper;
import com.tnevents_pub.tn_events_pub.service.mapper.response.ServiceResponseMapper;
import com.tnevents_pub.tn_events_pub.service.repository.ServiceRepository;
import lombok.RequiredArgsConstructor;
import java.util.List;

@org.springframework.stereotype.Service
@RequiredArgsConstructor
public class ServiceService {
    private final ServiceRepository serviceRepository;
    private final ServiceRequestMapper serviceRequestMapper;
    private final ServiceResponseMapper serviceResponseMapper;
    public ServiceSummaryResponse createService(ServiceRequest serviceRequest){
        Service serviceToSave = serviceRequestMapper.toService(serviceRequest);
        Service savedService = serviceRepository.save(serviceToSave);
        return serviceResponseMapper.toServiceSummaryResponse(savedService);
    }

    private Service fetchServiceById(Long id){
        return serviceRepository.findServiceById(id).orElseThrow(()-> new ServiceNotFoundException("Service not found"));
    }


    public List<ServiceSummaryResponse> getServicesList() {
        List<Service> servicesList = serviceRepository.getServicesList();
        return serviceResponseMapper.toServiceSummaryListResponse(servicesList);
    }


    public ServiceSummaryResponse updateService(Long id, ServiceUpdateRequest serviceUpdateRequest) {
        Service serviceToUpdate = fetchServiceById(id);
        if(serviceUpdateRequest.name() != null){
            serviceToUpdate.setName(serviceUpdateRequest.name());
        }
        if(serviceUpdateRequest.description() != null){
            serviceToUpdate.setDescription(serviceUpdateRequest.description());
        }
        Service updatedService = serviceRepository.save(serviceToUpdate);
        return serviceResponseMapper.toServiceSummaryResponse(updatedService);
    }

    public void deleteService(Long id) {
        Service serviceToDelete = fetchServiceById(id);
        serviceRepository.delete(serviceToDelete);
    }

    public ServiceResponse getService(Long id) {
        Service service = fetchServiceById(id);
        return serviceResponseMapper.toServiceResponse(service);
    }

}
