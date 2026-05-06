package com.tnevents_pub.tn_events_pub.contact_message;

import com.tnevents_pub.tn_events_pub.common.exception.ContactMessageCreationFailedException;
import com.tnevents_pub.tn_events_pub.common.exception.ContactMessageNotFoundException;
import com.tnevents_pub.tn_events_pub.contact_message.dto.request.ContactMessageRequest;
import com.tnevents_pub.tn_events_pub.contact_message.dto.response.ContactMessageResponse;
import com.tnevents_pub.tn_events_pub.contact_message.dto.response.ContactMessageSummaryResponse;
import com.tnevents_pub.tn_events_pub.security.JwtAuthenticationFilter;
import com.tnevents_pub.tn_events_pub.security.service.CustomUserDetailService;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.ArgumentMatchers;
import org.mockito.BDDMockito;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.http.MediaType;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.ResultActions;
import org.springframework.test.web.servlet.request.MockMvcRequestBuilders;
import org.springframework.test.web.servlet.result.MockMvcResultMatchers;
import com.fasterxml.jackson.databind.ObjectMapper;

import java.time.Instant;
import java.util.List;

@WebMvcTest(controllers = ContactMessageController.class)
@AutoConfigureMockMvc(addFilters = false)
@ExtendWith(MockitoExtension.class)
public class ContactMessageControllerTest {
    @Autowired
    private MockMvc mockMvc;

    @MockitoBean
    private ContactMessageService contactMessageService;

    @MockitoBean
    private JwtAuthenticationFilter jwtAuthenticationFilter;

    @Autowired
    private ObjectMapper objectMapper;

    @Test
    public void createContactMessage_shouldReturnContactMessageResponse_whenContactMessageRequestValid() throws Exception{
        //Arrange
        ContactMessageRequest contactMessageRequest = new ContactMessageRequest(
                "example",
                "example",
                "example@example.com",
                "+00000000000",
                "example"
        );

        Long contactMessageId = 1L;
        Instant contactMessageCreatedAt = Instant.now();

        BDDMockito.when(contactMessageService.createContactMessage(ArgumentMatchers.any(ContactMessageRequest.class)))
                .thenAnswer(invocationOnMock -> {
                    ContactMessageRequest contactMessageRequestInvocation = invocationOnMock.getArgument(0);
                    return new ContactMessageResponse(
                            contactMessageId,
                            contactMessageRequestInvocation.firstName(),
                            contactMessageRequestInvocation.lastName(),
                            contactMessageRequestInvocation.email(),
                            contactMessageRequestInvocation.phoneNumber(),
                            contactMessageRequestInvocation.message(),
                            contactMessageCreatedAt
                    );
                });

        //Act

        ResultActions result = mockMvc.perform(MockMvcRequestBuilders.post("/api/contact_message")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(contactMessageRequest))
        );

        //Assert

        String expected = objectMapper.writeValueAsString(new ContactMessageResponse(
                contactMessageId,
                contactMessageRequest.firstName(),
                contactMessageRequest.lastName(),
                contactMessageRequest.email(),
                contactMessageRequest.phoneNumber(),
                contactMessageRequest.message(),
                contactMessageCreatedAt
        ));

        result.andExpect(MockMvcResultMatchers.status().isOk())
                .andExpect(MockMvcResultMatchers.content().json(expected));

