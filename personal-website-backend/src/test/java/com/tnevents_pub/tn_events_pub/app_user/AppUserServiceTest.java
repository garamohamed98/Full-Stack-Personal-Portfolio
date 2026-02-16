package com.tnevents_pub.tn_events_pub.app_user;

import com.tnevents_pub.tn_events_pub.app_user.dto.request.ChangePasswordRequest;
import com.tnevents_pub.tn_events_pub.app_user.dto.request.PartialAppUserRequest;
import com.tnevents_pub.tn_events_pub.app_user.dto.response.AppUserResponse;
import com.tnevents_pub.tn_events_pub.app_user.dto.response.AppUserSummaryResponse;
import com.tnevents_pub.tn_events_pub.app_user.entity.AppUser;
import com.tnevents_pub.tn_events_pub.app_user.entity.Roles;
import com.tnevents_pub.tn_events_pub.app_user.mapper.AppUserResponseMapper;
import com.tnevents_pub.tn_events_pub.app_user.mapper.AppUserResponseMapperImpl;
import com.tnevents_pub.tn_events_pub.common.exception.AppUserNotFoundException;
import com.tnevents_pub.tn_events_pub.common.exception.PasswordMismatchException;
import org.assertj.core.api.Assertions;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.*;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.time.Instant;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@ExtendWith(MockitoExtension.class)
public class AppUserServiceTest {

    @Mock
    private AppUserRepository appUserRepository;

    @Mock
    private PasswordEncoder passwordEncoder;

    @Spy
    private final AppUserResponseMapper appUserResponseMapper = new AppUserResponseMapperImpl();

    @InjectMocks
    private AppUserService appUserService;

    private AppUser createAppUser(){
        return AppUser.builder()
                .id(1L)
                .username("example1")
                .email("example@email.com")
                .role(List.of(Roles.builder().name("admin").build()))
                .password("encodedPassword")
                .createdAt(Instant.now())
                .updatedAt(Instant.now())
                .createdBy("system")
                .build();
    }

    private List<AppUser> createAppUserList(){
        return List.of(
                AppUser.builder()
                        .id(1L)
                        .username("example1")
                        .email("example1@email.com")
                        .role(List.of(Roles.builder().name("admin").build()))
                        .password("encodedPassword")
                        .createdAt(Instant.now())
                        .updatedAt(Instant.now())
                        .createdBy("system")
                        .build(),
                AppUser.builder()
                        .id(2L)
                        .username("example2")
                        .email("example2@email.com")
                        .role(List.of(Roles.builder().name("user").build()))
                        .password("encodedPassword")
                        .createdAt(Instant.now())
                        .updatedAt(Instant.now())
                        .createdBy("admin")
                        .build()
        );
    }

    private AppUserSummaryResponse toAppUserSummaryResponse(AppUser appUser){
        return new AppUserSummaryResponse(
                appUser.getId(),
                appUser.getUsername(),
                appUser.getEmail(),
                appUser.getRole(),
                appUser.getCreatedAt(),
                appUser.getUpdatedAt(),
                appUser.getCreatedBy()
        );
    }

    @Test
    public void getAllUsersSummary_shouldReturnAppUserSummaryResponseList_whenAppUserExist(){

        //Arrange
        List<AppUser> appUserList = createAppUserList();
        AppUser appUser1 = appUserList.get(0);
        AppUser appUser2 = appUserList.get(1);

        Mockito.when(appUserRepository.selectAllUsers()).thenReturn(appUserList);

        //Act
        List<AppUserSummaryResponse> result = appUserService.getAllUsersSummary();

        //Assert
        AppUserSummaryResponse expected1 = toAppUserSummaryResponse(appUser1);
        AppUserSummaryResponse expected2 = toAppUserSummaryResponse(appUser2);

        Assertions.assertThat(result).isNotNull().hasSize(2).containsExactly(expected1, expected2);

        Mockito.verify(appUserRepository).selectAllUsers();
        Mockito.verify(appUserResponseMapper).toSummaryList(Mockito.anyList());
    }

    @Test
    public void getAllUsersSummary_shouldReturnAppUserSummaryResponseListNull_whenAppUserNotExist(){

        //Arrange
        Mockito.when(appUserRepository.selectAllUsers()).thenReturn(new ArrayList<>());

        //Act
        List<AppUserSummaryResponse> result = appUserService.getAllUsersSummary();

        //Assert
        Assertions.assertThat(result).isNotNull().hasSize(0);

        Mockito.verify(appUserRepository).selectAllUsers();
        Mockito.verify(appUserResponseMapper).toSummaryList(Mockito.anyList());
    }

