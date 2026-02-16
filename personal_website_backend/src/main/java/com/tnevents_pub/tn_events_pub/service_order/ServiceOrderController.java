package com.tnevents_pub.tn_events_pub.service_order;

import com.tnevents_pub.tn_events_pub.service_order.dto.request.ServiceOrderRequest;
import com.tnevents_pub.tn_events_pub.service_order.dto.response.ServiceOrderResponse;
import com.tnevents_pub.tn_events_pub.service_order.dto.response.ServiceOrderSummaryResponse;
import com.tnevents_pub.tn_events_pub.service_order.entity.ServiceOrder;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/service_order")
public class ServiceOrderController {

    private final ServiceOrderService serviceOrderService;

    @PostMapping
    public ServiceOrderResponse createServiceOrder(@Valid @RequestBody ServiceOrderRequest serviceOrderRequest){
        return serviceOrderService.createServiceOrder(serviceOrderRequest);
    }

    @GetMapping
    @PreAuthorize("hasAuthority('ROLE_ADMIN')")
    public List<ServiceOrderSummaryResponse> getAllServiceRequests(){
        return serviceOrderService.getAllServiceOrdersSummaries();
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasAuthority('ROLE_ADMIN')")
    public ServiceOrderResponse getServiceOrderById(@PathVariable Long id){
        return serviceOrderService.getServiceOrderById(id);
    }

    @PatchMapping("/{id}/read")
    @PreAuthorize("hasAuthority('ROLE_ADMIN')")
    public ResponseEntity<Void> markAsRead(@PathVariable Long id){
        serviceOrderService.markAsRead(id);
        return ResponseEntity.noContent().build();
    }

    @PatchMapping("/{id}/unread")
    @PreAuthorize("hasAuthority('ROLE_ADMIN')")
    public ResponseEntity<Void> markAsUnread(@PathVariable Long id){
        serviceOrderService.markAsUnread(id);
        return ResponseEntity.noContent().build();
    }

}
