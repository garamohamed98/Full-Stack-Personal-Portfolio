package com.tnevents_pub.tn_events_pub.security;


import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Component;

import java.security.Key;
import java.util.Date;
import java.util.HashMap;
import java.util.Map;
import java.util.function.Function;

@Component
public class JwtUtil {

    @Value("${jwt.access.secret}")
    private String ACCESS_SECRET_KEY ;

    @Value("${jwt.access.expiration}")
    private Long ACCESS_EXPIRATION;

    @Value("${jwt.refresh.secret}")
    private String REFRESH_SECRET_KEY;

    @Value("${jwt.refresh.expiration}")
    private Long REFRESH_EXPIRATION;

    private enum TokenType{
        ACCESS,REFRESH
    }

    private Key getAccessSigningKey(){
        return Keys.hmacShaKeyFor(ACCESS_SECRET_KEY.getBytes());
    }
    private Key getRefreshSigningKey(){
        return Keys.hmacShaKeyFor(REFRESH_SECRET_KEY.getBytes());
    }

    public String extractUsernameFromAccess(String token){
        return extractClaimFromAccess(token, Claims::getSubject);
    }

    public String extractUsernameFromRefresh(String token){
        return extractClaimFromRefresh(token, Claims::getSubject);
    }

    public Date extractExpirationFromAccess(String token){
        return extractClaimFromAccess(token, Claims::getExpiration);
    }

    public Date extractExpirationFromRefresh(String token){
        return extractClaimFromRefresh(token, Claims::getExpiration);
    }

    public <T> T extractClaimFromAccess(String token, Function<Claims, T> claimsResolver){
        final Claims claims = extractAllClaims(token,TokenType.ACCESS);
        return claimsResolver.apply(claims);
    }

    public <T> T extractClaimFromRefresh(String token, Function<Claims, T> claimsResolver){
        final Claims claims = extractAllClaims(token,TokenType.REFRESH);
        return claimsResolver.apply(claims);
    }

    private Claims extractAllClaims(String token, TokenType tokenType){
        Key signingKey = tokenType.equals(TokenType.ACCESS)? getAccessSigningKey() : getRefreshSigningKey();
        return Jwts.parserBuilder()
                .setSigningKey(signingKey)
                .build()
                .parseClaimsJws(token)
                .getBody();
    }

    public Boolean isAccessTokenExpired(String token){
        return extractExpirationFromAccess(token).before(new Date());
    }

    public Boolean isRefreshTokenExpired(String token){
        return extractExpirationFromRefresh(token).before(new Date());
    }

    public String generateAccessToken(UserDetails userDetails){
        Map<String, Object> claims = new HashMap<>();
        return createToken(claims,userDetails.getUsername(),ACCESS_EXPIRATION,getAccessSigningKey());
    }

    public String generateRefreshToken(UserDetails userDetails){
        return createToken(new HashMap<>(),userDetails.getUsername(),REFRESH_EXPIRATION, getRefreshSigningKey());
    }

    private String createToken(Map<String, Object> claims, String subject,Long expiration, Key signingKey){
        return Jwts.builder()
                .setClaims(claims)
                .setSubject(subject)
                .setIssuedAt(new Date(System.currentTimeMillis()))
                .setExpiration(new Date(System.currentTimeMillis() + expiration))
                .signWith(signingKey)
                .compact();
    }

    public Boolean validateAccessToken(String token, UserDetails userDetails){
        final String username = extractUsernameFromAccess(token);
        return (username.equals(userDetails.getUsername()) && !isAccessTokenExpired(token));
    }

    public Boolean validateRefreshToken(String token, UserDetails userDetails){
        final String username = extractUsernameFromRefresh(token);
        return (username.equals(userDetails.getUsername()) && !isAccessTokenExpired(token));
    }
}
