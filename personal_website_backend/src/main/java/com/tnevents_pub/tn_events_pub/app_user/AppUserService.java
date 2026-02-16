package com.tnevents_pub.tn_events_pub.app_user;

import com.tnevents_pub.tn_events_pub.app_user.dto.request.ChangePasswordRequest;
import com.tnevents_pub.tn_events_pub.app_user.dto.request.PartialAppUserRequest;
import com.tnevents_pub.tn_events_pub.app_user.dto.response.AppUserResponse;
import com.tnevents_pub.tn_events_pub.app_user.dto.response.AppUserSummaryResponse;
import com.tnevents_pub.tn_events_pub.app_user.entity.AppUser;
import com.tnevents_pub.tn_events_pub.app_user.mapper.AppUserResponseMapper;
import com.tnevents_pub.tn_events_pub.common.exception.AppUserNotFoundException;
import com.tnevents_pub.tn_events_pub.common.exception.PasswordMismatchException;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class AppUserService  {

    private final AppUserRepository appUserRepository;
    private final PasswordEncoder passwordEncoder;
    private final AppUserResponseMapper appUserResponseMapper;


    public List<AppUserSummaryResponse> getAllUsersSummary(){
        return appUserResponseMapper
                .toSummaryList(appUserRepository.selectAllUsers());
    }

    public AppUser getUserByUsername(String username){
        return appUserRepository.findByUsername(username)
                .orElseThrow(()->new AppUserNotFoundException("User not found"));
    }

    public AppUser getUserById(Long id){
        return  appUserRepository.findById(id)
                .orElseThrow(()-> new AppUserNotFoundException("User not found"));
    }



    public AppUserResponse partialChangeAppUser(Long id, PartialAppUserRequest partialAppUserRequest){
        AppUser appUserToChange = getUserById(id);
        if(partialAppUserRequest.username() != null){
            appUserToChange.setUsername(partialAppUserRequest.username());
        }
        if (partialAppUserRequest.email() != null){
            appUserToChange.setEmail(partialAppUserRequest.email());
        }
        if (partialAppUserRequest.role()!= null){
            appUserToChange.setRole(partialAppUserRequest.role());
        }

        AppUser appUserChanged = appUserRepository.save(appUserToChange);
        return appUserResponseMapper.toAppUserResponse(appUserChanged);
    }

    public void changePassword(Long id, ChangePasswordRequest changePasswordRequest){
        if(changePasswordRequest.currentPassword() == null || changePasswordRequest.newPassword() == null || changePasswordRequest.confirmPassword() == null){
            throw new IllegalArgumentException("All password field are required");
        }
        AppUser appUserToChange = getUserById(id);

        if(!passwordEncoder.matches(changePasswordRequest.currentPassword(),appUserToChange.getPassword())){
            throw new BadCredentialsException("Current password is incorrect");
        }
        if(!changePasswordRequest.newPassword().equals(changePasswordRequest.confirmPassword())){
            throw new PasswordMismatchException("New password and confirmation do not match");
        }
        String encodedPassword = passwordEncoder.encode(changePasswordRequest.newPassword());
        appUserToChange.setPassword(encodedPassword);
        appUserRepository.save(appUserToChange);
    }

    public List<String> getAllUserEmails(){
        return appUserRepository.selectAllUsersEmails();
    }
}
