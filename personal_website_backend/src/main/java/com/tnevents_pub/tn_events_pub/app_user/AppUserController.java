package com.tnevents_pub.tn_events_pub.app_user;


import com.tnevents_pub.tn_events_pub.app_user.dto.request.ChangePasswordRequest;
import com.tnevents_pub.tn_events_pub.app_user.dto.request.PartialAppUserRequest;
import com.tnevents_pub.tn_events_pub.app_user.dto.response.AppUserResponse;
import com.tnevents_pub.tn_events_pub.app_user.dto.response.AppUserSummaryResponse;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/user")
@RequiredArgsConstructor
public class AppUserController {
    private final AppUserService appUserService;
    @GetMapping
    public ResponseEntity<List<AppUserSummaryResponse>> getAllAppUsers(){
        List<AppUserSummaryResponse> response = appUserService.getAllUsersSummary();
        return ResponseEntity.ok(response);
    }

    @PatchMapping("/{id}")
    public ResponseEntity<AppUserResponse> updateAppUser(@PathVariable Long id,@Valid @RequestBody PartialAppUserRequest partialAppUserRequest){
        AppUserResponse response = appUserService.partialChangeAppUser(id,partialAppUserRequest);
        return ResponseEntity.ok(response);
    }

    @PatchMapping("/change_password/{id}")
    public ResponseEntity<Void> changePassword(@PathVariable Long id, @Valid @RequestBody ChangePasswordRequest changePasswordRequest){
        appUserService.changePassword(id, changePasswordRequest);
        return ResponseEntity.noContent().build();
    }
}
