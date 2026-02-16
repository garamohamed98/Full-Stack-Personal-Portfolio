package com.tnevents_pub.tn_events_pub.common.exception;

public class AppUserNotFoundException extends RuntimeException{
    public AppUserNotFoundException(String message){
        super(message);
    }
}
