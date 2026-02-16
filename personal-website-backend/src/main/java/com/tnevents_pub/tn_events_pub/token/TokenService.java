package com.tnevents_pub.tn_events_pub.token;

import com.tnevents_pub.tn_events_pub.app_user.entity.AppUser;
import com.tnevents_pub.tn_events_pub.common.exception.TokenNotFoundException;
import com.tnevents_pub.tn_events_pub.token.entity.Token;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.time.temporal.ChronoUnit;

@Service
@RequiredArgsConstructor
public class TokenService {

    private final TokenRepository tokenRepository;

    public void saveToken(AppUser appUser, String token){
        Token tokenToSave = Token.builder()
                .token(token)
                .appUser(appUser)
                .expiryDate(Instant.now().plus(7, ChronoUnit.DAYS))
                .build();
        tokenRepository.save(tokenToSave);
    }

    public Token findTokenByToken(String token){
        return tokenRepository.findByToken(token)
                .orElseThrow(()-> new TokenNotFoundException("Token not found"));
    }

    public void revokeToken(String token){
        Token tokenToRevoke = findTokenByToken(token);
        tokenToRevoke.setRevoked(true);
        tokenToRevoke.setUpdatedAt(Instant.now());
        tokenRepository.save(tokenToRevoke);
    }

    public boolean isTokenRevoked(String token){
        return findTokenByToken(token).isRevoked();
    }

}
