package com.tnevents_pub.tn_events_pub.service.mapper.request;

import com.tnevents_pub.tn_events_pub.service.dto.request.ServicePackageRequest;
import com.tnevents_pub.tn_events_pub.service.entity.ServicePackage;
import org.mapstruct.Mapper;

@Mapper(componentModel = "spring")
public interface ServicePackageRequestMapper {

    ServicePackage toServicePackage(ServicePackageRequest servicePackageRequest);
}
