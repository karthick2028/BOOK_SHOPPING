package com.friendtraining.dayonetwo.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class WelcomeController {

    @GetMapping("/")
    public String welcome() {
        return "Welcome! Your Spring Boot Day 1 & Day 2 practice app is running.";
    }

    @GetMapping("/greeting")
    public String greeting() {
        return "Greetings from your Spring Boot training project!";
    }

    @GetMapping("/training-info")
    public String trainingInfo() {
        return "This application is a starter project for Day 1 and Day 2 training.";
    }
}
