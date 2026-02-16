package com.tnevents_pub.tn_events_pub.app_user;

import com.tnevents_pub.tn_events_pub.app_user.dto.request.ChangePasswordRequest;
import com.tnevents_pub.tn_events_pub.app_user.dto.request.PartialAppUserRequest;
import com.tnevents_pub.tn_events_pub.app_user.dto.response.AppUserResponse;
import com.tnevents_pub.tn_events_pub.app_user.dto.response.AppUserSummaryResponse;
import com.tnevents_pub.tn_events_pub.app_user.entity.Roles;
import com.tnevents_pub.tn_events_pub.common.exception.AppUserNotFoundException;
import com.tnevents_pub.tn_events_pub.common.exception.PasswordMismatchException;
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
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.ResultActions;
import org.springframework.test.web.servlet.request.MockMvcRequestBuilders;
import org.springframework.test.web.servlet.result.MockMvcResultMatchers;
import com.fasterxml.jackson.databind.ObjectMapper;

import java.time.Instant;
import java.util.List;

@WebMvcTest(controllers = AppUserController.class)
@AutoConfigureMockMvc(addFilters = false)
@ExtendWith(MockitoExtension.class)
public class AppUserControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockitoBean
    private AppUserService appUserService;

    @MockitoBean
    private CustomUserDetailService customUserDetailService;

    @MockitoBean
    private JwtAuthenticationFilter jwtAuthenticationFilter;

    @Autowired
    private ObjectMapper objectMapper;

    @Test
    public void getAllAppUsers_shouldReturnAppUserSummaryResponseList_whenAppUserSummaryResponseExists() throws Exception{
        //Arrange
        List<AppUserSummaryResponse> response = List.of(
                new AppUserSummaryResponse(
                        1L,
                        "example1",
                        "example1@email.com",
                        List.of(Roles.builder().name("admin").build()),
                        Instant.now(),
                        Instant.now(),
                        "system"
                ),
                new AppUserSummaryResponse(
                        2L,
                        "example2",
                        "example2@email.com",
                        List.of(Roles.builder().name("user").build()),
                        Instant.now(),
                        Instant.now(),
                        "admin"
                )
        );
        BDDMockito.given(appUserService.getAllUsersSummary()).willReturn(response);

        //Act
        ResultActions result = mockMvc.perform(
                MockMvcRequestBuilders.get("/api/user")
                        .contentType(MediaType.APPLICATION_JSON)
        );

        //Assert
        String expected = objectMapper.writeValueAsString(response);

        result.andExpect(MockMvcResultMatchers.status().isOk())
                .andExpect(MockMvcResultMatchers.content().json(expected));

    }

    @Test
    public void getALlAppUsers_shouldReturnEmptyList_whenAppUserNotExists() throws Exception{
        //Arrange
        BDDMockito.given(appUserService.getAllUsersSummary()).willReturn(List.of());
        //Act
        ResultActions result = mockMvc.perform(
                MockMvcRequestBuilders.get("/api/user")
                        .contentType(MediaType.APPLICATION_JSON)
        );

        //Assert
        result.andExpect(MockMvcResultMatchers.status().isOk())
                .andExpect(MockMvcResultMatchers.content().json("[]"));

    }

    @Test
    public void updateAppUser_shouldReturnUpdatedAppUser_whenAllFieldsValid() throws Exception{
        //Arrange

        AppUserResponse response = new AppUserResponse(
                1L,
                "example",
                "example@example.com",
                List.of(Roles.builder().name("admin").build()),
                Instant.now(),
                Instant.now(),
                "system"
        );

        BDDMockito
                .given(appUserService.partialChangeAppUser(ArgumentMatchers.anyLong(),ArgumentMatchers.any(PartialAppUserRequest.class)))
                .willReturn(response);

        //Act

        PartialAppUserRequest request = new PartialAppUserRequest(
                "example",
                "example@example.com",
                List.of(Roles.builder().name("user").build())
        );

        ResultActions result = mockMvc.perform(
                MockMvcRequestBuilders.patch("/api/user/1")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request))
        );

        //Assert
        result.andExpect(MockMvcResultMatchers.status().isOk())
                .andExpect(MockMvcResultMatchers.content().json(objectMapper.writeValueAsString(response)));

        BDDMockito.then(appUserService).should().partialChangeAppUser(1L,request);

    }

    @Test
    public void updateAppUser_shouldReturnBadRequest_whenEmailFieldNotValid() throws Exception{

        //Act

        PartialAppUserRequest request = new PartialAppUserRequest(
                null,
                "not-an-email",
                null
        );

        ResultActions result = mockMvc.perform(
                MockMvcRequestBuilders.patch("/api/user/1")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request))
        );

        //Assert
        result.andExpect(MockMvcResultMatchers.status().isBadRequest())
                .andExpect(MockMvcResultMatchers.jsonPath("$.errors[0].defaultMessage")
                        .value("Please provide a valid email"));

        BDDMockito.then(appUserService).shouldHaveNoInteractions();


    }

    @Test
    public void updateAppUser_shouldReturnNotFound_whenAppUserNotFound() throws Exception{
        //Arrange

        BDDMockito.given(appUserService.partialChangeAppUser(ArgumentMatchers.anyLong(),ArgumentMatchers.any(PartialAppUserRequest.class)))
                .willThrow(new AppUserNotFoundException("User not found"));

        //Act

        PartialAppUserRequest request = new PartialAppUserRequest(
                "example",
                "example@example.com",
                List.of(Roles.builder().name("user").build())
        );

        ResultActions result = mockMvc.perform(
                MockMvcRequestBuilders.patch("/api/user/1")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request))
        );

        //Assert

        result.andExpect(MockMvcResultMatchers.status().isNotFound())
                .andExpect(MockMvcResultMatchers.jsonPath("$.message").value("User not found"));
        BDDMockito.then(appUserService).should().partialChangeAppUser(1L,request);
    }

    @Test
    public void changePassword_shouldChangePassword_whenRequestIsValid() throws Exception{
        //Arrange
        ChangePasswordRequest changePasswordRequest = new ChangePasswordRequest(
                "password",
                "newPassword",
                "newPassword"
        );

        //Act
        ResultActions result = mockMvc.perform(
                MockMvcRequestBuilders.patch("/api/user/change_password/3")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(changePasswordRequest))
        );

        //Assert
        result.andExpect(MockMvcResultMatchers.status().isNoContent());

        BDDMockito.then(appUserService).should().changePassword(3L,changePasswordRequest);

    }

    @Test
    public void changePassword_shouldReturnBadRequest_whenRequestNotValid() throws Exception{
        //Arrange
        ChangePasswordRequest request = new ChangePasswordRequest(
                null,
                "newPassword",
                "newPassword"
        );

        //Act
        ResultActions result = mockMvc.perform(
                MockMvcRequestBuilders.patch("/api/user/change_password/3")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request))
        );

        //Assert
        result.andExpect(MockMvcResultMatchers.status().isBadRequest())
                .andExpect(MockMvcResultMatchers.jsonPath("$.errors[0].defaultMessage").value("Current password is required"));
        BDDMockito.then(appUserService).shouldHaveNoInteractions();
    }

    @Test
    public void changePassword_shouldReturnNotFound_whenAppUserNotFound() throws Exception{
        //Arrange
        BDDMockito.doThrow(new AppUserNotFoundException("User not found"))
                .when(appUserService)
                .changePassword(ArgumentMatchers.anyLong(),ArgumentMatchers.any(ChangePasswordRequest.class));

        Long appUserId = 3L;

        ChangePasswordRequest request = new ChangePasswordRequest(
                "oldPassword",
                "newPassword",
                "newPassword"
        );

        //Act
        ResultActions result = mockMvc.perform(
                MockMvcRequestBuilders.patch("/api/user/change_password/" + appUserId)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request))
        );

        //Assert
        result.andExpect(MockMvcResultMatchers.status().isNotFound())
                .andExpect(MockMvcResultMatchers.jsonPath("$.message").value("User not found"));

        BDDMockito.then(appUserService).should().changePassword(appUserId,request);
    }

    @Test
    public void changePassword_shouldReturnBadRequest_whenCurrentPasswordIncorrect() throws Exception{
        //Arrange
        BDDMockito.doThrow(new BadCredentialsException("Current password is incorrect"))
                .when(appUserService)
                .changePassword(ArgumentMatchers.anyLong(),ArgumentMatchers.any(ChangePasswordRequest.class));
        Long appUserId = 3L;
        ChangePasswordRequest request = new ChangePasswordRequest(
                "oldPassword",
                "newPassword",
                "newPassword"
        );

        //Act
        ResultActions result = mockMvc.perform(
                MockMvcRequestBuilders.patch("/api/user/change_password/" + appUserId)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request))
        );

        //Assert
        result.andExpect(MockMvcResultMatchers.status().isBadRequest())
                .andExpect(MockMvcResultMatchers.jsonPath("$.message").value("Current password is incorrect"));

        BDDMockito.then(appUserService).should().changePassword(appUserId,request);
    }

    @Test
    public void changePassword_shouldReturnBadRequest_whenNewAndConfirmPasswordNotMatch() throws Exception{
        //Arrange
        BDDMockito.doThrow(new PasswordMismatchException("New password and confirmation do not match"))
                .when(appUserService)
                .changePassword(ArgumentMatchers.anyLong(),ArgumentMatchers.any(ChangePasswordRequest.class));
        Long appUserId = 3L;
        ChangePasswordRequest request = new ChangePasswordRequest(
                "oldPassword",
                "newPassword",
                "newPassword"
        );

        //Act

        ResultActions result = mockMvc.perform(
                MockMvcRequestBuilders.patch("/api/user/change_password/" + appUserId)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request))
        );

        //Assert
        result.andExpect(MockMvcResultMatchers.status().isBadRequest())
                .andExpect(MockMvcResultMatchers.jsonPath("$.message").value("New password and confirmation do not match"));

        BDDMockito.then(appUserService).should().changePassword(appUserId,request);
    }
}


