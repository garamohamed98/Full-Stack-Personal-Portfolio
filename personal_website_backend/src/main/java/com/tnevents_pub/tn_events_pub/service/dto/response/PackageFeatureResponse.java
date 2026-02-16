package com.tnevents_pub.tn_events_pub.service.dto.response;

import com.fasterxml.jackson.annotation.JsonProperty;

import java.time.Instant;

public record PackageFeatureResponse(
        Long id,
        @JsonProperty("feature")
        String feature,
        @JsonProperty("create_at")
        Instant createdAt,
        @JsonProperty("updated_at")
        Instant updatedAt
) {
}
