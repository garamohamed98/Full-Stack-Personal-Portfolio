package com.tnevents_pub.tn_events_pub.contact_message;

import com.tnevents_pub.tn_events_pub.common.exception.ContactMessageCreationFailedException;
import com.tnevents_pub.tn_events_pub.common.exception.ContactMessageNotFoundException;
import com.tnevents_pub.tn_events_pub.contact_message.dto.request.ContactMessageRequest;
import com.tnevents_pub.tn_events_pub.contact_message.dto.response.ContactMessageResponse;
import com.tnevents_pub.tn_events_pub.contact_message.dto.response.ContactMessageSummaryResponse;
import com.tnevents_pub.tn_events_pub.contact_message.entity.ContactMessage;
import com.tnevents_pub.tn_events_pub.contact_message.mapper.ContactMessageRequestMapper;
import com.tnevents_pub.tn_events_pub.contact_message.mapper.ContactMessageRequestMapperImpl;
import com.tnevents_pub.tn_events_pub.contact_message.mapper.ContactMessageResponseMapper;
import com.tnevents_pub.tn_events_pub.contact_message.mapper.ContactMessageResponseMapperImpl;
import com.tnevents_pub.tn_events_pub.notification.publishers.AdminNotificationEventPublisher;
import org.assertj.core.api.Assertions;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.Mockito;
import org.mockito.Spy;
import org.mockito.junit.jupiter.MockitoExtension;

import java.time.Instant;
import java.util.List;
import java.util.Optional;

@ExtendWith(MockitoExtension.class)
public class ContactMessageServiceTest {

    @Mock
    private ContactMessageRepository contactMessageRepository;

    @Spy
    private final ContactMessageRequestMapper contactMessageRequestMapper = new ContactMessageRequestMapperImpl();
    @Spy
    private final ContactMessageResponseMapper contactMessageResponseMapper = new ContactMessageResponseMapperImpl();
    @Mock
    private AdminNotificationEventPublisher adminNotificationEventPublisher;
    @InjectMocks
    private ContactMessageService contactMessageService;

    @Test
    public void createContactMessage_shouldReturnContactMessageResponse_whenContactMessageRequestAllFieldExists(){
        //Arrange
        Long contactMessageId = 1L;
        Instant contactMessageCreatedAt = Instant.now();
        Mockito.when(contactMessageRepository.save(Mockito.any(ContactMessage.class)))
                .thenAnswer(invocationOnMock -> {
                   ContactMessage contactMessage =  invocationOnMock.getArgument(0);
                   contactMessage.setId(contactMessageId);
                   contactMessage.setCreatedAt(contactMessageCreatedAt);
                   return contactMessage;
                });

        ContactMessageRequest contactMessageRequest = new ContactMessageRequest(
                "example",
                "example",
                "example@example.com",
                "+21600000000",
                "example"
        );

        //Act
        ContactMessageResponse result = contactMessageService.createContactMessage(contactMessageRequest);

        //Assert
        Assertions.assertThat(result).isNotNull();
        Assertions.assertThat(result.id()).isEqualTo(contactMessageId);
        Assertions.assertThat(result.firstName()).isEqualTo(contactMessageRequest.firstName());
        Assertions.assertThat(result.lastName()).isEqualTo(contactMessageRequest.lastName());
        Assertions.assertThat(result.email()).isEqualTo(contactMessageRequest.email());
        Assertions.assertThat(result.phoneNumber()).isEqualTo(contactMessageRequest.phoneNumber());
        Assertions.assertThat(result.message()).isEqualTo(contactMessageRequest.message());
        Assertions.assertThat(result.createdAt()).isEqualTo(contactMessageCreatedAt);

        Mockito.verify(contactMessageRequestMapper).toContactMessage(contactMessageRequest);
        Mockito.verify(contactMessageRepository).save(Mockito.any(ContactMessage.class));
        Mockito.verify(adminNotificationEventPublisher).publishContactMessageCreated(Mockito.any(ContactMessage.class));
        Mockito.verify(contactMessageResponseMapper).toContactMessageResponse(Mockito.any(ContactMessage.class));
    }