    @Test
    public void getUserByUsername_shouldReturnAppUser_whenAppUserExist(){
        //Arrange
        AppUser appUser = createAppUser();
        Mockito.when(appUserRepository.findByUsername(appUser.getUsername()))
                .thenReturn(Optional.of(appUser));

        //Act
        AppUser result = appUserService.getUserByUsername(appUser.getUsername());

        //Assert
        Assertions.assertThat(result).isNotNull().isEqualTo(appUser);
        Mockito.verify(appUserRepository).findByUsername(appUser.getUsername());
    }

    @Test
    public void getUserByUsername_shouldThrowException_WhenAppUserNotFound(){
        //Arrange
        Mockito.when(appUserRepository.findByUsername(Mockito.anyString())).thenReturn(Optional.empty());

        //Assert
        Assertions.assertThatThrownBy(()->appUserService.getUserByUsername("unknown"))
                .isInstanceOf(AppUserNotFoundException.class)
                .hasMessage("User not found");
    }

    @Test
    public void getUserById_shouldReturnAppUser_whenAppUserExist(){
        //Arrange
        AppUser appUser = createAppUser();

        Mockito.when(appUserRepository.findById(appUser.getId()))
                .thenReturn(Optional.of(appUser));

        //Act
        AppUser result = appUserService.getUserById(appUser.getId());

        //Assert
        Assertions.assertThat(result).isNotNull().isEqualTo(appUser);
        Mockito.verify(appUserRepository).findById(appUser.getId());
    }

    @Test
    public void getUserById_shouldThrowException_WhenAppUserNotFound(){
        //Arrange
        Mockito.when(appUserRepository.findById(Mockito.anyLong())).thenReturn(Optional.empty());

        //Assert
        Assertions.assertThatThrownBy(()->appUserService.getUserById(1L))
                .isInstanceOf(AppUserNotFoundException.class)
                .hasMessage("User not found");
    }


    @Test
    public void partialChangeAppUser_shouldPartialChangeAppUser_whenPartialRequestHasAllFields(){
        //Arrange
        AppUser appUser = createAppUser();

        Mockito.when(appUserRepository.findById(appUser.getId())).thenReturn(Optional.of(appUser));
        Mockito.when(appUserRepository.save(Mockito.any(AppUser.class)))
                .thenAnswer(invocationOnMock -> invocationOnMock.getArgument(0));

        PartialAppUserRequest partialAppUserRequest = new PartialAppUserRequest(
                "changedExample",
                "changedExample@email.com",
                List.of(Roles.builder().name("user").build())
        );

        //Act
        AppUserResponse result = appUserService.partialChangeAppUser(appUser.getId(),partialAppUserRequest);

        //Assertion
        AppUserResponse expected = new AppUserResponse(
                appUser.getId(),
                partialAppUserRequest.username(),
                partialAppUserRequest.email(),
                partialAppUserRequest.role(),
                appUser.getCreatedAt(),
                appUser.getUpdatedAt(),
                appUser.getCreatedBy()
        );

        Assertions.assertThat(result).isNotNull().isEqualTo(expected);

        Mockito.verify(appUserRepository).findById(appUser.getId());
        Mockito.verify(appUserRepository).save(Mockito.any(AppUser.class));
        Mockito.verify(appUserResponseMapper).toAppUserResponse(Mockito.any(AppUser.class));
    }

    @Test
    public void partialChangeAppUser_shouldPartialChangeAppUser_whenPartialRequestHasRoleField(){
        //Arrange
        AppUser appUser = createAppUser();

        Mockito.when(appUserRepository.findById(appUser.getId())).thenReturn(Optional.of(appUser));
        Mockito.when(appUserRepository.save(Mockito.any(AppUser.class))).thenAnswer(invocationOnMock -> invocationOnMock.getArgument(0));

        PartialAppUserRequest partialAppUserRequest = new PartialAppUserRequest(null,null,
                List.of(Roles.builder().name("user").build())
        );

        //Act
        AppUserResponse result = appUserService.partialChangeAppUser(appUser.getId(),partialAppUserRequest);

        //Assertion

        AppUserResponse expected = new AppUserResponse(
                appUser.getId(),
                appUser.getUsername(),
                appUser.getEmail(),
                partialAppUserRequest.role(),
                appUser.getCreatedAt(),
                appUser.getUpdatedAt(),
                appUser.getCreatedBy()
        );

        Assertions.assertThat(result).isNotNull().isEqualTo(expected);

        Mockito.verify(appUserRepository).findById(appUser.getId());
        Mockito.verify(appUserRepository).save(Mockito.any(AppUser.class));
        Mockito.verify(appUserResponseMapper).toAppUserResponse(Mockito.any(AppUser.class));
    }

