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
import org.assertj.core.api.Assertions;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.*;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.dao.DataAccessResourceFailureException;
import org.springframework.security.crypto.encrypt.TextEncryptor;

import java.time.Instant;
import java.util.Optional;

@ExtendWith(MockitoExtension.class)
public class EmailConfigServiceTest {

    @Mock
    private EmailConfigRepository emailConfigRepository;

    @Mock
    private EmailConfigChangedEventPublisher emailConfigChangedEventPublisher;

    @Spy
    private final EmailProperties emailProperties = new EmailProperties();

    @Mock
    private TextEncryptor textEncryptor;
    @InjectMocks
    private EmailConfigService emailConfigService;

    @Test
    public void findEmail_shouldReturnEmail_whenEmailExist(){
        //Arrange

        EmailConfig emailConfig = EmailConfig.builder()
                .id(1L)
                .email("example")
                .appPassword("password")
                .updatedAt(Instant.now())
                .build();

        Mockito.when(emailConfigRepository.findEmailConfig())
                .thenReturn(Optional.of(emailConfig));

        //Act
        EmailConfig result = emailConfigService.findEmail();

        //Assert
        Assertions.assertThat(result).isNotNull().isEqualTo(emailConfig);
        Mockito.verify(emailConfigRepository).findEmailConfig();

    }

    @Test
    public void findEmail_shouldReturnException_whenNoEmailExist(){
        //Arrange
        Mockito.when(emailConfigRepository.findEmailConfig())
                .thenReturn(Optional.empty());

        //Assert
        Assertions.assertThatThrownBy(()->emailConfigService.findEmail())
                .isInstanceOf(EmailConfigNotFoundException.class)
                .hasMessage("Email not found");

        Mockito.verify(emailConfigRepository).findEmailConfig();
    }


    @Test
    public void changeEmail_shouldReturnEmailResponse_whenEmailConfigExists(){
        //Arrange
        EmailConfig emailConfig = EmailConfig.builder()
                .id(1L)
                .email("example@example.com")
                .appPassword("password")
                .updatedAt(Instant.now())
                .build();

        Mockito.when(emailConfigRepository.findEmailConfig())
                .thenReturn(Optional.of(emailConfig));

        Mockito.when(emailConfigRepository.save(Mockito.any(EmailConfig.class)))
                .thenAnswer(invocationOnMock -> invocationOnMock.getArgument(0));

        //Act
        ChangeEmailRequest changeEmailRequest = new ChangeEmailRequest(
                "changeExample@example.com"
        );

        EmailResponse result = emailConfigService.changeEmail(changeEmailRequest);

        //Assert
        EmailResponse expected = new EmailResponse(
                changeEmailRequest.email()
        );

        Assertions.assertThat(result).isNotNull().isEqualTo(expected);

        Mockito.verify(emailConfigRepository).findEmailConfig();
        Mockito.verify(emailConfigRepository).save(Mockito.any(EmailConfig.class));
        Mockito.verify(emailConfigChangedEventPublisher).publishEmailConfigChangedEvent();
    }

    @Test
    public void changeEmail_shouldReturnException_whenNoEmailConfigExists(){
        //Arrange
        Mockito.when(emailConfigRepository.findEmailConfig())
                .thenReturn(Optional.empty());

        //Act
        ChangeEmailRequest changeEmailRequest = new ChangeEmailRequest(
                "changeExample@example.com"
        );

        //Assert
        Assertions.assertThatThrownBy(()->emailConfigService.changeEmail(changeEmailRequest))
                .isInstanceOf(EmailConfigNotFoundException.class)
                .hasMessage("Email not found");

        Mockito.verify(emailConfigRepository).findEmailConfig();
        Mockito.verify(emailConfigRepository, Mockito.never()).save(Mockito.any(EmailConfig.class));
        Mockito.verify(emailConfigChangedEventPublisher, Mockito.never()).publishEmailConfigChangedEvent();
    }

