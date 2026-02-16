package com.tnevents_pub.tn_events_pub.contact_message;

import com.tnevents_pub.tn_events_pub.contact_message.dto.request.ContactMessageRequest;
import com.tnevents_pub.tn_events_pub.contact_message.dto.response.ContactMessageResponse;
import com.tnevents_pub.tn_events_pub.contact_message.dto.response.ContactMessageSummaryResponse;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.hibernate.validator.constraints.Range;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("api/contact_message")
@RequiredArgsConstructor
public class ContactMessageController {
    private final ContactMessageService contactMessageService;

    @PostMapping
    public ContactMessageResponse createContactMessage(@Valid  @RequestBody ContactMessageRequest contactMessageRequest){
        return contactMessageService.createContactMessage(contactMessageRequest);
    }

    @PreAuthorize("hasAuthority('ROLE_ADMIN')")
    @GetMapping
    public List<ContactMessageSummaryResponse> getContactMessage(){
        return contactMessageService.getContactMessageList();
    }

    @PreAuthorize("hasAuthority('ROLE_ADMIN')")
    @GetMapping("/{id}")
    public ResponseEntity<ContactMessageResponse> getContactMessageById(@PathVariable Long id){
        return ResponseEntity.ok(contactMessageService.getContactMessageById(id));
    }
}
