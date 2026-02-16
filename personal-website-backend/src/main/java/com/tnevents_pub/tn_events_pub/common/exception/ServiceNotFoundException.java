package com.tnevents_pub.tn_events_pub.common.exception;

public class ServiceNotFoundException extends RuntimeException{
    public ServiceNotFoundException(String message){
        super(message);
    }
}
