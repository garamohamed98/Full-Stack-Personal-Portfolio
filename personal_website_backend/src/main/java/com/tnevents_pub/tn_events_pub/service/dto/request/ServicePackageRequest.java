package com.tnevents_pub.tn_events_pub.service.dto.request;

import com.fasterxml.jackson.annotation.JsonProperty;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

import java.math.BigDecimal;

public record ServicePackageRequest(
        @NotBlank(message = "title is required")
        @Size(min= 3, message = "title must be at least 3 characters")
        @JsonProperty("title")
        String title,
        @NotBlank(message = "description is required")
        @Size(min= 3, message = "description must be at least 3 characters")
        @JsonProperty("description")
        String description,
        @NotNull(message = "price is required")
        @JsonProperty("price")
        BigDecimal price
) {
}
