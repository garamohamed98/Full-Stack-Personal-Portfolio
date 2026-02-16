package com.tnevents_pub.tn_events_pub.notification.dto.request;

import com.fasterxml.jackson.annotation.JsonProperty;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record ChangeEmailRequest(
        @NotBlank(message = "Email is required")
        @Size(max= 150, message = "Email must be at most 150 characters")
        @Email(message = "Email must be valid")
        @JsonProperty("email")
        String email
) {
}
