package com.tnevents_pub.tn_events_pub.notification;

import com.tnevents_pub.tn_events_pub.notification.dto.EmailCredentials;
import com.tnevents_pub.tn_events_pub.notification.service.EmailConfigService;
import lombok.Getter;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.JavaMailSenderImpl;
import org.springframework.stereotype.Component;

import java.util.Properties;

@Component
@Getter
public class DynamicMailSender {

    private JavaMailSender javaMailSender;
    private final EmailConfigService emailConfigService;
    private String currentUsername;
    private final String host;
    private final int port;
    private final boolean auth;
    private final boolean starttls;


    public DynamicMailSender(
            @Value("${spring.mail.host}")
            String host,
            @Value("${spring.mail.port}")
            int port,
            @Value("${spring.mail.properties.mail.smtp.auth}")
            boolean auth,
            @Value("${spring.mail.properties.mail.smtp.starttls.enable}")
            boolean starttls,
            EmailConfigService emailConfigService
    ){
        this.emailConfigService = emailConfigService;
        this.host = host;
        this.port = port;
        this.auth = auth;
        this.starttls = starttls;
        refreshMailSender();
    }

    public void refreshMailSender(){
        this.javaMailSender = createMailSender();
    }

    private JavaMailSender createMailSender(){
        EmailCredentials emailCredentials = emailConfigService.getEmailCredentials();
        this.currentUsername = emailCredentials.username();

        JavaMailSenderImpl mailSender = new JavaMailSenderImpl();
        mailSender.setHost(host);
        mailSender.setPort(port);


        mailSender.setUsername(emailCredentials.username());
        mailSender.setPassword(emailCredentials.password());

        Properties props = mailSender.getJavaMailProperties();
        props.put("mail.transport.protocol", "smtp");
        props.put("mail.smtp.auth", String.valueOf(auth));
        props.put("mail.smtp.starttls.enable", String.valueOf(starttls));
        props.put("mail.debug", "true");


        return mailSender;
    }


}
