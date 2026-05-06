package com.tnevents_pub.tn_events_pub.contact_message;

import com.tnevents_pub.tn_events_pub.contact_message.entity.ContactMessage;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;

public interface ContactMessageRepository extends JpaRepository<ContactMessage,Long> {

    @Query("SELECT c FROM ContactMessage c")
    List<ContactMessage> selectAllContactMessage();
}
