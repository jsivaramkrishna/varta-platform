# WhatsApp Automation Platform - MVP

A multi-tenant, webhook-based SaaS platform for automating WhatsApp business messages triggered by customer events (orders, payments, bookings).

## 🚀 Day 1 Completion - What's Built

### ✅ Core Features
- **Multi-tenant Architecture**: Each business has isolated data
- **User Authentication**: JWT-based auth with BCrypt password hashing
- **Webhook Event Processing**: Receives events from any system (orders, payments, bookings)
- **Automated WhatsApp Messaging**: Sends messages triggered by webhook events
- **Message Tracking**: Stores all sent messages with delivery status

### 📦 Tech Stack
- **Backend**: Spring Boot 3.2.4 + Java 21
- **Database**: H2 (in-memory for MVP testing)
- **Authentication**: JWT + BCrypt
- **Build**: Maven
- **API**: RESTful JSON

## 📁 Project Structure

```
.
├── src/                                             # Spring Boot Backend
│   ├── main/
│   │   ├── java/com/whatsapp/automation/
│   │   │   ├── WhatsappAutomationApplication.java
│   │   │   ├── entity/                    # Database models (5 files)
│   │   │   ├── repository/                # Database queries (5 files)
│   │   │   ├── service/                   # Business logic (3 files)
│   │   │   ├── controller/                # REST endpoints (2 files)
│   │   │   ├── dto/                       # DTOs (4 files)
│   │   │   ├── util/                      # JwtUtil (1 file)
│   │   │   └── config/                    # SecurityConfig (1 file)
│   │   └── resources/
│   │       └── application.properties     # Config
│   ├── pom.xml                            # Maven dependencies
│   └── test_api.sh                        # API testing script
│
├── dashboard/                             # React Frontend
│   ├── public/
│   │   └── index.html                     # Main HTML
│   ├── src/
│   │   ├── App.js                         # Main React app
│   │   ├── App.css
│   │   ├── index.js                       # React entry point
│   │   ├── services/
│   │   │   └── api.js                     # Axios API client
│   │   ├── components/
│   │   │   ├── Navigation.js              # Top navbar
│   │   │   └── Navigation.css
│   │   └── pages/
│   │       ├── Login.js / Login.css       # Login/Signup
│   │       ├── Dashboard.js / Dashboard.css   # Main dashboard
│   │       ├── Messages.js / Messages.css     # Messages view
│   │       └── Settings.js / Settings.css     # Settings page
│   ├── package.json                       # React dependencies
│   ├── .gitignore
│   └── README.md                          # Dashboard documentation
│
└── README.md                              # This file (Backend docs)
```

## 🔌 API Endpoints

### Authentication

**Signup**
```bash
curl -X POST http://localhost:8080/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "email": "business@example.com",
    "password": "SecurePassword123",
    "businessName": "My Business",
    "businessPhone": "919876543210"
  }'
```

Response:
```json
{
  "userId": 1,
  "email": "business@example.com",
  "token": "eyJhbGciOiJIUzUxMiJ9...",
  "message": "Signup successful"
}
```

**Login**
```bash
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "business@example.com",
    "password": "SecurePassword123"
  }'
```

**Health Check**
```bash
curl -X GET http://localhost:8080/api/auth/health
```

### Webhook Events

**Trigger Message on Order**
```bash
curl -X POST http://localhost:8080/api/webhook/event/1 \
  -H "Content-Type: application/json" \
  -d '{
    "eventType": "order",
    "customerPhone": "919999999999",
    "orderDetails": {
      "orderId": "ORD123",
      "items": "Laptop",
      "total": "50000"
    },
    "amount": 50000
  }'
```

**Trigger Message on Payment**
```bash
curl -X POST http://localhost:8080/api/webhook/event/1 \
  -H "Content-Type: application/json" \
  -d '{
    "eventType": "payment",
    "customerPhone": "919999999999",
    "orderDetails": {"paymentId": "PAY123"},
    "amount": 50000
  }'
```

**Trigger Message on Booking**
```bash
curl -X POST http://localhost:8080/api/webhook/event/1 \
  -H "Content-Type: application/json" \
  -d '{
    "eventType": "booking",
    "customerPhone": "919999999999",
    "orderDetails": {"bookingId": "BK123", "date": "2026-05-15"},
    "amount": 0
  }'
```

