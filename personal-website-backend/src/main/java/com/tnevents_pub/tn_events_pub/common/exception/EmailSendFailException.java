package com.tnevents_pub.tn_events_pub.common.exception;

public class EmailSendFailException extends RuntimeException{
    public EmailSendFailException(String message){
        super(message);
    }
}
