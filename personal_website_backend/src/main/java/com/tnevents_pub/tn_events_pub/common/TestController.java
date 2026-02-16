package com.tnevents_pub.tn_events_pub.common;


import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import javax.sql.DataSource;

@RestController
public class TestController {

    @Autowired
    private DataSource dataSource;

    @GetMapping("/api/test/db")
    public String testDatabase(){
        try{
            dataSource.getConnection().close();
            return "Database connection successful";
        }catch (Exception e){
            return "Database connection failed" + e.getMessage();
        }
    }
}