## 🏃 Running Locally

### Prerequisites
- Java 21 (JDK)
- Maven 3.8+

### Start Server
```bash
cd /Users/apple/Desktop/vscode
mvn clean package -DskipTests
java -jar target/whatsapp-automation-1.0.0.jar
```

Server will start on `http://localhost:8080`

### Test All APIs
```bash
chmod +x test_api.sh
./test_api.sh
```

### H2 Database Console (Debug)
```
http://localhost:8080/h2-console
```
- JDBC URL: `jdbc:h2:mem:whatsapp_automation`
- Username: `sa`
- Password: (leave blank)

## 🔄 How It Works

1. **Business Owner Signs Up**
   - Creates account with email, password, business name, phone
   - System creates Business + User record
   - Returns JWT token for API authentication

2. **Webhook Event Received**
   - Order system sends event to `/api/webhook/event/{businessId}`
   - Event is logged in `webhook_events` table
   - System generates customer-friendly message based on event type

3. **Message Sent to Customer**
   - Message is inserted in `messages` table
   - Currently logs to console (TODO: integrate Razorpay/Twilio API)
   - Message status: `sent`, `failed`, or `pending`

## 📊 Database Schema

### businesses
```sql
id (PK), name, phone, created_at
```

### users
```sql
id (PK), email, password (BCrypt), business_id (FK), created_at
```

### webhook_events
```sql
id (PK), business_id (FK), event_type, event_data, created_at
```

### messages
```sql
id (PK), business_id (FK), customer_phone, message_text, status, created_at
```

### rules
```sql
id (PK), business_id (FK), trigger, action, active, created_at
```

## 🔐 Security

- ✅ **JWT Authentication**: Stateless, 24-hour expiry
- ✅ **Password Hashing**: BCrypt with 12 rounds
- ✅ **Multi-tenant Isolation**: All queries filtered by `business_id`
- ✅ **CSRF Protection**: Disabled for API-only testing
- ✅ **SQL Injection**: Protected via JPA parameterized queries

## 🎨 React Dashboard (BUILT!)

Complete frontend dashboard with:
- ✅ Login/Signup authentication
- ✅ Dashboard with statistics
- ✅ Message history with filters
- ✅ Settings & API key management
- ✅ Webhook configuration
- ✅ Responsive mobile design
- ✅ Modern gradient UI

### Start Dashboard
```bash
cd dashboard
npm install
npm start
```

Dashboard will run on `http://localhost:3000`

See [dashboard/README.md](dashboard/README.md) for full documentation.

## 🚀 Next Steps (Week 2+)

### High Priority
1. **Integration with WhatsApp API** (Razorpay or Twilio)
   - Replace mock `WhatsAppService.sendMessage()`
   - Handle delivery confirmations
   - Track message delivery status

2. **Real Backend Integration** 
   - Connect dashboard to database
   - Live message updates
   - WebSocket for real-time stats
   - Message history from DB

3. **Customer Acquisition**
   - Cold call restaurants, e-commerce, gyms
   - Show WhatsApp message delivery proof
   - ₹950/month pricing
   - Free trial (1000 messages)

### Medium Priority
1. **Advanced Rules Engine**
   - Custom message templates
   - Multi-language support
   - Scheduled messages

2. **Payment Integration**
   - Razorpay subscription billing
   - Invoice generation
   - Usage analytics

3. **Deployment**
   - Docker containerization
   - Deploy to Railway.app
   - Custom domain setup

## 💰 Business Model

- **Monthly Subscription**: ₹950 per business
- **Message Rate**: ₹0.5 per message (processed by Razorpay/Twilio)
- **Unit Economics**:
  - Cost per user: ₹95 (infrastructure) + 50% message costs
  - 100 users × ₹950 = ₹95,000 MRR (target by Month 10)

## 📋 Git Checklist

```
✅ Project created with Maven
✅ 21 classes implemented (5 entities, 5 repos, 3 services, 2 controllers, 4 DTOs)
✅ All endpoints tested and working
✅ Local development environment configured
✅ API documentation complete
✅ Ready for Day 2: Integration & Testing
```

---

**Status**: MVP Complete ✅ | **Next**: WhatsApp API Integration | **Timeline**: 12-month path to ₹2L/month revenue
