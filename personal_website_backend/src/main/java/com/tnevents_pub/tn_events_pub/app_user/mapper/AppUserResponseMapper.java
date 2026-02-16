package com.tnevents_pub.tn_events_pub.app_user.mapper;


import com.tnevents_pub.tn_events_pub.app_user.entity.AppUser;
import com.tnevents_pub.tn_events_pub.app_user.dto.response.AppUserResponse;
import com.tnevents_pub.tn_events_pub.app_user.dto.response.AppUserSummaryResponse;
import org.mapstruct.Mapper;

import java.util.List;

@Mapper(componentModel = "spring")
public interface AppUserResponseMapper {
    List<AppUserSummaryResponse> toSummaryList(List<AppUser> appUserList);
    AppUserResponse toAppUserResponse(AppUser appUser);
}
