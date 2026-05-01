package com.varta.platform.service;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.varta.platform.dto.WebhookPayload;
import com.varta.platform.entity.WebhookEvent;
import com.varta.platform.repository.WebhookEventRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class WebhookService {
    
    @Autowired
    private WebhookEventRepository webhookEventRepository;
    
    @Autowired
    private WhatsAppService whatsAppService;
    
    private final ObjectMapper objectMapper = new ObjectMapper();
    
    public void processWebhook(Long businessId, WebhookPayload payload) {
        try {
            // Save webhook event
            WebhookEvent event = new WebhookEvent();
            event.setBusinessId(businessId);
            event.setEventType(payload.getEventType());
            event.setEventData(objectMapper.writeValueAsString(payload));
            webhookEventRepository.save(event);
            
            // Build message based on event type
            String message = buildMessage(payload);
            
            // Send WhatsApp message
            whatsAppService.sendMessage(businessId, payload.getCustomerPhone(), message);
            
        } catch (Exception e) {
            System.err.println("Error processing webhook: " + e.getMessage());
            throw new RuntimeException("Webhook processing failed", e);
        }
    }
    
    private String buildMessage(WebhookPayload payload) {
        StringBuilder message = new StringBuilder();
        
        if ("order".equals(payload.getEventType())) {
            message.append("Thank you for your order! ");
            message.append("Order details: ").append(payload.getOrderDetails());
            message.append(" Amount: ₹").append(payload.getAmount());
        } else if ("payment".equals(payload.getEventType())) {
            message.append("Payment received! ");
            message.append("Amount: ₹").append(payload.getAmount());
        } else if ("booking".equals(payload.getEventType())) {
            message.append("Booking confirmed! ");
            message.append("Details: ").append(payload.getOrderDetails());
        } else {
            message.append("Event: ").append(payload.getEventType());
        }
        
        return message.toString();
    }
}
