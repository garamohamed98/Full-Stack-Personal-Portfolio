package com.tnevents_pub.tn_events_pub.notification.publishers;

import com.tnevents_pub.tn_events_pub.notification.events.EmailConfigChangedEvent;
import lombok.RequiredArgsConstructor;
import org.springframework.context.ApplicationEventPublisher;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class EmailConfigChangedEventPublisher {
    private final ApplicationEventPublisher applicationEventPublisher;

    public void publishEmailConfigChangedEvent(){
        applicationEventPublisher.publishEvent(new EmailConfigChangedEvent());
    }
}
