package com.tnevents_pub.tn_events_pub.service_order;

import com.tnevents_pub.tn_events_pub.common.exception.ServiceOrderNotFoundException;
import com.tnevents_pub.tn_events_pub.notification.publishers.AdminNotificationEventPublisher;
import com.tnevents_pub.tn_events_pub.service.entity.ServicePackage;
import com.tnevents_pub.tn_events_pub.service.service.ServicePackageService;
import com.tnevents_pub.tn_events_pub.service_order.dto.request.ServiceOrderRequest;
import com.tnevents_pub.tn_events_pub.service_order.dto.response.ServiceOrderResponse;
import com.tnevents_pub.tn_events_pub.service_order.dto.response.ServiceOrderSummaryResponse;
import com.tnevents_pub.tn_events_pub.service_order.entity.ServiceOrder;
import com.tnevents_pub.tn_events_pub.service_order.mapper.ServiceOrderRequestMapper;
import com.tnevents_pub.tn_events_pub.service_order.mapper.ServiceOrderResponseMapper;
import lombok.RequiredArgsConstructor;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
@RequiredArgsConstructor
public class ServiceOrderService {

    private final ServiceOrderRepository serviceOrderRepository;
    private final ServiceOrderRequestMapper serviceOrderRequestMapper;
    private final ServiceOrderResponseMapper serviceOrderResponseMapper;
    private final AdminNotificationEventPublisher adminNotificationEventPublisher;
    private final ServicePackageService servicePackageService;
    private static final Logger logger = LoggerFactory.getLogger(ServiceOrderService.class);


    public ServiceOrderResponse createServiceOrder(ServiceOrderRequest serviceOrderRequest){
        try{
            ServiceOrder serviceOrderToSave = serviceOrderRequestMapper.toServiceOrder(serviceOrderRequest);

            if(serviceOrderRequest.servicePackages() != null && !serviceOrderRequest.servicePackages().isEmpty()){
                List<ServicePackage> servicePackageListToSave = servicePackageService.getServicePackageList(serviceOrderRequest.servicePackages());
                serviceOrderToSave.setServicePackages(servicePackageListToSave);
            }

            ServiceOrder savedServiceOrder = serviceOrderRepository.save(serviceOrderToSave);
            adminNotificationEventPublisher.publishServiceOrderCreated(savedServiceOrder);
            return serviceOrderResponseMapper.toServiceOrderResponse(savedServiceOrder);
        }catch (RuntimeException e){
            logger.error("service request failed", e);
            throw new ResponseStatusException(HttpStatus.INTERNAL_SERVER_ERROR, "service request failed");
        }catch (Exception e){
            logger.error("Unknown error occurred", e);
            throw new ResponseStatusException(HttpStatus.INTERNAL_SERVER_ERROR, "Unknown error occurred");
        }

    }

    public List<ServiceOrderSummaryResponse> getAllServiceOrdersSummaries(){
        List<ServiceOrder> serviceOrderList = serviceOrderRepository.selectAllSummaries();


        return serviceOrderResponseMapper.toSummaryList(serviceOrderList);
    }

    private ServiceOrder fetchServiceOrderById(Long id){
        return serviceOrderRepository.findById(id).orElseThrow(() -> new ServiceOrderNotFoundException("Service order not found"));
    }

    public ServiceOrderResponse getServiceOrderById(Long id){
        ServiceOrder serviceOrder = fetchServiceOrderById(id);
        return serviceOrderResponseMapper.toServiceOrderResponse(serviceOrder);
    }

    public void markAsRead(Long id){
        ServiceOrder serviceOrder = fetchServiceOrderById(id);
        serviceOrder.setRead(true);
        serviceOrderRepository.save(serviceOrder);
    }

    public void markAsUnread(Long id){
        ServiceOrder serviceOrder = fetchServiceOrderById(id);
        serviceOrder.setRead(false);
        serviceOrderRepository.save(serviceOrder);
    }

}