    @Test
    public void partialChangeAppUser_shouldPartialChange_whenPartialRequestHasNoField(){
        //Arrange
        AppUser appUser = createAppUser();

        Mockito.when(appUserRepository.findById(appUser.getId())).thenReturn(Optional.of(appUser));
        Mockito.when(appUserRepository.save(Mockito.any(AppUser.class)))
                .thenAnswer(invocationOnMock -> invocationOnMock.getArgument(0));

        PartialAppUserRequest partialAppUserRequest = new PartialAppUserRequest(
                null,
                null,
                null
        );

        //Act

        AppUserResponse result = appUserService.partialChangeAppUser(appUser.getId(),partialAppUserRequest);


        //Assertion
        Assertions.assertThat(result).isNotNull();
        Assertions.assertThat(result.username()).isEqualTo(appUser.getUsername());
        Assertions.assertThat(result.email()).isEqualTo(appUser.getEmail());
        Assertions.assertThat(result.role()).isEqualTo(appUser.getRole());

        Mockito.verify(appUserRepository).findById(appUser.getId());
        Mockito.verify(appUserRepository).save(Mockito.any(AppUser.class));

    }

    @Test
    public void partialChangeAppUser_shouldThrowException_appUserNotFound(){
        //Arrange

        Mockito.when(appUserRepository.findById(Mockito.anyLong())).thenReturn(Optional.empty());

        //Assertion
        Assertions.assertThatThrownBy(()->appUserService.partialChangeAppUser(1L,new PartialAppUserRequest(null,null,null)))
                .isInstanceOf(AppUserNotFoundException.class)
                .hasMessage("User not found");

        Mockito.verify(appUserRepository).findById(Mockito.anyLong());

    }

    @Test
    public void changePassword_shouldChangePassword_whenAllPasswordRestrictionMatches(){
        //Arrange
        AppUser appUser = createAppUser();

        String oldEncodedPassword = appUser.getPassword();

        ChangePasswordRequest changePasswordRequest =
                new ChangePasswordRequest(
                        "oldPassword",
                        "newPassword",
                        "newPassword"
                );

        Mockito.when(appUserRepository.findById(appUser.getId()))
                .thenReturn(Optional.of(appUser));
        Mockito.when(passwordEncoder.matches(changePasswordRequest.currentPassword(),appUser.getPassword()))
                .thenReturn(true);
        String newEncodedPassword = "newEncodedPassword";
        Mockito.when(passwordEncoder.encode(changePasswordRequest.newPassword()))
                .thenReturn(newEncodedPassword);

        //Act
        appUserService.changePassword(appUser.getId(),changePasswordRequest);

        //Assert
        ArgumentCaptor<AppUser> saveCaptor = ArgumentCaptor.forClass(AppUser.class);
        Mockito.verify(appUserRepository).save(saveCaptor.capture());
        Assertions.assertThat(saveCaptor.getValue().getPassword()).isEqualTo(newEncodedPassword);

        Mockito.verify(appUserRepository).findById(appUser.getId());

        Mockito.verify(passwordEncoder).matches(changePasswordRequest.currentPassword(),oldEncodedPassword);

        Mockito.verify(passwordEncoder).encode(changePasswordRequest.newPassword());


    }

    @Test
    public void changePassword_shouldThrowException_whenPasswordFieldMessing(){
        //Arrange
        ChangePasswordRequest changePasswordRequest =
                new ChangePasswordRequest(
                        null,
                        "newPassword",
                        "oldPassword"
                );

        //Assert
        Assertions.assertThatThrownBy(()->appUserService.changePassword(1L,changePasswordRequest))
                .isInstanceOf(IllegalArgumentException.class)
                .hasMessage("All password field are required");

        Mockito.verify(appUserRepository, Mockito.never()).findById(Mockito.anyLong());
        Mockito.verify(passwordEncoder, Mockito.never()).matches(Mockito.anyString(),Mockito.anyString());
        Mockito.verify(passwordEncoder, Mockito.never()).encode(Mockito.anyString());
        Mockito.verify(appUserRepository, Mockito.never()).save(Mockito.any(AppUser.class));
    }

