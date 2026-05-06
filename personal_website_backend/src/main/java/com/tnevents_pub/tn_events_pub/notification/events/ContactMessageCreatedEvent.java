package com.tnevents_pub.tn_events_pub.notification.events;

import com.tnevents_pub.tn_events_pub.contact_message.entity.ContactMessage;
import lombok.Getter;
import lombok.Setter;
import lombok.ToString;
import org.springframework.context.ApplicationEvent;

@Getter
@Setter
@ToString
public class ContactMessageCreatedEvent extends ApplicationEvent {
    private ContactMessage contactMessage;

    public ContactMessageCreatedEvent(Object source, ContactMessage contactMessage) {
        super(source);
        this.contactMessage = contactMessage;
    }

}
