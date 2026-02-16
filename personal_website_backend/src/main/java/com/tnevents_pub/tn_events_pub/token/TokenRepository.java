package com.tnevents_pub.tn_events_pub.token;

import com.tnevents_pub.tn_events_pub.token.entity.Token;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.Optional;


public interface TokenRepository extends JpaRepository<Token, Long> {

    @Query("SELECT t FROM Token t WHERE t.token = :token")
    Optional<Token> findByToken(String token);
}
