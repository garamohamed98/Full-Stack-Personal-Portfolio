package com.tnevents_pub.tn_events_pub.token.entity;

import com.tnevents_pub.tn_events_pub.app_user.entity.AppUser;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.LastModifiedDate;
import org.springframework.data.jpa.domain.support.AuditingEntityListener;

import java.time.Instant;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Entity
@EntityListeners(AuditingEntityListener.class)
@Table(name = "token")
public class Token {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name="token",nullable = false, unique = true, length = 521)
    private String token;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name= "app_user_id", nullable = false)
    private AppUser appUser;

    @Column(name = "expiry_date",nullable = false)
    private Instant expiryDate;

    @Column(name = "revoked", nullable = false, insertable = false )
    private boolean revoked;

    @Column(name = "created_at", updatable = false, insertable = false)
    private Instant createdAt;

    @LastModifiedDate
    @Column(name = "updated_at", insertable = false)
    private Instant updatedAt;

}
