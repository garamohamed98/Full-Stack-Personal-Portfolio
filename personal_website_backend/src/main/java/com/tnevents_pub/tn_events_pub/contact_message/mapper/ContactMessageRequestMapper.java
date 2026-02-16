package com.tnevents_pub.tn_events_pub.contact_message.mapper;

import com.tnevents_pub.tn_events_pub.contact_message.dto.request.ContactMessageRequest;
import com.tnevents_pub.tn_events_pub.contact_message.entity.ContactMessage;
import org.mapstruct.Mapper;

@Mapper(componentModel = "spring")
public interface ContactMessageRequestMapper {
    ContactMessage toContactMessage(ContactMessageRequest contactMessageRequest);
}
