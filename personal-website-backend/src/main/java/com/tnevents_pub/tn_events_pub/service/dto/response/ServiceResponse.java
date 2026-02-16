package com.tnevents_pub.tn_events_pub.service.dto.response;

import com.fasterxml.jackson.annotation.JsonProperty;

import java.time.Instant;
import java.util.List;

public record ServiceResponse(
        Long id,
        @JsonProperty("name")
        String name,
        @JsonProperty("description")
        String description,
        @JsonProperty("created_at")
        Instant createdAt,
        @JsonProperty("service_package")
        List<ServicePackageResponse> servicePackages,
        @JsonProperty("updated_at")
        Instant updatedAt
) {
}
