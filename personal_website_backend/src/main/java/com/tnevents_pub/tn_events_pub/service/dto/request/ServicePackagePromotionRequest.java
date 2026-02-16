package com.tnevents_pub.tn_events_pub.service.dto.request;

import com.fasterxml.jackson.annotation.JsonProperty;

import java.math.BigDecimal;

public record ServicePackagePromotionRequest(

        @JsonProperty("in_promotion")
        Boolean inPromotion,
        @JsonProperty("promotion_price")
        BigDecimal promotionPrice
) {
}
