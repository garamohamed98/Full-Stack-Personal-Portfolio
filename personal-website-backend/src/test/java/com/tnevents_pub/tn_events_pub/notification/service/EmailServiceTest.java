package com.tnevents_pub.tn_events_pub.notification.service;

import com.tnevents_pub.tn_events_pub.app_user.AppUserService;
import com.tnevents_pub.tn_events_pub.contact_message.entity.ContactMessage;
import com.tnevents_pub.tn_events_pub.notification.EmailProxy;
import com.tnevents_pub.tn_events_pub.service.entity.PackageFeature;
import com.tnevents_pub.tn_events_pub.service.entity.ServicePackage;
import com.tnevents_pub.tn_events_pub.service_order.constants.ProjectDuration;
import com.tnevents_pub.tn_events_pub.service_order.entity.ServiceOrder;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.Mockito;
import org.mockito.junit.jupiter.MockitoExtension;

import java.math.BigDecimal;
import java.time.Instant;
import java.time.LocalDate;
import java.util.List;

@ExtendWith(MockitoExtension.class)
public class EmailServiceTest {

    @Mock
    private AppUserService appUserService;

    @Mock
    private EmailProxy emailProxy;

    @InjectMocks
    private EmailService emailService;

    @Test
    public void sendToAdmin_shouldSendEmails_whenPassingServiceOrder(){
        //Arrange

        List<String> emailList = List.of(
                "example@example.com"
        );

        Mockito.when(appUserService.getAllUserEmails()).thenReturn(
                emailList
        );

        //Act
        ServiceOrder serviceOrder = ServiceOrder.builder()
                .companyName("TN Events & Pub")
                .businessSector("Advertising")
                .firstName("Mohamed")
                .lastName("Gara")
                .emailAddress("client@example.com")
                .desiredStartDate(LocalDate.now().plusDays(10))
                .projectDuration(ProjectDuration.MENSUEL)
                .platformsChannels(List.of("Instagram", "Facebook"))
                .projectObjectives("Promote a new event")
                .targetAudience("Young adults in Tunisia")
                .additionalRequirements("Need video production")
                .servicePackages(List.of(ServicePackage.builder()
                        .title("Premium Photography Package")
                        .description("Includes 1-day photo session, editing, and digital delivery.")
                        .inPromotion(true)
                        .price(new BigDecimal("1500.00"))
                        .promotionPrice(new BigDecimal("1200.00"))
                        .packageFeatures(List.of(
                                PackageFeature.builder().feature("Full-day coverage").build(),
                                PackageFeature.builder().feature("20 retouched photos").build(),
                                PackageFeature.builder().feature("Online gallery").build()
                        ))
                        .build()
                ))
                .build();

        emailService.sendToAdmins(serviceOrder);

        //Assert
        Mockito.verify(appUserService).getAllUserEmails();
        Mockito.verify(emailProxy).sendEmail(
                Mockito.eq("📩 New client request a service in tn events & pub website"),
                Mockito.contains("📩 New Service Request Notification\n\n"

                        + "👔 Company Information:\n"
                        + " - Name: " + serviceOrder.getCompanyName() + "\n"),
                Mockito.eq(emailList.get(0))
        );

    }

    @Test
    public void sendToAdmins_shouldSendEmails_whenPassingContactMessage(){
        //Arrange
        List<String> emailList = List.of(
                "example@example.com"
        );

        Mockito.when(appUserService.getAllUserEmails()).thenReturn(
                emailList
        );

        //Act
        ContactMessage  contactMessage = ContactMessage.builder()
                .id(1L)
                .email("example@example.com")
                .message("example")
                .createdAt(Instant.now())
                .phoneNumber("+00000000000")
                .build();

        emailService.sendToAdmins(contactMessage);

        //Assert
        Mockito.verify(appUserService).getAllUserEmails();
        Mockito.verify(emailProxy).sendEmail(
                Mockito.eq("📩 New client contact message in tn events & pub website"),
                Mockito.contains("📩 New Contact Message Notification\n\n"
                        + "🧑 Contact Information:\n"
                        + " - Name: " + contactMessage.getFirstName() + " "),
                Mockito.eq(emailList.get(0))
        );
    }
}
