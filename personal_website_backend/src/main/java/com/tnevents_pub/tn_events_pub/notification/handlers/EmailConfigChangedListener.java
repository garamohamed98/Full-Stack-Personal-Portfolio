package com.tnevents_pub.tn_events_pub.notification.handlers;

import com.tnevents_pub.tn_events_pub.notification.DynamicMailSender;
import com.tnevents_pub.tn_events_pub.notification.events.EmailConfigChangedEvent;
import lombok.RequiredArgsConstructor;
import org.springframework.context.event.EventListener;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class EmailConfigChangedListener {

    private final DynamicMailSender dynamicMailSender;
    @EventListener
    public void handleEmailConfigChangedEvent(EmailConfigChangedEvent emailConfigChangedEvent){
        dynamicMailSender.refreshMailSender();
    }
}
