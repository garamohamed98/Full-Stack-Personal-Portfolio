package com.tnevents_pub.tn_events_pub.service.dto.request;

import com.fasterxml.jackson.annotation.JsonProperty;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;



public record ServiceRequest(
        @NotBlank(message = "Service name is required")
        @Size(min= 3, message = "Service name must be at least 3 characters")
        @JsonProperty("name")
        String name,

        @NotBlank(message = "Service description is required")
        @Size(min= 3, message = "Service description must be at least 3 characters")
        @JsonProperty("description")
        String description
) {
}
