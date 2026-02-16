package com.tnevents_pub.tn_events_pub.notification.events;

import com.tnevents_pub.tn_events_pub.service_order.entity.ServiceOrder;
import lombok.Getter;
import lombok.Setter;
import lombok.ToString;
import org.springframework.context.ApplicationEvent;
@Getter
@Setter
@ToString
public class ServiceOrderCreatedEvent extends ApplicationEvent {
    private ServiceOrder serviceOrder;
    public ServiceOrderCreatedEvent(Object source, ServiceOrder serviceOrder) {
        super(source);
        this.serviceOrder = serviceOrder;
    }
}
