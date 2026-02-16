package com.tnevents_pub.tn_events_pub.notification;


import com.tnevents_pub.tn_events_pub.AbstractIntegrationTest;
import com.tnevents_pub.tn_events_pub.notification.entity.EmailConfig;
import jakarta.transaction.Transactional;
import org.assertj.core.api.Assertions;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;

import java.time.Instant;
import java.util.Optional;

@Transactional
public class EmailConfigRepositoryTest extends AbstractIntegrationTest {

    @Autowired
    private EmailConfigRepository emailConfigRepository;

    @Test
    public void findEmailConfig_shouldReturnEmailConfig_whenEmailConfigExists(){

        emailConfigRepository.deleteAll();

        EmailConfig emailConfig = EmailConfig.builder()
                .email("example@example.com")
                .appPassword("password")
                .updatedAt(Instant.now())
                .build();

        emailConfigRepository.save(emailConfig);

        Optional<EmailConfig> result = emailConfigRepository.findEmailConfig();

        Assertions.assertThat(result)
                .isPresent()
                .contains(emailConfig);

    }

    @Test
    public void findEmailConfig_shouldReturnEmpty_whenNoEmailConfigExists(){
        //Arrange
        emailConfigRepository.deleteAll();

        //Act
       Optional<EmailConfig> result =  emailConfigRepository.findEmailConfig();

       //Assert
        Assertions.assertThat(result)
                .isNotPresent();

    }

}
