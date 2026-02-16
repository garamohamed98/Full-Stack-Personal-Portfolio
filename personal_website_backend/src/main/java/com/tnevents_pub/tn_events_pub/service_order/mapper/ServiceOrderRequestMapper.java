package com.tnevents_pub.tn_events_pub.service_order.mapper;

import com.tnevents_pub.tn_events_pub.service.entity.ServicePackage;
import com.tnevents_pub.tn_events_pub.service.service.ServicePackageService;
import com.tnevents_pub.tn_events_pub.service_order.dto.request.ServiceOrderRequest;
import com.tnevents_pub.tn_events_pub.service_order.entity.ServiceOrder;
import lombok.RequiredArgsConstructor;
import org.mapstruct.AfterMapping;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.MappingTarget;

import java.util.List;

@Mapper(componentModel = "spring")
public interface ServiceOrderRequestMapper {

    @Mapping(target = "servicePackages", ignore = true)
    @Mapping(target = "id", ignore = true)
    @Mapping(target = "read", ignore = true)
    @Mapping(target = "createdAt", ignore = true)
    public ServiceOrder toServiceOrder(ServiceOrderRequest serviceOrderRequest);
}
