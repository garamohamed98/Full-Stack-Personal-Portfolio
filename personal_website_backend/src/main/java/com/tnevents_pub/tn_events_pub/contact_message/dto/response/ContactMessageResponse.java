package com.tnevents_pub.tn_events_pub.contact_message.dto.response;

import com.fasterxml.jackson.annotation.JsonProperty;

import java.time.Instant;

public record ContactMessageResponse(
      Long id,
      @JsonProperty("first_name")
      String firstName,
      @JsonProperty("last_name")
      String lastName,
      @JsonProperty("email")
      String email,
      @JsonProperty("phone_number")
      String phoneNumber,
      @JsonProperty("message")
      String message,
      @JsonProperty("created_at")
      Instant createdAt
) {
}
