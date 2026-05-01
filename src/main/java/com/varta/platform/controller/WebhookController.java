package com.varta.platform.controller;

import com.varta.platform.dto.WebhookPayload;
import com.varta.platform.service.WebhookService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/webhook")
public class WebhookController {
    
    @Autowired
    private WebhookService webhookService;
    
    @PostMapping("/event/{businessId}")
    public ResponseEntity<Map<String, Object>> receiveWebhook(
            @PathVariable Long businessId,
            @RequestBody WebhookPayload payload) {
        try {
            webhookService.processWebhook(businessId, payload);
            
            Map<String, Object> response = new HashMap<>();
            response.put("status", "success");
            response.put("message", "Webhook processed successfully");
            response.put("businessId", businessId);
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, Object> errorResponse = new HashMap<>();
            errorResponse.put("status", "error");
            errorResponse.put("message", e.getMessage());
            
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(errorResponse);
        }
    }
}
