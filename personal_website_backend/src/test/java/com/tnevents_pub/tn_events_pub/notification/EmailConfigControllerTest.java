package com.tnevents_pub.tn_events_pub.notification;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.tnevents_pub.tn_events_pub.common.exception.DatabaseOperationException;
import com.tnevents_pub.tn_events_pub.common.exception.EmailConfigNotFoundException;
import com.tnevents_pub.tn_events_pub.common.exception.EncryptionFailedException;
import com.tnevents_pub.tn_events_pub.notification.dto.request.ChangeAppPasswordRequest;
import com.tnevents_pub.tn_events_pub.notification.dto.request.ChangeEmailRequest;
import com.tnevents_pub.tn_events_pub.notification.dto.response.AppPasswordResponse;
import com.tnevents_pub.tn_events_pub.notification.dto.response.EmailResponse;
import com.tnevents_pub.tn_events_pub.notification.service.EmailConfigService;
import com.tnevents_pub.tn_events_pub.security.JwtAuthenticationFilter;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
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

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.BDDMockito.then;
import static org.mockito.Mockito.doThrow;
import static org.mockito.Mockito.when;

@WebMvcTest(controllers = EmailConfigController.class)
@AutoConfigureMockMvc(addFilters = false)
@ExtendWith(MockitoExtension.class)
public class EmailConfigControllerTest {


    @Autowired
    private MockMvc mockMvc;

    @MockitoBean
    private EmailConfigService emailConfigService;

    @MockitoBean
    private JwtAuthenticationFilter jwtAuthenticationFilter;


    @Autowired
    private ObjectMapper objectMapper;

    @Test
    public void changeEmailConfig_shouldReturnEmailResponse_whenChangeEmailRequestValid() throws Exception{
        //Arrange
        EmailResponse response = new EmailResponse("changedExample@example.com");

        when(emailConfigService.changeEmail(any(ChangeEmailRequest.class))).thenReturn(response);

        //Act

        ChangeEmailRequest request = new ChangeEmailRequest(
                response.email()
        );

        ResultActions result = mockMvc.perform(MockMvcRequestBuilders
                .patch("/api/email_config/email")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(request))
        );

        //Assert
        result.andExpect(MockMvcResultMatchers.status().isOk())
                .andExpect(MockMvcResultMatchers.content().json(objectMapper.writeValueAsString(response)));

