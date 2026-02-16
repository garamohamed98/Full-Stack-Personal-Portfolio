package com.tnevents_pub.tn_events_pub.app_user.dto.response;

import com.tnevents_pub.tn_events_pub.app_user.entity.Roles;

import java.time.Instant;
import java.util.List;


public record AppUserSummaryResponse(
        Long id,
        String username,
        String email,
        List<Roles> role,
        Instant createdAt,
        Instant updatedAt,
        String createdBy

) {}
