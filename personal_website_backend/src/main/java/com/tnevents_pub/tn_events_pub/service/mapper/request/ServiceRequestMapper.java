package com.tnevents_pub.tn_events_pub.service.mapper.request;

import com.tnevents_pub.tn_events_pub.service.dto.request.ServiceRequest;
import com.tnevents_pub.tn_events_pub.service.entity.Service;
import org.mapstruct.Mapper;

@Mapper(componentModel = "spring")
public interface ServiceRequestMapper {
    Service toService(ServiceRequest serviceRequest);
}
