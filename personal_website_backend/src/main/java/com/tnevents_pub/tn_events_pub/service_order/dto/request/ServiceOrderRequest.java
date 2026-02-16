package com.tnevents_pub.tn_events_pub.service_order.dto.request;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.tnevents_pub.tn_events_pub.service_order.constants.PlatformsChannels;
import com.tnevents_pub.tn_events_pub.service_order.constants.ProjectDuration;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import java.time.LocalDate;
import java.util.List;

public record ServiceOrderRequest(

        @NotBlank(message = "Company name is required")
        @Size(min= 3, message = "Company name must be at least 3 characters")
        @JsonProperty("company_name")
        String companyName,

        @JsonProperty("business_sector")
        String businessSector,

        @JsonProperty("company_address")
        String companyAddress,

        @JsonProperty("company_website")
        String companyWebsite,
        @NotBlank(message = "First name is required")
        @Size(min= 3, message = "First name must be at least 3 characters")
        @JsonProperty("first_name")
        String firstName,

        @NotBlank(message = "Last name is required")
        @Size(min= 3, message = "Last name must be at least 3 characters")
        @JsonProperty("last_name")
        String lastName,

        @JsonProperty("position_title")
        String positionTitle,

        @NotBlank(message = "email is required")
        @Email(message = "You must provide a valid name")
        @Size(max=60)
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

        @JsonProperty("service_package_list")
        List<Long> servicePackages
) {
}
