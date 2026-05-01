#!/bin/bash

# WhatsApp Automation Platform - API Test Script
# This script tests all available endpoints

BASE_URL="http://localhost:8080"

echo "======================================"
echo "WhatsApp Automation API Tests"
echo "======================================"
echo ""

# 1. Health Check
echo "1️⃣  Testing Health Check..."
curl -X GET "$BASE_URL/api/auth/health"
echo ""
echo ""

# 2. Signup
echo "2️⃣  Testing Signup..."
SIGNUP_RESPONSE=$(curl -s -X POST "$BASE_URL/api/auth/signup" \
  -H "Content-Type: application/json" \
  -d '{
    "email": "business1@example.com",
    "password": "SecurePass123!",
    "businessName": "My Coffee Shop",
    "businessPhone": "919876543210"
  }')

echo "$SIGNUP_RESPONSE" | jq .
TOKEN=$(echo "$SIGNUP_RESPONSE" | jq -r '.token')
USER_ID=$(echo "$SIGNUP_RESPONSE" | jq -r '.userId')
echo "✅ Token: $TOKEN"
echo "✅ User ID: $USER_ID"
echo ""

# 3. Login
echo "3️⃣  Testing Login..."
LOGIN_RESPONSE=$(curl -s -X POST "$BASE_URL/api/auth/login" \
  -H "Content-Type: application/json" \
  -d '{
    "email": "business1@example.com",
    "password": "SecurePass123!"
  }')

echo "$LOGIN_RESPONSE" | jq .
echo ""

# 4. Webhook - Order Event
echo "4️⃣  Testing Webhook - Order Event..."
curl -s -X POST "$BASE_URL/api/webhook/event/$USER_ID" \
  -H "Content-Type: application/json" \
  -d '{
    "eventType": "order",
    "customerPhone": "919999999999",
    "orderDetails": {
      "orderId": "ORD001",
      "items": "Espresso, Cappuccino",
      "table": "5"
    },
    "amount": 350
  }' | jq .
echo ""

# 5. Webhook - Payment Event
echo "5️⃣  Testing Webhook - Payment Event..."
curl -s -X POST "$BASE_URL/api/webhook/event/$USER_ID" \
  -H "Content-Type: application/json" \
  -d '{
    "eventType": "payment",
    "customerPhone": "919999999999",
    "orderDetails": {
      "paymentId": "PAY001",
      "method": "UPI"
    },
    "amount": 350
  }' | jq .
echo ""

# 6. Webhook - Booking Event
echo "6️⃣  Testing Webhook - Booking Event..."
curl -s -X POST "$BASE_URL/api/webhook/event/$USER_ID" \
  -H "Content-Type: application/json" \
  -d '{
    "eventType": "booking",
    "customerPhone": "919999999999",
    "orderDetails": {
      "bookingId": "BK001",
      "date": "2026-05-15",
      "time": "14:00",
      "guests": "4"
    },
    "amount": 0
  }' | jq .
echo ""

echo "======================================"
echo "✅ All tests completed!"
echo "======================================"
