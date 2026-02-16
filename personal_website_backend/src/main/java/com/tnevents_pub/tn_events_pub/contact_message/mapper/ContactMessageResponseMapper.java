package com.tnevents_pub.tn_events_pub.contact_message.mapper;

import com.tnevents_pub.tn_events_pub.contact_message.dto.response.ContactMessageResponse;
import com.tnevents_pub.tn_events_pub.contact_message.dto.response.ContactMessageSummaryResponse;
import com.tnevents_pub.tn_events_pub.contact_message.entity.ContactMessage;
import org.mapstruct.Mapper;

import java.util.List;

@Mapper(componentModel = "spring")
public interface ContactMessageResponseMapper {
    ContactMessageResponse toContactMessageResponse(ContactMessage contactMessage);

    List<ContactMessageSummaryResponse> toSummaryResponseList(List<ContactMessage> contactMessages);
}