        then(emailConfigService).should().changeEmail(any(ChangeEmailRequest.class));
    }


    @Test
    public void changeEmailConfig_shouldReturnBadRequest_whenChangeEmailRequestNotValid() throws Exception{
        //Arrange

        //Act
        ChangeEmailRequest request = new ChangeEmailRequest(
                "notValid-email"
        );
        ResultActions result = mockMvc.perform(MockMvcRequestBuilders
                .patch("/api/email_config/email")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(request))
        );

        //Assert
        result.andExpect(MockMvcResultMatchers.status().isBadRequest())
                .andExpect(MockMvcResultMatchers.jsonPath("$.errors[0].defaultMessage").value("Email must be valid"));
        then(emailConfigService).shouldHaveNoInteractions();
    }

    @Test
    public void changeEmailConfig_shouldReturnNotFound_whenNoEmailConfigFound() throws Exception{
        //Arrange

        doThrow(new EmailConfigNotFoundException("Email config not found"))
                .when(emailConfigService).changeEmail(any(ChangeEmailRequest.class));

        //Act
        ResultActions result = mockMvc.perform(MockMvcRequestBuilders
                .patch("/api/email_config/email")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(new ChangeEmailRequest("example@example.com")))
        );

        //Assert
        result.andExpect(MockMvcResultMatchers.status().isNotFound())
                .andExpect(MockMvcResultMatchers.jsonPath("$.message").value("Email config not found"));
    }

    @Test
    public void getEmail_shouldReturnEmailResponse_whenEmailExists() throws Exception{
        EmailResponse response = new EmailResponse("example@example.com");

        when(emailConfigService.getEmail()).thenReturn(response);

        //Act


        ResultActions result = mockMvc.perform(MockMvcRequestBuilders
                .get("/api/email_config/email")
                .contentType(MediaType.APPLICATION_JSON)
        );

        //Assert
        result.andExpect(MockMvcResultMatchers.status().isOk())
                .andExpect(MockMvcResultMatchers.content().json(objectMapper.writeValueAsString(response)));

        then(emailConfigService).should().getEmail();
    }

    @Test
    public void getEmail_shouldReturnNotFound_whenNoEmailExists() throws Exception{
        //Arrange
        when(emailConfigService.getEmail())
                .thenThrow(new EmailConfigNotFoundException("Email config not found"));

        //Act
        ResultActions result = mockMvc.perform(MockMvcRequestBuilders
                .get("/api/email_config/email")
                .contentType(MediaType.APPLICATION_JSON)
        );

        //Assert
        result.andExpect(MockMvcResultMatchers.status().isNotFound())
                .andExpect(MockMvcResultMatchers.jsonPath("$.message").value("Email config not found"));

        then(emailConfigService).should().getEmail();
    }

    @Test
    public void changeAppPassword_shouldReturnAppPasswordResponse_whenAppPasswordValid() throws Exception{
        //Arrange
        AppPasswordResponse response = new AppPasswordResponse(
                "password"
        );

        when(emailConfigService.changeAppPassword(any(ChangeAppPasswordRequest.class)))
                .thenReturn(response);

        //Act
        ChangeAppPasswordRequest request = new ChangeAppPasswordRequest(
                "anOldAppPassword"
        );

        ResultActions result = mockMvc.perform(MockMvcRequestBuilders
                .patch("/api/email_config/app_password")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(request))
        );

        //Assert

        result.andExpect(MockMvcResultMatchers.status().isOk())
                .andExpect(MockMvcResultMatchers.content().json(objectMapper.writeValueAsString(response)));

        then(emailConfigService).should().changeAppPassword(any(ChangeAppPasswordRequest.class));

    }

    @Test
    public void changeAppPassword_shouldReturnInternalServerError_whenDataBaseFail() throws Exception{
        //Arrange
        when(emailConfigService.changeAppPassword(any(ChangeAppPasswordRequest.class)))
                .thenThrow(new DatabaseOperationException("Change password failed"));

        //Act
        ChangeAppPasswordRequest request = new ChangeAppPasswordRequest(
                "anOldAppPassword"
        );

        ResultActions result = mockMvc.perform(MockMvcRequestBuilders
                .patch("/api/email_config/app_password")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(request))
        );

        result.andExpect(MockMvcResultMatchers.status().isInternalServerError())
                .andExpect(MockMvcResultMatchers.jsonPath("$.message").value("Change password failed"));

        then(emailConfigService).should().changeAppPassword(any(ChangeAppPasswordRequest.class));
    }

    @Test
    public void changeAppPassword_shouldReturnInternalServerError_whenEncryptionFailed() throws Exception{
        when(emailConfigService.changeAppPassword(any(ChangeAppPasswordRequest.class)))
                .thenThrow(new EncryptionFailedException("Change password failed"));

        //Act
        ChangeAppPasswordRequest request = new ChangeAppPasswordRequest(
                "anOldAppPassword"
        );

        ResultActions result = mockMvc.perform(MockMvcRequestBuilders
                .patch("/api/email_config/app_password")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(request))
        );

        result.andExpect(MockMvcResultMatchers.status().isInternalServerError())
                .andExpect(MockMvcResultMatchers.jsonPath("$.message").value("Change password failed"));

        then(emailConfigService).should().changeAppPassword(any(ChangeAppPasswordRequest.class));
    }

    @Test
    public void changeAppPassword_shouldReturnNotFound_whenNoEmailConfigFound() throws Exception{
        when(emailConfigService.changeAppPassword(any(ChangeAppPasswordRequest.class)))
                .thenThrow(new EmailConfigNotFoundException("Email config not found"));

        //Act
        ChangeAppPasswordRequest request = new ChangeAppPasswordRequest(
                "anOldAppPassword"
        );

        ResultActions result = mockMvc.perform(MockMvcRequestBuilders
                .patch("/api/email_config/app_password")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(request))
        );

        result.andExpect(MockMvcResultMatchers.status().isNotFound())
                .andExpect(MockMvcResultMatchers.jsonPath("$.message").value("Email config not found"));

        then(emailConfigService).should().changeAppPassword(any(ChangeAppPasswordRequest.class));
    }

    @Test
    public void changeAppPassword_shouldReturnBadRequest_whenChangePasswordRequestNotValid() throws Exception{

        //Act
        ChangeAppPasswordRequest request = new ChangeAppPasswordRequest(
                "not-Valid-Password"
        );

        ResultActions result = mockMvc.perform(MockMvcRequestBuilders
                .patch("/api/email_config/app_password")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(request))
        );

        result.andExpect(MockMvcResultMatchers.status().isBadRequest())
                .andExpect(MockMvcResultMatchers.jsonPath("$.errors[0].defaultMessage").value("The app password must be 16 characters long"));

        then(emailConfigService).shouldHaveNoInteractions();
    }

    @Test
    public void getAppPassword_shouldReturnAppPasswordResponse_whenEmailConfigExist() throws Exception{
        //Arrange
        AppPasswordResponse response = new AppPasswordResponse(
                "password"
        );

        when(emailConfigService.getAppPassword())
                .thenReturn(response);

        //Act
        ResultActions result = mockMvc.perform(MockMvcRequestBuilders
                .get("/api/email_config/app_password")
                .contentType(MediaType.APPLICATION_JSON)
        );

        result.andExpect(MockMvcResultMatchers.status().isOk())
                .andExpect(MockMvcResultMatchers.content().json(objectMapper.writeValueAsString(response)));

        then(emailConfigService).should().getAppPassword();
    }

    @Test
    public void getAppPassword_shouldReturnNotFound_whenNoEmailConfigExist() throws Exception{
        //Arrange

        when(emailConfigService.getAppPassword())
                .thenThrow(new EmailConfigNotFoundException("Email config not found"));

        //Act
        ResultActions result = mockMvc.perform(MockMvcRequestBuilders
                .get("/api/email_config/app_password")
                .contentType(MediaType.APPLICATION_JSON)
        );

        //Assert
        result.andExpect(MockMvcResultMatchers.status().isNotFound())
                .andExpect(MockMvcResultMatchers.jsonPath("$.message").value("Email config not found"));
        then(emailConfigService).should().getAppPassword();
    }

}
