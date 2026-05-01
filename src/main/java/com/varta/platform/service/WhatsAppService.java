package com.varta.platform.service;

import com.varta.platform.entity.Message;
import com.varta.platform.repository.MessageRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class WhatsAppService {
    
    @Autowired
    private MessageRepository messageRepository;
    
    public Boolean sendMessage(Long businessId, String customerPhone, String messageText) {
        try {
            // Save message to database
            Message message = new Message();
            message.setBusinessId(businessId);
            message.setCustomerPhone(customerPhone);
            message.setMessageText(messageText);
            message.setStatus("sent");
            messageRepository.save(message);
            
            // TODO: Integrate with actual WhatsApp API (Razorpay or Twilio)
            System.out.println("WhatsApp Message Sent:");
            System.out.println("  To: " + customerPhone);
            System.out.println("  Message: " + messageText);
            
            return true;
        } catch (Exception e) {
            System.err.println("Error sending WhatsApp message: " + e.getMessage());
            Message message = new Message();
            message.setBusinessId(businessId);
            message.setCustomerPhone(customerPhone);
            message.setMessageText(messageText);
            message.setStatus("failed");
            messageRepository.save(message);
            return false;
        }
    }
}
