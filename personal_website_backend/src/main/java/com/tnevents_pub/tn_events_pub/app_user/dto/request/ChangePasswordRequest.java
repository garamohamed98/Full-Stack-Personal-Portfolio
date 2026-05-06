package com.tnevents_pub.tn_events_pub.app_user.dto.request;

import com.fasterxml.jackson.annotation.JsonProperty;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public record ChangePasswordRequest(

        @NotBlank(message = "Current password is required")
        @Size(min = 8, max = 20, message = "Current password must be between 8 and 20 characters")
        @JsonProperty("current_password")
        String currentPassword,
        @NotBlank(message = "New password is required")
        @Size(min= 8, max = 20, message = "new password must be at least 8 characters")
        @JsonProperty("new_password")
        String newPassword,
        @NotBlank(message = "Password confirmation is required")
        @Size(min = 8, max = 20, message = "Password confirmation must be between 8 and 20 characters")
        @JsonProperty("confirm_password")
        String confirmPassword
) {}
