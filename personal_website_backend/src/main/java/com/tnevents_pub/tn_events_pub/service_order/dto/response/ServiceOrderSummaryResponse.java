package com.tnevents_pub.tn_events_pub.service_order.dto.response;

import com.fasterxml.jackson.annotation.JsonProperty;

import java.time.Instant;
import java.time.LocalDate;

public record ServiceOrderSummaryResponse(
        Long id,
        @JsonProperty("company_name")
        String companyName,

        @JsonProperty("position_title")
        String positionTitle,
        @JsonProperty("desired_start_date")
        LocalDate desiredStartDate,

        @JsonProperty("is_read")
        boolean read,

        @JsonProperty("created_at")
        Instant createdAt
) {
}
