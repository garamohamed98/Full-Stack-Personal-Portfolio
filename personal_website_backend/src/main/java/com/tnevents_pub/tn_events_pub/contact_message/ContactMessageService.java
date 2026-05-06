package com.tnevents_pub.tn_events_pub.contact_message;

import com.tnevents_pub.tn_events_pub.common.exception.ContactMessageCreationFailedException;
import com.tnevents_pub.tn_events_pub.common.exception.ContactMessageNotFoundException;
import com.tnevents_pub.tn_events_pub.contact_message.dto.request.ContactMessageRequest;
import com.tnevents_pub.tn_events_pub.contact_message.dto.response.ContactMessageResponse;
import com.tnevents_pub.tn_events_pub.contact_message.dto.response.ContactMessageSummaryResponse;
import com.tnevents_pub.tn_events_pub.contact_message.entity.ContactMessage;
import com.tnevents_pub.tn_events_pub.contact_message.mapper.ContactMessageRequestMapper;
import com.tnevents_pub.tn_events_pub.contact_message.mapper.ContactMessageResponseMapper;
import com.tnevents_pub.tn_events_pub.notification.publishers.AdminNotificationEventPublisher;
import lombok.RequiredArgsConstructor;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
@RequiredArgsConstructor
public class ContactMessageService {

    private final ContactMessageRequestMapper contactMessageRequestMapper;
    private final ContactMessageRepository contactMessageRepository;
    private final ContactMessageResponseMapper contactMessageResponseMapper;
    private final AdminNotificationEventPublisher adminNotificationEventPublisher;
    private static final Logger logger = LoggerFactory.getLogger(ContactMessageService.class);

    public ContactMessageResponse createContactMessage(ContactMessageRequest contactMessageRequest){
        ContactMessage contactMessageToSave = contactMessageRequestMapper.toContactMessage(contactMessageRequest);
        try{
            ContactMessage contactMessageSaved = contactMessageRepository.save(contactMessageToSave);
            adminNotificationEventPublisher.publishContactMessageCreated(contactMessageSaved);
            return contactMessageResponseMapper.toContactMessageResponse(contactMessageSaved);
        }catch (Exception e) {
            logger.error("Failed to create contact message", e);
            throw new ContactMessageCreationFailedException("Failed to create contact message");
        }
    }

    public List<ContactMessageSummaryResponse> getContactMessageList(){
        List<ContactMessage> contactMessageList = contactMessageRepository.selectAllContactMessage();
        return contactMessageResponseMapper.toSummaryResponseList(contactMessageList);
    }

    public ContactMessageResponse getContactMessageById(Long id){
        ContactMessage contactMessage = contactMessageRepository.findById(id).orElseThrow(()->
                new ContactMessageNotFoundException("Contact message not found"));
        return contactMessageResponseMapper.toContactMessageResponse(contactMessage);
    }
}