    @Test
    public void getEmail_shouldReturnEmailResponse_whenEmailExist(){
        //Arrange
        EmailConfig emailConfig = EmailConfig.builder()
                .id(1L)
                .email("example@example.com")
                .appPassword("password")
                .updatedAt(Instant.now())
                .build();

        Mockito.when(emailConfigRepository.findEmailConfig())
                .thenReturn(Optional.of(emailConfig));

        //Act

        EmailResponse result = emailConfigService.getEmail();

        //Assert

        EmailResponse expected = new EmailResponse(
                emailConfig.getEmail()
        );

        Assertions.assertThat(result).isNotNull().isEqualTo(expected);

        Mockito.verify(emailConfigRepository).findEmailConfig();
    }


    @Test
    public void changeAppPassword_shouldReturnAppPasswordResponse_whenEmailConfigExists(){
        //Arrange
        EmailConfig emailConfig = EmailConfig.builder()
                .id(1L)
                .email("example@example.com")
                .appPassword("password")
                .updatedAt(Instant.now())
                .build();

        Mockito.when(emailConfigRepository.findEmailConfig())
                .thenReturn(Optional.of(emailConfig));
        Mockito.when(textEncryptor.encrypt(Mockito.any(String.class)))
                .thenAnswer(invocationOnMock -> invocationOnMock.getArgument(0));
        Mockito.when(emailConfigRepository.save(Mockito.any(EmailConfig.class)))
                .thenAnswer(invocationOnMock -> invocationOnMock.getArgument(0));
        Mockito.when(textEncryptor.decrypt(Mockito.any(String.class)))
                .thenAnswer(invocationOnMock -> invocationOnMock.getArgument(0));

        //Act
        ChangeAppPasswordRequest changeAppPasswordRequest = new ChangeAppPasswordRequest(
                "password1"
        );

        AppPasswordResponse result = emailConfigService.changeAppPassword(changeAppPasswordRequest);

        //Assert
        AppPasswordResponse expected = new AppPasswordResponse(
                changeAppPasswordRequest.appPassword()
        );

        Assertions.assertThat(result).isNotNull().isEqualTo(expected);

        Mockito.verify(emailConfigRepository).findEmailConfig();
        Mockito.verify(textEncryptor).encrypt(changeAppPasswordRequest.appPassword());
        Mockito.verify(emailConfigRepository).save(Mockito.any(EmailConfig.class));
        Mockito.verify(emailConfigChangedEventPublisher).publishEmailConfigChangedEvent();
        Mockito.verify(textEncryptor).decrypt(changeAppPasswordRequest.appPassword());
    }

    @Test
    public void changeAppPassword_shouldReturnException_whenNoEmailConfigExists(){
        //Arrange
        Mockito.when(emailConfigRepository.findEmailConfig())
                .thenReturn(Optional.empty());

        //Assert

        ChangeAppPasswordRequest changeAppPasswordRequest = new ChangeAppPasswordRequest(
                "password1"
        );

        Assertions.assertThatThrownBy(()->emailConfigService.changeAppPassword(changeAppPasswordRequest))
                .isInstanceOf(EmailConfigNotFoundException.class)
                .hasMessage("Email not found");

        Mockito.verify(emailConfigRepository).findEmailConfig();
        Mockito.verify(textEncryptor, Mockito.never()).encrypt(Mockito.anyString());
        Mockito.verify(emailConfigRepository, Mockito.never()).save(Mockito.any(EmailConfig.class));
        Mockito.verify(emailConfigChangedEventPublisher, Mockito.never()).publishEmailConfigChangedEvent();
        Mockito.verify(textEncryptor, Mockito.never()).decrypt(Mockito.anyString());
    }

