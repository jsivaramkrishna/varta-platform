package com.varta.platform.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.util.Map;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class WebhookPayload {
    private String eventType;
    private String customerPhone;
    private Map<String, Object> orderDetails;
    private Double amount;
}
