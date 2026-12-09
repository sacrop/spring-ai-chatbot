package com.springai.backend.controller;

import com.springai.backend.service.RateLimitService;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.ai.chat.model.ChatResponse;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.springai.backend.service.ChatService;

@RestController 
public class ChatController {
    
    private final ChatService chatService;
    private final RateLimitService rateLimitService;

    public ChatController(ChatService chatService, RateLimitService rateLimitService) {
        this.chatService = chatService;
      this.rateLimitService = rateLimitService;
    }

    @GetMapping("/ai/generate")
    public ResponseEntity<String> generateLimitedOutput(
            @RequestParam(value = "message", defaultValue = "Tell me a joke") String message,
            HttpServletRequest request
    ) {
        String clientIp = request.getRemoteAddr();
        if(rateLimitService.tryConsume(clientIp)){
            ChatResponse response = chatService.generateResponse(message);
            String responseMessage=response.getResult().getOutput().getText();
            return ResponseEntity.ok(responseMessage);
        }
        return ResponseEntity.status(HttpStatus.TOO_MANY_REQUESTS)
                .body("Rate limit exceeded. Try again later.");
    }

}
