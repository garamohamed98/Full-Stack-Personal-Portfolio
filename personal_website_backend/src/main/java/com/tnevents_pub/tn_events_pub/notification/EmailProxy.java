package com.tnevents_pub.tn_events_pub.notification;

import com.tnevents_pub.tn_events_pub.common.exception.EmailSendFailException;
import lombok.RequiredArgsConstructor;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.mail.MailException;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.retry.annotation.Backoff;
import org.springframework.retry.annotation.Recover;
import org.springframework.retry.annotation.Retryable;
import org.springframework.stereotype.Component;



@Component
@RequiredArgsConstructor
public class EmailProxy {

    private static final Logger logger = LoggerFactory.getLogger(EmailProxy.class);

    private final DynamicMailSender dynamicMailSender;


    @Retryable(
            retryFor = {EmailSendFailException.class},
            maxAttempts = 5,
            backoff = @Backoff(delay = 2000)
    )
    public void sendEmail(String subject, String body, String to){
        try {
            JavaMailSender mailSender = dynamicMailSender.getJavaMailSender();
            String senderMail = dynamicMailSender.getCurrentUsername();

            SimpleMailMessage message = new SimpleMailMessage();
            message.setFrom(senderMail);
            message.setTo(to);
            message.setSubject(subject);
            message.setText(body);

            mailSender.send(message);

            logger.info("Email notification sent successfully to : {}", to);
        }catch (MailException e){
            logger.error("Failed to send email to : {}", to, e);
            throw new EmailSendFailException("Failed to send email notification");
        }
    }

    @Recover
    public void recover(EmailSendFailException e, String to, String subject, String body){
        logger.error("Email send"+to+ "fails after 5 attempts ");
    }


}
