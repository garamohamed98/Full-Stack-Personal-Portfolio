package com.tnevents_pub.tn_events_pub.service.mapper.response;

import com.tnevents_pub.tn_events_pub.service.dto.response.ServicePackageResponse;
import com.tnevents_pub.tn_events_pub.service.entity.ServicePackage;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

import java.util.List;

@Mapper(componentModel = "spring")
public interface ServicePackageResponseMapper {
    ServicePackageResponse toServicePackageResponse(ServicePackage servicePackage);

    List<ServicePackageResponse> toServicePackagesListResponse(List<ServicePackage> servicePackages);
}
