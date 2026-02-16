package com.tnevents_pub.tn_events_pub.contact_message.dto.request;

import com.fasterxml.jackson.annotation.JsonProperty;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

import java.time.Instant;

public record ContactMessageRequest(

        @NotBlank(message = "First name is required")
        @Size(max = 100, message = "First name must be at most 100 characters")
        @JsonProperty("first_name")
        String firstName,
        @NotBlank(message = "Last name is required")
        @Size(max= 100, message = "Last name must be at most 100 characters")
        @JsonProperty("last_name")
        String lastName,
        @NotBlank(message = "Email is required")
        @Size(max= 150, message = "Email must be at most 150 characters")
        @Email(message = "Email must be valid")
        @JsonProperty("email")
        String email,
        @Size(max = 20, message = "Phone number must be at most 20 characters")
        @Pattern(regexp = "^(\\+\\d{1,3})?\\d{4,20}$", message = "Phone number is invalid")
        @JsonProperty("phone_number")
        String phoneNumber,
        @NotBlank(message = "Message is required")
        @JsonProperty("message")
        String message
) {
}