        BDDMockito.then(contactMessageService).should().createContactMessage(contactMessageRequest);

    }

    @Test
    public void createContactMessage_shouldReturnBadRequest_whenContactMessageResponseNotValid() throws Exception{
        //Arrange
        ContactMessageRequest contactMessageRequest = new ContactMessageRequest(
                "example",
                "example",
                "not-valid-email",
                "+00000000000",
                "example"
        );

        //Act

        ResultActions result = mockMvc.perform(MockMvcRequestBuilders.post("/api/contact_message")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(contactMessageRequest))
        );

        //Assert
        result.andExpect(MockMvcResultMatchers.status().isBadRequest())
                .andExpect(MockMvcResultMatchers.jsonPath("$.errors[0].defaultMessage").value("Email must be valid"));

        BDDMockito.then(contactMessageService).shouldHaveNoInteractions();
    }

    @Test
    public void createContactMessage_shouldReturnException_whenFailedToCreateContact() throws Exception{
        //Arrange
        ContactMessageRequest contactMessageRequest = new ContactMessageRequest(
                "example",
                "example",
                "example@example.com",
                "+00000000000",
                "example"
        );

        BDDMockito.doThrow(new ContactMessageCreationFailedException("Failed to create contact message"))
                .when(contactMessageService)
                .createContactMessage(ArgumentMatchers.any(ContactMessageRequest.class));

        //Act

        ResultActions result = mockMvc.perform(MockMvcRequestBuilders.post("/api/contact_message")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(contactMessageRequest))
        );

        //Assert

        result.andExpect(MockMvcResultMatchers.status().isInternalServerError())
                .andExpect(MockMvcResultMatchers.jsonPath("$.message")
                        .value("Failed to create contact message"));

        BDDMockito.then(contactMessageService).should().createContactMessage(contactMessageRequest);
    }

    @Test
    public void getContactMessage_shouldReturnContactMessageSummaryResponseList_whenContactMessagesExists() throws Exception{
        //Arrange

        List<ContactMessageSummaryResponse> response = List.of(
                new ContactMessageSummaryResponse(
                        1L,
                        "example1",
                        "example1",
                        "example1@example.com",
                        Instant.now()
                ),
                new ContactMessageSummaryResponse(
                        1L,
                        "example1",
                        "example1",
                        "example1@example.com",
                        Instant.now()
                )
                );

        BDDMockito
                .given(contactMessageService.getContactMessageList())
                .willReturn(response);

        //Act
        ResultActions result = mockMvc.perform(MockMvcRequestBuilders
                .get("/api/contact_message")
                .contentType(MediaType.APPLICATION_JSON)
        );

        //Assert

        String expected = objectMapper.writeValueAsString(response);

        result
                .andExpect(MockMvcResultMatchers.status().isOk())
                .andExpect(MockMvcResultMatchers.content().json(expected));

        BDDMockito.then(contactMessageService).should().getContactMessageList();

    }

    @Test
    public void getContactMessage_shouldReturnEmptyList_whenContactMessageNotExists() throws Exception{
        //Arrange
        BDDMockito.given(contactMessageService.getContactMessageList())
                .willReturn(List.of());

        //Act

        ResultActions result = mockMvc.perform(MockMvcRequestBuilders
                .get("/api/contact_message")
                .contentType(MediaType.APPLICATION_JSON)
        );

        //Assert

        String expected = objectMapper.writeValueAsString(List.of());

        result.andExpect(MockMvcResultMatchers.status().isOk())
                .andExpect(MockMvcResultMatchers.content().json(expected));
    }

    @Test
    public void getContactMessageById_shouldReturnContactMessage_whenContactMessageExists() throws Exception{
        //Arrange
        ContactMessageResponse response = new ContactMessageResponse(
                1L,
                "example1",
                "example1",
                "example1@example.com",
                "+00000000",
                "example",
                Instant.now()
        );

        BDDMockito.given(contactMessageService.getContactMessageById(response.id())).willReturn(response);

        //Act

        ResultActions result = mockMvc.perform(MockMvcRequestBuilders
                .get("/api/contact_message/" + response.id())
                .contentType(MediaType.APPLICATION_JSON)
        );

        //Assert
        String expected = objectMapper.writeValueAsString(response);

        result.andExpect(MockMvcResultMatchers.status().isOk())
                .andExpect(MockMvcResultMatchers.content().json(expected));

        BDDMockito.then(contactMessageService).should().getContactMessageById(response.id());
    }


    @Test
    public void getContactMessageById_shouldReturnException_whenContactMessageNotExist() throws Exception{
        //Arrange
        BDDMockito.doThrow(new ContactMessageNotFoundException("Contact message not found"))
                .when(contactMessageService)
                .getContactMessageById(ArgumentMatchers.anyLong());

        //Act
        ResultActions result = mockMvc.perform(MockMvcRequestBuilders
                .get("/api/contact_message/1")
                .contentType(MediaType.APPLICATION_JSON)
        );

        //Assert
        result.andExpect(MockMvcResultMatchers.status().isNotFound())
                .andExpect(MockMvcResultMatchers.jsonPath("$.message").value("Contact message not found"));

        BDDMockito.then(contactMessageService).should().getContactMessageById(ArgumentMatchers.anyLong());
    }

}
