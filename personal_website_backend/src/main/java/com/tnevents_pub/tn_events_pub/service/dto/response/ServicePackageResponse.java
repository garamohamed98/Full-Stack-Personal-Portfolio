package com.tnevents_pub.tn_events_pub.service.dto.response;

import com.fasterxml.jackson.annotation.JsonProperty;

import java.math.BigDecimal;
import java.time.Instant;
import java.util.List;

public record ServicePackageResponse(
        Long id,
        @JsonProperty("title")
        String title,
        @JsonProperty("description")
        String description,
        @JsonProperty("in_promotion")
        boolean inPromotion,
        @JsonProperty("price")
        BigDecimal price,
        @JsonProperty("promotion_price")
        BigDecimal promotionPrice,
        @JsonProperty("package_features")
        List<PackageFeatureResponse> packageFeatures,
        @JsonProperty("created_at")
        Instant createdAt,
        @JsonProperty("updated_at")
        Instant updatedAt
) {
}
