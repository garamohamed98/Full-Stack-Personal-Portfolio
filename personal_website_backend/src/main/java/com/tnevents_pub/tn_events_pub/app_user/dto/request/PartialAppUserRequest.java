package com.tnevents_pub.tn_events_pub.app_user.dto.request;

import com.tnevents_pub.tn_events_pub.app_user.entity.Roles;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

import java.util.List;

public record PartialAppUserRequest(
        @Size(min = 3, max = 50, message = "Username must be between 3 and 50 characters")
        String username,
        @Email(message = "Please provide a valid email")
        @Size(max = 100, message = "Email cannot be longer than 100 characters")
        String email,
        @Size(min = 1, max = 20, message = "A user can have between 1 and 20 roles")
        List<@NotNull(message = "Role cannot be null") Roles> role
) {}
