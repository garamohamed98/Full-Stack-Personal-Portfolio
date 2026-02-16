package com.tnevents_pub.tn_events_pub.service_order.mapper;

import com.tnevents_pub.tn_events_pub.service_order.dto.response.ServiceOrderResponse;
import com.tnevents_pub.tn_events_pub.service_order.dto.response.ServiceOrderSummaryResponse;
import com.tnevents_pub.tn_events_pub.service_order.entity.ServiceOrder;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

import java.util.List;

@Mapper(componentModel = "spring")
public interface ServiceOrderResponseMapper {

    ServiceOrderResponse toServiceOrderResponse(ServiceOrder serviceOrder);

    List<ServiceOrderSummaryResponse> toSummaryList(List<ServiceOrder> serviceOrderList);
}
