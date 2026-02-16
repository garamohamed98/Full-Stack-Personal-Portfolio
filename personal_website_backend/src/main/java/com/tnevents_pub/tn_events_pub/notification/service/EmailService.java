package com.tnevents_pub.tn_events_pub.notification.service;

import com.tnevents_pub.tn_events_pub.app_user.AppUserService;
import com.tnevents_pub.tn_events_pub.contact_message.entity.ContactMessage;
import com.tnevents_pub.tn_events_pub.notification.EmailProxy;
import com.tnevents_pub.tn_events_pub.notification.formatter.EmailFormatter;
import com.tnevents_pub.tn_events_pub.service_order.entity.ServiceOrder;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class EmailService {
    private final AppUserService appUserService;
    private final EmailProxy emailProxy;

    private void sendToAdmins(String subject, String body){
        List<String> emailsToNotify = appUserService.getAllUserEmails();
        for (String email : emailsToNotify) {
            emailProxy.sendEmail(subject, body, email);
        }
    }

    public void sendToAdmins(ServiceOrder serviceOrder){
        String subject = "📩 New client request a service in tn events & pub website";
        String body = EmailFormatter.formatBody(serviceOrder);
        sendToAdmins(subject,body);
    }

    public void sendToAdmins(ContactMessage contactMessage){
        String subject = "📩 New client contact message in tn events & pub website";
        String body = EmailFormatter.formatBody(contactMessage);
        sendToAdmins(subject,body);
    }
}