    @Test
    public void changeAppPassword_shouldReturnException_whenDatabaseFailed(){
        //Arrange
        EmailConfig emailConfig = EmailConfig.builder()
                .id(1L)
                .email("example@example.com")
                .appPassword("password")
                .updatedAt(Instant.now())
                .build();

        Mockito.when(emailConfigRepository.findEmailConfig()).thenReturn(Optional.of(emailConfig));
        Mockito.when(textEncryptor.encrypt(Mockito.anyString())).thenAnswer(invocationOnMock -> invocationOnMock.getArgument(0));
        Mockito.when(emailConfigRepository.save(Mockito.any(EmailConfig.class)))
                .thenThrow(new DatabaseOperationException("Save to database failed"));

        //Assert
        ChangeAppPasswordRequest changeAppPasswordRequest = new ChangeAppPasswordRequest(
                "newPassword"
        );

        Assertions.assertThatThrownBy(()->emailConfigService.changeAppPassword(changeAppPasswordRequest))
                .isInstanceOf(DatabaseOperationException.class)
                .hasMessage("Change password failed");

        Mockito.verify(emailConfigRepository).findEmailConfig();
        Mockito.verify(textEncryptor).encrypt(changeAppPasswordRequest.appPassword());
        Mockito.verify(emailConfigRepository).save(Mockito.any(EmailConfig.class));
        Mockito.verify(emailConfigChangedEventPublisher, Mockito.never()).publishEmailConfigChangedEvent();
        Mockito.verify(textEncryptor, Mockito.never()).decrypt(Mockito.anyString());

    }

    @Test
    public void changeAppPassword_shouldThrowException_whenEncryptionFailed(){
        //Arrange
        EmailConfig emailConfig = EmailConfig.builder()
                .id(1L)
                .email("example@example.com")
                .appPassword("password")
                .updatedAt(Instant.now())
                .build();

        Mockito.when(emailConfigRepository.findEmailConfig()).thenReturn(Optional.of(emailConfig));
        Mockito.when(textEncryptor.encrypt(Mockito.anyString()))
                .thenAnswer(invocationOnMock -> invocationOnMock.getArgument(0));
        Mockito.when(emailConfigRepository.save(Mockito.any(EmailConfig.class)))
                .thenAnswer(invocationOnMock -> invocationOnMock.getArgument(0));
        Mockito.when(textEncryptor.decrypt(Mockito.anyString()))
                .thenThrow(new RuntimeException("Decryption failed"));

        //Assert
        ChangeAppPasswordRequest changeAppPasswordRequest = new ChangeAppPasswordRequest(
                "newPassword"
        );

        Assertions.assertThatThrownBy(()->emailConfigService.changeAppPassword(changeAppPasswordRequest))
                .isInstanceOf(EncryptionFailedException.class)
                .hasMessage("Change password failed");

        Mockito.verify(emailConfigRepository).findEmailConfig();
        Mockito.verify(textEncryptor).encrypt(changeAppPasswordRequest.appPassword());
        Mockito.verify(emailConfigRepository).save(Mockito.any(EmailConfig.class));
        Mockito.verify(textEncryptor).decrypt(Mockito.anyString());
        Mockito.verify(emailConfigChangedEventPublisher, Mockito.never()).publishEmailConfigChangedEvent();

    }

    @Test
    public void getAppPassword_shouldReturnAppPasswordResponse_whenEmailConfigExist(){
        //Arrange
        EmailConfig emailConfig = EmailConfig.builder()
                .id(1L)
                .email("example@example.com")
                .appPassword("password")
                .updatedAt(Instant.now())
                .build();

        Mockito.when(emailConfigRepository.findEmailConfig()).thenReturn(Optional.of(emailConfig));
        Mockito.when(textEncryptor.decrypt(Mockito.anyString())).thenAnswer(invocationOnMock -> invocationOnMock.getArgument(0));


        //Act
        AppPasswordResponse result = emailConfigService.getAppPassword();

        //Assert
        AppPasswordResponse expected = new AppPasswordResponse(emailConfig.getAppPassword());
        Assertions.assertThat(result).isNotNull().isEqualTo(expected);

        Mockito.verify(emailConfigRepository).findEmailConfig();
        Mockito.verify(textEncryptor).decrypt(emailConfig.getAppPassword());
    }

