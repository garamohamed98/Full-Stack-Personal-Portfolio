package com.tnevents_pub.tn_events_pub.service.dto.request;

import com.fasterxml.jackson.annotation.JsonProperty;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public record PackageFeatureRequest(
        @NotBlank(message = "Package feature is required")
        @Size(min= 3, message = "Package feature must be at least 3 characters")
        @JsonProperty("feature")
        String feature
) {

}
