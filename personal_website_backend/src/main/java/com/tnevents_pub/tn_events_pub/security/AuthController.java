package com.tnevents_pub.tn_events_pub.security;


import com.tnevents_pub.tn_events_pub.security.dto.request.AuthRequest;
import com.tnevents_pub.tn_events_pub.security.dto.response.AuthResponse;
import com.tnevents_pub.tn_events_pub.security.service.AuthService;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthService authService;

    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(@Valid @RequestBody AuthRequest authRequest, HttpServletResponse httpServletResponse){
        AuthResponse authResponse =authService.login(authRequest, httpServletResponse);
        return ResponseEntity.ok(authResponse);
    }

    @PostMapping("/refresh")
    public ResponseEntity<AuthResponse> refresh(HttpServletRequest httpServletRequest, HttpServletResponse httpServletResponse){
        AuthResponse authResponse = authService.refresh(httpServletRequest,httpServletResponse);
        return ResponseEntity.ok(authResponse);
    }
}