    @Test
    public void createContactMessage_shouldReturnContactMessageResponse_whenAllFieldsExistsExceptPhoneNumber(){
        //Arrange
        Long contactMessageId = 1L;
        Instant contactMessageCreatedAt = Instant.now();
        Mockito.when(contactMessageRepository.save(Mockito.any(ContactMessage.class)))
                .thenAnswer(invocationOnMock -> {
                    ContactMessage contactMessage =  invocationOnMock.getArgument(0);
                    contactMessage.setId(contactMessageId);
                    contactMessage.setCreatedAt(contactMessageCreatedAt);
                    return contactMessage;
                });

        ContactMessageRequest contactMessageRequest = new ContactMessageRequest(
                "example",
                "example",
                "example@example.com",
                null,
                "example"
        );

        //Act
        ContactMessageResponse result = contactMessageService.createContactMessage(contactMessageRequest);

        //Assert
        Assertions.assertThat(result).isNotNull();
        Assertions.assertThat(result.id()).isEqualTo(contactMessageId);
        Assertions.assertThat(result.firstName()).isEqualTo(contactMessageRequest.firstName());
        Assertions.assertThat(result.lastName()).isEqualTo(contactMessageRequest.lastName());
        Assertions.assertThat(result.email()).isEqualTo(contactMessageRequest.email());
        Assertions.assertThat(result.phoneNumber()).isNull();
        Assertions.assertThat(result.message()).isEqualTo(contactMessageRequest.message());
        Assertions.assertThat(result.createdAt()).isEqualTo(contactMessageCreatedAt);

        Mockito.verify(contactMessageRequestMapper).toContactMessage(contactMessageRequest);
        Mockito.verify(contactMessageRepository).save(Mockito.any(ContactMessage.class));
        Mockito.verify(adminNotificationEventPublisher).publishContactMessageCreated(Mockito.any(ContactMessage.class));
        Mockito.verify(contactMessageResponseMapper).toContactMessageResponse(Mockito.any(ContactMessage.class));
    }

    @Test
    public void createContactMessage_shouldThrowException_whenSaveContactMessageFails(){
        //Arrange



        Mockito.when(contactMessageRepository.save(Mockito.any(ContactMessage.class)))
                        .thenThrow(new RuntimeException("DataBase error"));

        ContactMessageRequest contactMessageRequest = new ContactMessageRequest(
                "example",
                "example",
                "example@example.com",
                "+21600000000",
                "example"
        );

        //Assert

        Assertions.assertThatThrownBy(()->contactMessageService.createContactMessage(contactMessageRequest))
                .isInstanceOf(ContactMessageCreationFailedException.class)
                .hasMessage("Failed to create contact message");

        Mockito.verify(contactMessageRequestMapper).toContactMessage(contactMessageRequest);
        Mockito.verify(contactMessageRepository).save(Mockito.any(ContactMessage.class));

        Mockito.verify(adminNotificationEventPublisher, Mockito.never()).publishContactMessageCreated(Mockito.any(ContactMessage.class));
        Mockito.verify(contactMessageResponseMapper, Mockito.never()).toContactMessageResponse(Mockito.any(ContactMessage.class));

    }

