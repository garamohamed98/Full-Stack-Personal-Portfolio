package com.tnevents_pub.tn_events_pub.service.mapper.response;

import com.tnevents_pub.tn_events_pub.service.dto.response.ServiceResponse;
import com.tnevents_pub.tn_events_pub.service.dto.response.ServiceSummaryResponse;
import com.tnevents_pub.tn_events_pub.service.entity.Service;
import org.mapstruct.Mapper;

import java.util.List;

@Mapper(componentModel = "spring")
public interface ServiceResponseMapper {

    ServiceSummaryResponse toServiceSummaryResponse(Service service);
    ServiceResponse toServiceResponse(Service service);

    List<ServiceSummaryResponse> toServiceSummaryListResponse(List<Service> services);
}
