package com.pulsecity;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.scheduling.annotation.EnableScheduling;

@SpringBootApplication
@EnableScheduling
public class PulseCityApplication {
    public static void main(String[] args) {
        SpringApplication.run(PulseCityApplication.class, args);
    }
}
