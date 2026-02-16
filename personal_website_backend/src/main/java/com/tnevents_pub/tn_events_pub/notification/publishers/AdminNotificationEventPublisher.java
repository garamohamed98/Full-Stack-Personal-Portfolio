package com.tnevents_pub.tn_events_pub.notification.publishers;

import com.tnevents_pub.tn_events_pub.contact_message.entity.ContactMessage;
import com.tnevents_pub.tn_events_pub.notification.events.ContactMessageCreatedEvent;
import com.tnevents_pub.tn_events_pub.notification.events.ServiceOrderCreatedEvent;
import com.tnevents_pub.tn_events_pub.service_order.entity.ServiceOrder;
import lombok.RequiredArgsConstructor;
import org.springframework.context.ApplicationEventPublisher;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class AdminNotificationEventPublisher {
    private final ApplicationEventPublisher applicationEventPublisher;

    public void publishServiceOrderCreated(ServiceOrder  serviceOrder){
        applicationEventPublisher.publishEvent(new ServiceOrderCreatedEvent(this,serviceOrder));
    }

    public void publishContactMessageCreated(ContactMessage contactMessage){
        applicationEventPublisher.publishEvent(new ContactMessageCreatedEvent(this, contactMessage));
    }
}
