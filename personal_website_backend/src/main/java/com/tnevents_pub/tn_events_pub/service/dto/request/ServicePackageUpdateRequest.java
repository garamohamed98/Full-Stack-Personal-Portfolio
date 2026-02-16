package com.tnevents_pub.tn_events_pub.service.dto.request;

import com.fasterxml.jackson.annotation.JsonProperty;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

import java.math.BigDecimal;

public record ServicePackageUpdateRequest(
        @Size(min= 3, message = "title must be at least 3 characters")
        @JsonProperty("title")
        String title,
        @Size(min= 3, message = "description must be at least 3 characters")
        @JsonProperty("description")
        String description,
        @JsonProperty("price")
        BigDecimal price
) {
}
