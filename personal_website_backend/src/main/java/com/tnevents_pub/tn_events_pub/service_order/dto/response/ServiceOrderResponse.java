package com.tnevents_pub.tn_events_pub.service_order.dto.response;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.tnevents_pub.tn_events_pub.service.dto.response.ServicePackageResponse;
import com.tnevents_pub.tn_events_pub.service_order.constants.ProjectDuration;

import java.time.Instant;
import java.time.LocalDate;
import java.util.List;

public record ServiceOrderResponse(
        Long id,
        @JsonProperty("company_name")
        String companyName,

        @JsonProperty("business_sector")
        String businessSector,

        @JsonProperty("company_address")
        String companyAddress,

        @JsonProperty("company_website")
        String companyWebsite,

        @JsonProperty("first_name")
        String firstName,


        @JsonProperty("last_name")
        String lastName,

        @JsonProperty("position_title")
        String positionTitle,

        @JsonProperty("email_address")
        String emailAddress,

        @JsonProperty("phone_number")
        String phoneNumber,

        @JsonProperty("project_objectives")
        String projectObjectives,

        @JsonProperty("target_audience")
        String targetAudience,

        @JsonProperty("platforms_channels")
        List<String> platformChannels,

        @JsonProperty("desired_start_date")
        LocalDate desiredStartDate,

        @JsonProperty("project_duration")
        ProjectDuration projectDuration,

        @JsonProperty("additional_requirements")
        String additionalRequirements,

        @JsonProperty("is_read")
        boolean isRead,

        @JsonProperty("service_package_list")
        List<ServicePackageResponse> servicePackages,

        @JsonProperty("created_at")
        Instant createdAt
) {
}
