package com.tnevents_pub.tn_events_pub.common.exception;

import org.springframework.dao.DataAccessException;

public class DatabaseOperationException extends DataAccessException {
    public DatabaseOperationException(String message){
        super(message);
    }
}
