package com.tnevents_pub.tn_events_pub.notification.dto.response;

import com.fasterxml.jackson.annotation.JsonProperty;

public record AppPasswordResponse(
        @JsonProperty("app_password")
        String appPassword
) {}