    @Test
    public void changePassword_shouldThrowException_whenAppUserNotFound(){

        //Arrange

        Mockito.when(appUserRepository.findById(Mockito.anyLong()))
                .thenReturn(Optional.empty());


        //Assertion
        Assertions.assertThatThrownBy(()->appUserService.changePassword(1L,new ChangePasswordRequest("oldPassword","newPassword","newPassword")))
                .isInstanceOf(AppUserNotFoundException.class)
                .hasMessage("User not found");

        Mockito.verify(appUserRepository).findById(Mockito.anyLong());

        Mockito.verify(passwordEncoder, Mockito.never()).matches(Mockito.anyString(),Mockito.anyString());
        Mockito.verify(passwordEncoder, Mockito.never()).encode(Mockito.anyString());
        Mockito.verify(appUserRepository, Mockito.never()).save(Mockito.any(AppUser.class));
    }


    @Test
    public void changePassword_shouldThrowException_whenCurrentPasswordIsIncorrect(){
        //Arrange
        AppUser appUser = createAppUser();

        Mockito.when(appUserRepository.findById(appUser.getId())).thenReturn(Optional.of(appUser));
        Mockito.when(passwordEncoder.matches(Mockito.anyString(),Mockito.anyString())).thenReturn(false);

        //Assert

        Assertions.assertThatThrownBy(()->appUserService.changePassword(appUser.getId(),new ChangePasswordRequest("currentPassword","newPassword","newPassword")))
                .isInstanceOf(BadCredentialsException.class)
                .hasMessage("Current password is incorrect");

        Mockito.verify(appUserRepository).findById(appUser.getId());
        Mockito.verify(passwordEncoder).matches(Mockito.anyString(),Mockito.anyString());

        Mockito.verify(passwordEncoder, Mockito.never()).encode(Mockito.anyString());
        Mockito.verify(appUserRepository, Mockito.never()).save(Mockito.any(AppUser.class));

    }

    @Test
    public void changePassword_shouldThrowException_WhenNewAndConfirmPasswordDoNotMismatch(){
        //Arrange
        AppUser appUser = createAppUser();

        ChangePasswordRequest changePasswordRequest =
                new ChangePasswordRequest(
                        "oldPassword",
                        "newPassword",
                        "notMatchedPassword"
                );

        Mockito.when(appUserRepository.findById(appUser.getId())).thenReturn(Optional.of(appUser));
        Mockito.when(passwordEncoder.matches(changePasswordRequest.currentPassword(),appUser.getPassword()))
                .thenReturn(true);

        //Assert
        Assertions.assertThatThrownBy(()->appUserService.changePassword(appUser.getId(),changePasswordRequest))
                .isInstanceOf(PasswordMismatchException.class)
                .hasMessage("New password and confirmation do not match");

        Mockito.verify(appUserRepository).findById(appUser.getId());
        Mockito.verify(passwordEncoder).matches(changePasswordRequest.currentPassword(), appUser.getPassword());

        Mockito.verify(passwordEncoder, Mockito.never()).encode(Mockito.anyString());
        Mockito.verify(appUserRepository, Mockito.never()).save(Mockito.any(AppUser.class));
    }

    @Test
    public void getAllUsersEmails_shouldReturnEmails_whenEmailsExists(){
        //Arrange
        List<String> emails = List.of(
                "email1@email.com",
                "email2@email.com"
        );

        Mockito.when(appUserRepository.selectAllUsersEmails()).thenReturn(emails);

        //Act
        List<String> result = appUserService.getAllUserEmails();

        //Assert
        Assertions.assertThat(result).isNotNull().hasSize(2);
        Assertions.assertThat(result.get(0)).isEqualTo(emails.get(0));
        Assertions.assertThat(result.get(1)).isEqualTo(emails.get(1));
    }

    @Test
    public void getAllUsersEmails_shouldReturnEmptyArray_whenEmailsNotExists(){
        //Arrange
        Mockito.when(appUserRepository.selectAllUsersEmails()).thenReturn(new ArrayList<>());

        //Act
        List<String> result = appUserService.getAllUserEmails();

        //Assert
        Assertions.assertThat(result).isNotNull().hasSize(0);
    }

}
