package com.tnevents_pub.tn_events_pub.notification.dto.request;

import com.fasterxml.jackson.annotation.JsonProperty;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record ChangeAppPasswordRequest(
        @NotBlank(message = "App password is required")
        @Size(min=16,max=16,message="The app password must be 16 characters long")
        @JsonProperty("app_password")
        String appPassword
) {}