    @Test
    public void getAppPassword_shouldThrowException_whenNoEmailConfigExist(){
        //Arrange


        Mockito.when(emailConfigRepository.findEmailConfig()).thenReturn(Optional.empty());

        //Assert
        Assertions.assertThatThrownBy(()->emailConfigService.getAppPassword())
                        .isInstanceOf(EmailConfigNotFoundException.class)
                                .hasMessage("Email not found");

        Mockito.verify(emailConfigRepository).findEmailConfig();
        Mockito.verify(textEncryptor, Mockito.never()).decrypt(Mockito.anyString());
    }

    @Test
    public void getAppPassword_shouldThrowException_whenEncryptionFailed(){
        //Arrange
        EmailConfig emailConfig = EmailConfig.builder()
                .id(1L)
                .email("example@example.com")
                .appPassword("password")
                .updatedAt(Instant.now())
                .build();

        Mockito.when(emailConfigRepository.findEmailConfig()).thenReturn(Optional.of(emailConfig));
        Mockito.when(textEncryptor.decrypt(Mockito.anyString())).thenThrow(RuntimeException.class);

        //Assert
        Assertions.assertThatThrownBy(()->emailConfigService.getAppPassword())
                .isInstanceOf(EncryptionFailedException.class)
                .hasMessage("Get App password failed");

        Mockito.verify(emailConfigRepository).findEmailConfig();
        Mockito.verify(textEncryptor).decrypt(Mockito.anyString());
    }

    @Test
    public void getEmailCredentials_shouldReturnEmailCredentials_whenEmailConfigExist(){
        //Arrange
        EmailConfig emailConfig = EmailConfig.builder()
                .id(1L)
                .email("example@example.com")
                .appPassword("password")
                .updatedAt(Instant.now())
                .build();

        Mockito.when(emailConfigRepository.findEmailConfig()).thenReturn(Optional.of(emailConfig));
        Mockito.when(textEncryptor.decrypt(Mockito.anyString()))
                .thenAnswer(invocationOnMock -> invocationOnMock.getArgument(0));

        //Act
        EmailCredentials result = emailConfigService.getEmailCredentials();

        //Assert
        EmailCredentials expected = new EmailCredentials(
                emailConfig.getEmail(),
                emailConfig.getAppPassword()
        );
        Assertions.assertThat(result).isNotNull().isEqualTo(expected);

        Mockito.verify(emailConfigRepository).findEmailConfig();
        Mockito.verify(textEncryptor).decrypt(emailConfig.getAppPassword());



    }

    @Test
    public void getEmailCredentials_shouldReturnEmailCredentials_whenNoEmailConfigExist(){
        //Arrange

        String email = "example@Email.com";
        String password = "password";

        Mockito.when(emailConfigRepository.findEmailConfig()).thenReturn(Optional.empty());
        Mockito.when(emailProperties.getPassword()).thenReturn(password);
        Mockito.when(emailProperties.getUsername()).thenReturn(email);
        Mockito.when(textEncryptor.encrypt(Mockito.anyString()))
                .thenAnswer(invocationOnMock -> invocationOnMock.getArgument(0));
        Mockito.when(emailConfigRepository.save(Mockito.any(EmailConfig.class)))
                .thenAnswer(invocationOnMock -> invocationOnMock.getArgument(0));
        Mockito.when(textEncryptor.decrypt(Mockito.anyString()))
                .thenAnswer(invocationOnMock -> invocationOnMock.getArgument(0));

        //Act
        EmailCredentials result = emailConfigService.getEmailCredentials();

        //Assert
        EmailCredentials expected = new EmailCredentials(
                email,
                password
        );
        Assertions.assertThat(result).isNotNull().isEqualTo(expected);

        Mockito.verify(emailConfigRepository).findEmailConfig();
        Mockito.verify(emailProperties).getPassword();
        Mockito.verify(textEncryptor).encrypt(password);

        ArgumentCaptor<EmailConfig> emailConfigArgumentCaptor = ArgumentCaptor.forClass(EmailConfig.class);
        Mockito.verify(emailConfigRepository).save(emailConfigArgumentCaptor.capture());
        EmailConfig emailConfig = emailConfigArgumentCaptor.getValue();

        Assertions.assertThat(emailConfig.getEmail()).isEqualTo(email);
        Assertions.assertThat(emailConfig.getAppPassword()).isEqualTo(password);

        Mockito.verify(textEncryptor).decrypt(emailConfig.getAppPassword());

    }