    @Test
    public void getContactMessageList_shouldReturnContactMessageSummaryResponseList_whenContactMessagesExists(){
        //Arrange
        List<ContactMessage> contactMessageList = List.of(
                ContactMessage.builder()
                        .id(1L)
                        .firstName("example1")
                        .lastName("example1")
                        .email("example1@example.com")
                        .phoneNumber("+00000000000")
                        .message("example")
                        .createdAt(Instant.now())
                        .build(),
                ContactMessage.builder()
                        .id(2L)
                        .firstName("example2")
                        .lastName("example2")
                        .email("example2@example.com")
                        .phoneNumber("+00000000000")
                        .message("example")
                        .createdAt(Instant.now())
                        .build()
        );

        Mockito.when(contactMessageRepository.selectAllContactMessage())
                .thenReturn(contactMessageList);

        //Act
        List<ContactMessageSummaryResponse> result = contactMessageService.getContactMessageList();

        //Assert

        List<ContactMessageSummaryResponse> expect = List.of(
                new ContactMessageSummaryResponse(
                        contactMessageList.get(0).getId(),
                        contactMessageList.get(0).getFirstName(),
                        contactMessageList.get(0).getLastName(),
                        contactMessageList.get(0).getEmail(),
                        contactMessageList.get(0).getCreatedAt()
                ),
                new ContactMessageSummaryResponse(
                        contactMessageList.get(1).getId(),
                        contactMessageList.get(1).getFirstName(),
                        contactMessageList.get(1).getLastName(),
                        contactMessageList.get(1).getEmail(),
                        contactMessageList.get(1).getCreatedAt()
                )
        );

        Assertions.assertThat(result).isNotNull().hasSize(2);
        Assertions.assertThat(result).containsExactlyInAnyOrderElementsOf(expect);

        Mockito.verify(contactMessageRepository).selectAllContactMessage();
        Mockito.verify(contactMessageResponseMapper).toSummaryResponseList(Mockito.anyList());

    }

    @Test
    public void getContactMessageList_shouldReturnEmptyContactMessageSummaryResponseList_whenContactMessagesNotExists(){
        //Assert
        Mockito.when(contactMessageRepository.selectAllContactMessage())
                .thenReturn(List.of());

        //Act
        List<ContactMessageSummaryResponse> result = contactMessageService.getContactMessageList();

        //Assert
        Assertions.assertThat(result).isNotNull().hasSize(0).isEmpty();

        Mockito.verify(contactMessageRepository).selectAllContactMessage();
        Mockito.verify(contactMessageResponseMapper).toSummaryResponseList(Mockito.anyList());
    }

    @Test
    public void getContactMessageById_shouldReturnContactMessageResponse_whenContactMessageExists(){
        //Arrange

        ContactMessage contactMessage = ContactMessage.builder()
                .id(1L)
                .firstName("example")
                .lastName("example")
                .email("example@example.com")
                .phoneNumber("+00000000000")
                .message("example")
                .createdAt(Instant.now())
                .build();

        Mockito.when(contactMessageRepository.findById(contactMessage.getId()))
                .thenReturn(Optional.of(contactMessage));

        //Act
        ContactMessageResponse result = contactMessageService.getContactMessageById(contactMessage.getId());

        //Assert

        ContactMessageResponse expect = new ContactMessageResponse(
          contactMessage.getId(),
          contactMessage.getFirstName(),
          contactMessage.getLastName(),
          contactMessage.getEmail(),
          contactMessage.getPhoneNumber(),
          contactMessage.getMessage(),
          contactMessage.getCreatedAt()
        );

        Assertions.assertThat(result).isNotNull().isEqualTo(expect);

        Mockito.verify(contactMessageRepository).findById(contactMessage.getId());
        Mockito.verify(contactMessageResponseMapper).toContactMessageResponse(Mockito.any(ContactMessage.class));
    }

    @Test
    public void getContactMessageById_shouldReturnException_whenContactMessageNotExist(){
        //Arrange

        Mockito.when(contactMessageRepository.findById(Mockito.anyLong()))
                .thenReturn(Optional.empty());

        //Assert
        Assertions.assertThatThrownBy(()->contactMessageService.getContactMessageById(1L))
                .isInstanceOf(ContactMessageNotFoundException.class)
                .hasMessage("Contact message not found");

        Mockito.verify(contactMessageRepository).findById(1L);
        Mockito.verify(contactMessageResponseMapper, Mockito.never()).toContactMessageResponse(Mockito.any(ContactMessage.class));

    }


}
