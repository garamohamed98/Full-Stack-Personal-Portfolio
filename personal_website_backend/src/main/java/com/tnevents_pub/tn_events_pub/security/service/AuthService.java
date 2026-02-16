package com.tnevents_pub.tn_events_pub.security.service;

import com.tnevents_pub.tn_events_pub.app_user.entity.AppUser;
import com.tnevents_pub.tn_events_pub.app_user.AppUserService;
import com.tnevents_pub.tn_events_pub.security.JwtUtil;
import com.tnevents_pub.tn_events_pub.security.dto.request.AuthRequest;
import com.tnevents_pub.tn_events_pub.security.dto.response.AuthResponse;
import com.tnevents_pub.tn_events_pub.token.TokenService;
import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.CredentialsExpiredException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Service;

import java.util.Arrays;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class AuthService {

    private static final Logger logger = LoggerFactory.getLogger(AuthService.class);
    private final AuthenticationManager authenticationManager;
    private final CustomUserDetailService customUserDetailService;
    private final JwtUtil jwtUtil;
    private final TokenService tokenService;
    private final AppUserService appUserService;

    public AuthResponse login(AuthRequest authRequest, HttpServletResponse httpServletResponse){
        authenticationManager
                .authenticate(new UsernamePasswordAuthenticationToken(
                        authRequest.username()
                        , authRequest.password()
                        ));
        final UserDetails userDetails = customUserDetailService.loadUserByUsername(authRequest.username());

        final String accessToken = jwtUtil.generateAccessToken(userDetails);
        final String refreshToken = jwtUtil.generateRefreshToken(userDetails);

        final AppUser appUser = appUserService.getUserByUsername(userDetails.getUsername());

        tokenService.saveToken(appUser,refreshToken);

        Cookie cookie = new Cookie("refreshToken", refreshToken);
        cookie.setHttpOnly(true);
        cookie.setSecure(true);
        cookie.setPath("/");
        cookie.setMaxAge(7* 24 * 60 * 60);
        httpServletResponse.addCookie(cookie);


        return new AuthResponse(accessToken);
    }

    public AuthResponse refresh(HttpServletRequest httpServletRequest, HttpServletResponse httpServletResponse){
        String refreshToken = Arrays.stream(Optional.ofNullable(httpServletRequest.getCookies()).orElse(new Cookie[0]))
                .filter(c -> "refreshToken".equals(c.getName()))
                .findFirst()
                .map(Cookie::getValue)
                .orElse(null);
        String username = null;

        if(refreshToken != null ){
            try {
                username = jwtUtil.extractUsernameFromRefresh(refreshToken);
            }catch (Exception e){
                logger.error("Refresh token extraction failed");
            }
        }

        if(username!= null){
            UserDetails userDetails = this.customUserDetailService.loadUserByUsername(username);

            if (jwtUtil.validateRefreshToken(refreshToken,userDetails) && !tokenService.isTokenRevoked(refreshToken)){
                String newAccessToken = jwtUtil.generateAccessToken(userDetails);
                String newRefreshToken = jwtUtil.generateRefreshToken(userDetails);
                tokenService.revokeToken(refreshToken);
                AppUser appUser = appUserService.getUserByUsername(userDetails.getUsername());
                tokenService.saveToken(appUser,newRefreshToken);

                Cookie cookie = new Cookie("refreshToken", newRefreshToken);
                cookie.setHttpOnly(true);
                cookie.setSecure(true);
                cookie.setPath("/");
                cookie.setMaxAge(7* 24 * 60 * 60);
                httpServletResponse.addCookie(cookie);

                return new AuthResponse(newAccessToken);
            }
        }
        throw new CredentialsExpiredException("Expired or invalid refresh token");
    }
}