    @Test
    public void getEmailCredentials_shouldThrowException_whenDatabaseFails(){
        //Arrange

        String email = "example@Email.com";
        String password = "password";

        Mockito.when(emailConfigRepository.findEmailConfig()).thenReturn(Optional.empty());
        Mockito.when(emailProperties.getPassword()).thenReturn(password);
        Mockito.when(emailProperties.getUsername()).thenReturn(email);
        Mockito.when(textEncryptor.encrypt(Mockito.anyString()))
                .thenAnswer(invocationOnMock -> invocationOnMock.getArgument(0));
        Mockito.when(emailConfigRepository.save(Mockito.any(EmailConfig.class)))
                .thenThrow(new DataAccessResourceFailureException("Save to database failed"));

        //Assert
        Assertions.assertThatThrownBy(()->emailConfigService.getEmailCredentials())
                .isInstanceOf(IllegalStateException.class)
                .hasMessage("get emailCredentials failed");

        Mockito.verify(emailConfigRepository).findEmailConfig();
        Mockito.verify(emailProperties).getPassword();
        Mockito.verify(textEncryptor).encrypt(password);

        ArgumentCaptor<EmailConfig> emailConfigArgumentCaptor = ArgumentCaptor.forClass(EmailConfig.class);
        Mockito.verify(emailConfigRepository).save(emailConfigArgumentCaptor.capture());
        EmailConfig emailConfig = emailConfigArgumentCaptor.getValue();

        Assertions.assertThat(emailConfig.getEmail()).isEqualTo(email);
        Assertions.assertThat(emailConfig.getAppPassword()).isEqualTo(password);

        Mockito.verify(textEncryptor, Mockito.never()).decrypt(Mockito.anyString());

    }

    @Test
    public void getEmailCredentials_shouldThrowException_whenEncryptionFailed(){
        //Arrange

        String email = "example@Email.com";
        String password = "password";

        Mockito.when(emailConfigRepository.findEmailConfig()).thenReturn(Optional.empty());
        Mockito.when(emailProperties.getPassword()).thenReturn(password);
        Mockito.when(emailProperties.getUsername()).thenReturn(email);
        Mockito.when(textEncryptor.encrypt(Mockito.anyString()))
                .thenAnswer(invocationOnMock -> invocationOnMock.getArgument(0));
        Mockito.when(emailConfigRepository.save(Mockito.any(EmailConfig.class)))
                .thenAnswer(invocationOnMock -> invocationOnMock.getArgument(0));
        Mockito.when(textEncryptor.decrypt(Mockito.anyString()))
                .thenThrow(new RuntimeException("Decryption failed"));

        //Assert
        Assertions.assertThatThrownBy(()->emailConfigService.getEmailCredentials())
                .isInstanceOf(RuntimeException.class)
                .hasMessage("get emailCredentials failed");

        Mockito.verify(emailConfigRepository).findEmailConfig();
        Mockito.verify(emailProperties).getPassword();
        Mockito.verify(textEncryptor).encrypt(password);

        ArgumentCaptor<EmailConfig> emailConfigArgumentCaptor = ArgumentCaptor.forClass(EmailConfig.class);
        Mockito.verify(emailConfigRepository).save(emailConfigArgumentCaptor.capture());
        EmailConfig emailConfig = emailConfigArgumentCaptor.getValue();

        Assertions.assertThat(emailConfig.getEmail()).isEqualTo(email);
        Assertions.assertThat(emailConfig.getAppPassword()).isEqualTo(password);

        Mockito.verify(textEncryptor).decrypt(emailConfig.getAppPassword());

    }
}
