# Complete Setup & Running Guide

## ⚡ Quick Start (2 Minutes)

### Terminal 1: Start Backend
```bash
cd /Users/apple/Desktop/vscode
java -jar target/whatsapp-automation-1.0.0.jar
```

Server runs on `http://localhost:8080`

### Terminal 2: Start Frontend
```bash
cd /Users/apple/Desktop/vscode/dashboard
npm start
```

Dashboard runs on `http://localhost:3000`

### Login
- Email: `test@example.com`
- Password: `password123`

---

## 🔧 Full Installation from Scratch

### Prerequisites
- Java 21 (JDK)
- Node.js 14+
- Maven 3.8+
- Git

### Step 1: Build Backend

```bash
cd /Users/apple/Desktop/vscode

# Clean and compile
mvn clean compile

# Build JAR
mvn clean package -DskipTests

# Run
java -jar target/whatsapp-automation-1.0.0.jar
```

**Expected Output:**
```
Tomcat started on port 8080
Started WhatsappAutomationApplication in 2.36 seconds
```

### Step 2: Setup Frontend

```bash
cd /Users/apple/Desktop/vscode/dashboard

# Install dependencies
npm install

# Start development server
npm start
```

**Expected Output:**
```
Compiled successfully!
You can now view dashboard in the browser.
Local: http://localhost:3000
```

---

## 📋 Project Structure Overview

### Backend (Spring Boot)
- **Language**: Java 21
- **Framework**: Spring Boot 3.2.4
- **Database**: H2 (in-memory for MVP)
- **Port**: 8080
- **Endpoints**: REST API at `/api/*`

### Frontend (React)
- **Language**: JavaScript/JSX
- **Framework**: React 18.2
- **Build**: Create React App
- **Port**: 3000
- **State Management**: React Hooks + localStorage

---

## 🧪 Testing APIs

### Option 1: Using curl

**Test Health Check**
```bash
curl -X GET http://localhost:8080/api/auth/health
```

**Signup**
```bash
curl -X POST http://localhost:8080/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@business.com",
    "password": "TestPass123",
    "businessName": "Test Business",
    "businessPhone": "919999999999"
  }'
```

**Login**
```bash
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@business.com",
    "password": "TestPass123"
  }'
```

**Send Webhook Event**
```bash
curl -X POST http://localhost:8080/api/webhook/event/1 \
  -H "Content-Type: application/json" \
  -d '{
    "eventType": "order",
    "customerPhone": "919999999999",
    "orderDetails": {
      "orderId": "ORD001",
      "items": "Product"
    },
    "amount": 1000
  }'
```

### Option 2: Using test script

```bash
cd /Users/apple/Desktop/vscode
chmod +x test_api.sh
./test_api.sh
```

### Option 3: Using UI Dashboard

1. Open http://localhost:3000
2. Click "Sign Up"
3. Fill in credentials
4. Use Dashboard to send events

---

## 🛑 Troubleshooting

### Backend Won't Start

**Error**: Port 8080 already in use
```bash
# Find process using port 8080
lsof -i :8080

# Kill it
kill -9 <PID>

# Or use different port
export SERVER_PORT=8081
java -jar target/whatsapp-automation-1.0.0.jar
```

**Error**: Database connection failed
- Check H2 console at `http://localhost:8080/h2-console`
- Credentials: username=`sa`, password=(empty)

### Frontend Issues

**Error**: npm not found
```bash
# Install Node.js from https://nodejs.org/
node --version  # Should show v14+
npm --version   # Should show 6+
```

**Error**: Port 3000 already in use
```bash
# Change port
PORT=3001 npm start
```

**Error**: Module not found
```bash
cd dashboard
rm -rf node_modules package-lock.json
npm install
```

---

## 📊 Database

### H2 Console (In-Memory)

Access at: `http://localhost:8080/h2-console`

```
JDBC URL: jdbc:h2:mem:whatsapp_automation
Username: sa
Password: (empty)
```

### Query Examples

```sql
-- View all businesses
SELECT * FROM businesses;

-- View all users
SELECT * FROM users;

-- View all messages
SELECT * FROM messages;

-- View webhook events
SELECT * FROM webhook_events;
```

---

## 🚀 Deployment

### Deploy Backend to Railway.app

1. Create GitHub repository
2. Push code to GitHub
3. Connect Railway.app to GitHub
4. Select this repository
5. Set environment variables
6. Deploy

### Deploy Frontend to Vercel

1. Push `dashboard/` to GitHub
2. Connect Vercel to GitHub
3. Deploy automatically

---

## 🔐 Environment Variables

### Backend (application.properties)
```properties
server.port=8080
spring.datasource.url=jdbc:h2:mem:whatsapp_automation
jwt.secret=your-secret-key-32-chars-minimum
jwt.expiration=86400000
```

### Frontend (.env)
```
REACT_APP_API_BASE_URL=http://localhost:8080/api
```

---

## 📈 Performance Tips

### Backend
- Use connection pooling (HikariCP)
- Index frequently queried columns
- Implement caching for repeat queries

### Frontend
- Code splitting with React.lazy
- Lazy load images
- Minimize bundle size
- Use React DevTools Profiler

---

## 🔄 Development Workflow

### Making Changes

**Backend**
```bash
# Edit Java file
cd /Users/apple/Desktop/vscode
mvn clean compile
mvn package -DskipTests
java -jar target/whatsapp-automation-1.0.0.jar
```

**Frontend**
```bash
# Edit React file
cd dashboard
# Changes auto-reload on save
# Check http://localhost:3000 for updates
```

---

## 📚 Important Files

| File | Purpose |
|------|---------|
| `pom.xml` | Maven dependencies & build config |
| `application.properties` | Spring Boot config |
| `SecurityConfig.java` | JWT & auth setup |
| `JwtUtil.java` | Token generation/validation |
| `package.json` | React dependencies |
| `api.js` | Axios API client |

---

## ✅ Verification Checklist

- [ ] Java 21 installed: `java -version`
- [ ] Maven installed: `mvn --version`
- [ ] Node.js installed: `node --version`
- [ ] Backend builds: `mvn clean package`
- [ ] Backend starts: `java -jar target/...jar`
- [ ] Health endpoint works: `curl http://localhost:8080/api/auth/health`
- [ ] Frontend installs: `npm install`
- [ ] Frontend starts: `npm start`
- [ ] Can login to dashboard
- [ ] Can send webhook event
- [ ] Message appears in console

---

## 🎯 Next Steps

1. **Integrate WhatsApp API**: Replace mock sendMessage()
2. **Real Database**: Migrate from H2 to PostgreSQL
3. **Deploy**: Push to Railway.app + Vercel
4. **Customer Onboarding**: Start cold-calling businesses
5. **Iterate**: Add features based on customer feedback

---

**Questions?** Check the main [README.md](README.md) or [dashboard/README.md](dashboard/README.md)
