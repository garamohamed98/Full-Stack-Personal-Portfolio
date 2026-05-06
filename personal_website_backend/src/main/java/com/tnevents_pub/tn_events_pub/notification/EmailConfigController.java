package com.tnevents_pub.tn_events_pub.notification;

import com.tnevents_pub.tn_events_pub.notification.dto.request.ChangeAppPasswordRequest;
import com.tnevents_pub.tn_events_pub.notification.dto.request.ChangeEmailRequest;
import com.tnevents_pub.tn_events_pub.notification.dto.response.AppPasswordResponse;
import com.tnevents_pub.tn_events_pub.notification.dto.response.EmailResponse;
import com.tnevents_pub.tn_events_pub.notification.service.EmailConfigService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("api/email_config")
@RequiredArgsConstructor
public class EmailConfigController {
    private final EmailConfigService emailConfigService;

    @PatchMapping("/email")
    public ResponseEntity<EmailResponse> changeEmailConfig(@Valid @RequestBody ChangeEmailRequest changeEmailRequest){
        return ResponseEntity.ok(emailConfigService.changeEmail(changeEmailRequest));
    }

    @GetMapping("/email")
    public ResponseEntity<EmailResponse> getEmail(){
        return ResponseEntity.ok(emailConfigService.getEmail());
    }

    @PatchMapping("/app_password")
    public ResponseEntity<AppPasswordResponse> changeAppPassword(@Valid @RequestBody ChangeAppPasswordRequest changeAppPasswordRequest){
        return ResponseEntity.ok(emailConfigService.changeAppPassword(changeAppPasswordRequest));
    }

    @GetMapping("/app_password")
    public ResponseEntity<AppPasswordResponse> getAppPassword(){
        return ResponseEntity.ok(emailConfigService.getAppPassword());
    }
}
