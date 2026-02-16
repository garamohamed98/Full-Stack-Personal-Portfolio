package com.tnevents_pub.tn_events_pub.notification;

import com.tnevents_pub.tn_events_pub.notification.entity.EmailConfig;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface EmailConfigRepository extends JpaRepository<EmailConfig,Long> {

    @Query("SELECT e FROM EmailConfig e ORDER BY e.id ASC")
    Optional<EmailConfig> findEmailConfig();

}
