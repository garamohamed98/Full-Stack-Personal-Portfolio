package com.tnevents_pub.tn_events_pub.security.service;

import com.tnevents_pub.tn_events_pub.common.exception.TokenNotFoundException;
import com.tnevents_pub.tn_events_pub.token.TokenService;
import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.security.core.Authentication;
import org.springframework.security.web.authentication.logout.LogoutHandler;
import org.springframework.stereotype.Service;

import java.util.Arrays;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class LogoutService implements LogoutHandler {

    private static final Logger logger = LoggerFactory.getLogger(LogoutService.class);

    private final TokenService tokenService;

    @Override
    public void logout(HttpServletRequest request, HttpServletResponse response, Authentication authentication) {
        try {
            Optional<String> refreshTokenOptional =  Arrays.stream(Optional.ofNullable(request.getCookies()).orElse(new Cookie[0]))
                    .filter(c -> "refreshToken".equals(c.getName()))
                    .findFirst()
                    .map(Cookie::getValue);

            refreshTokenOptional.ifPresent(refreshToken->{
                if(!tokenService.isTokenRevoked(refreshToken)){
                    tokenService.revokeToken(refreshToken);
                }else{
                    logger.debug("Token is already revoked");
                }
            });
        }catch (TokenNotFoundException e){
            logger.error("Revoke token fails: {}", e.getMessage());
        }catch (Exception e){
            logger.error("Unknowing exception occurred: {}",e.getMessage());
        }

    }
}
