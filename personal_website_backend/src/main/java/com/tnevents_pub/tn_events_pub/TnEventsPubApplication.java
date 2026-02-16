package com.tnevents_pub.tn_events_pub;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.scheduling.annotation.EnableAsync;

@SpringBootApplication
@EnableAsync
public class TnEventsPubApplication {

	public static void main(String[] args) {
		SpringApplication.run(TnEventsPubApplication.class, args);
	}

}
