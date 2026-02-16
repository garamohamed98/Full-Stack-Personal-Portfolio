package com.tnevents_pub.tn_events_pub.notification.handlers;

import com.tnevents_pub.tn_events_pub.contact_message.entity.ContactMessage;
import com.tnevents_pub.tn_events_pub.notification.events.ContactMessageCreatedEvent;
import com.tnevents_pub.tn_events_pub.notification.events.ServiceOrderCreatedEvent;
import com.tnevents_pub.tn_events_pub.notification.service.EmailService;
import com.tnevents_pub.tn_events_pub.service_order.entity.ServiceOrder;
import lombok.RequiredArgsConstructor;
import org.springframework.context.event.EventListener;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Component;



@Component
@RequiredArgsConstructor
public class AdminNotificationEventListener {

    private final EmailService emailService;

    @EventListener
    @Async
    public void handleServiceOrderCreatedEvent(ServiceOrderCreatedEvent serviceOrderCreatedEvent){
        ServiceOrder serviceOrder = serviceOrderCreatedEvent.getServiceOrder();
        emailService.sendToAdmins(serviceOrder);
    }

    @EventListener
    @Async
    public void handleContactMessageCreatedEvent(ContactMessageCreatedEvent contactMessageCreatedEvent){
        ContactMessage contactMessage = contactMessageCreatedEvent.getContactMessage();
        emailService.sendToAdmins(contactMessage);
    }
}
