package com.tnevents_pub.tn_events_pub.service.dto.request;

import com.fasterxml.jackson.annotation.JsonProperty;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record ServiceUpdateRequest(
        @Size(min= 3, message = "Service name must be at least 3 characters")
        @JsonProperty("name")
        String name,
        @Size(min= 3, message = "Service description must be at least 3 characters")
        @JsonProperty("description")
        String description
) {
}
