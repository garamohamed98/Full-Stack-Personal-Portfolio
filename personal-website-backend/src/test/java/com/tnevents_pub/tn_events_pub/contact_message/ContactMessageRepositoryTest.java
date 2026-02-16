package com.tnevents_pub.tn_events_pub.contact_message;

import com.tnevents_pub.tn_events_pub.AbstractIntegrationTest;
import com.tnevents_pub.tn_events_pub.contact_message.entity.ContactMessage;
import jakarta.transaction.Transactional;
import org.assertj.core.api.Assertions;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;

import java.util.List;

@Transactional
public class ContactMessageRepositoryTest extends AbstractIntegrationTest {

    @Autowired
    private ContactMessageRepository contactMessageRepository;

    @Test
    public void selectAllContactMessage_shouldReturnContactMessagesList_whenContactMessagesExists(){
        //Arrange
        ContactMessage contactMessage1 = ContactMessage.builder()
                .firstName("example1")
                .lastName("example1")
                .phoneNumber("+00000000000")
                .message("message1")
                .email("example1@example.com")
                .build();

        ContactMessage contactMessage2 = ContactMessage.builder()
                .firstName("example2")
                .lastName("example2")
                .phoneNumber("+00000000000")
                .message("message2")
                .email("example1@example.com")
                .build();


        contactMessageRepository.save(contactMessage1);
        contactMessageRepository.save(contactMessage2);

        //Act
        List<ContactMessage> result = contactMessageRepository.selectAllContactMessage();

        //Assert
        Assertions.assertThat(result)
                .isNotNull()
                .hasSize(2)
                .containsExactlyInAnyOrderElementsOf(List.of(contactMessage1,contactMessage2));
    }
}
