package com.tnevents_pub.tn_events_pub.notification.service;

import com.tnevents_pub.tn_events_pub.common.exception.DatabaseOperationException;
import com.tnevents_pub.tn_events_pub.common.exception.EmailConfigNotFoundException;
import com.tnevents_pub.tn_events_pub.common.exception.EncryptionFailedException;
import com.tnevents_pub.tn_events_pub.notification.EmailConfigRepository;
import com.tnevents_pub.tn_events_pub.notification.EmailProperties;
import com.tnevents_pub.tn_events_pub.notification.dto.EmailCredentials;
import com.tnevents_pub.tn_events_pub.notification.dto.request.ChangeAppPasswordRequest;
import com.tnevents_pub.tn_events_pub.notification.dto.request.ChangeEmailRequest;
import com.tnevents_pub.tn_events_pub.notification.dto.response.AppPasswordResponse;
import com.tnevents_pub.tn_events_pub.notification.dto.response.EmailResponse;
import com.tnevents_pub.tn_events_pub.notification.entity.EmailConfig;
import com.tnevents_pub.tn_events_pub.notification.publishers.EmailConfigChangedEventPublisher;
import lombok.RequiredArgsConstructor;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.dao.DataAccessException;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.encrypt.TextEncryptor;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.Optional;

@Service
@RequiredArgsConstructor
public class EmailConfigService {
    private final EmailConfigRepository emailConfigRepository;
    private final EmailConfigChangedEventPublisher emailConfigChangedEventPublisher;
    private final EmailProperties emailProperties;
    private final TextEncryptor textEncryptor;
    private static final Logger logger = LoggerFactory.getLogger(EmailConfig.class);

    public EmailConfig findEmail(){
        return emailConfigRepository.findEmailConfig().orElseThrow(()-> new EmailConfigNotFoundException("Email not found"));
    }

    public EmailResponse changeEmail(ChangeEmailRequest changeEmailRequest){
        EmailConfig emailConfigToChange = findEmail();
        emailConfigToChange.setEmail(changeEmailRequest.email());
        EmailConfig emailConfigChanged = emailConfigRepository.save(emailConfigToChange);
        emailConfigChangedEventPublisher.publishEmailConfigChangedEvent();
        return new EmailResponse(emailConfigChanged.getEmail());
    }

    public EmailResponse getEmail(){
        EmailConfig emailConfig = findEmail();
        return new EmailResponse(emailConfig.getEmail());
    }

    public AppPasswordResponse changeAppPassword(ChangeAppPasswordRequest changeAppPasswordRequest){
        EmailConfig emailConfig = findEmail();
        try {
            String encryptedPassword = textEncryptor.encrypt(changeAppPasswordRequest.appPassword());
            emailConfig.setAppPassword(encryptedPassword);
            EmailConfig changedEmailConfig = emailConfigRepository.save(emailConfig);
            String decryptedPassword = textEncryptor.decrypt(changedEmailConfig.getAppPassword());
            emailConfigChangedEventPublisher.publishEmailConfigChangedEvent();
            return new AppPasswordResponse(decryptedPassword);
        }catch (DataAccessException e){
            logger.error("Change App password failed due to data base error", e);
            throw new DatabaseOperationException("Change password failed");
        }catch (RuntimeException e){
            logger.error("Change App password failed due to encryption error", e);
            throw new EncryptionFailedException("Change password failed");
        }
    }

    public AppPasswordResponse getAppPassword(){
        EmailConfig emailConfig = findEmail();
        try{
            String decryptedPassword = textEncryptor.decrypt(emailConfig.getAppPassword());
            return new AppPasswordResponse(decryptedPassword);
        }catch (RuntimeException e){
            logger.error("get App password failed due to encryption error", e);
            throw new EncryptionFailedException("Get App password failed");
        }
    }

    public EmailCredentials getEmailCredentials(){

        Optional<EmailConfig> emailConfig = emailConfigRepository.findEmailConfig();
        try {
            if(emailConfig.isPresent()){
                String decryptedPassword = textEncryptor.decrypt(emailConfig.get().getAppPassword());
                return new EmailCredentials(emailConfig.get().getEmail(),decryptedPassword);
            }
                String encryptedPassword = textEncryptor.encrypt(emailProperties.getPassword());
                EmailConfig savedEmailConfig = emailConfigRepository.save(EmailConfig.builder()
                        .email(emailProperties.getUsername())
                        .appPassword(encryptedPassword)
                        .build());
                String decryptedPassword = textEncryptor.decrypt(savedEmailConfig.getAppPassword());
                return new EmailCredentials(savedEmailConfig.getEmail(),decryptedPassword);

        }catch (DataAccessException e){
            logger.error("get emailCredentials failed duo to database failing", e);
            throw new IllegalStateException("get emailCredentials failed");
        }catch (RuntimeException e){
            logger.error("get emailCredentials failed duo to encryption failing", e);
            throw new RuntimeException("get emailCredentials failed");
        }
    }
}
