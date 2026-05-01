# WhatsApp Automation Dashboard

A modern React-based web dashboard for managing the WhatsApp Automation platform. Business owners can view analytics, send test events, manage API keys, and track message delivery.

## 🚀 Features

- **User Authentication**: Login/Signup with JWT token storage
- **Dashboard**: Real-time statistics and event sending
- **Messages View**: Filter and view all sent WhatsApp messages
- **Settings**: API key management, webhook configuration, pricing info
- **Responsive Design**: Works on desktop, tablet, and mobile
- **Modern UI**: Gradient design with smooth animations

## 📦 Tech Stack

- **Framework**: React 18.2.0
- **Routing**: React Router v6
- **HTTP Client**: Axios
- **Styling**: CSS3 (Flexbox, Grid)
- **Build Tool**: Create React App

## 🛠️ Installation

### Prerequisites
- Node.js 14+ and npm
- React development environment

### Setup Steps

1. **Navigate to dashboard directory**
```bash
cd /Users/apple/Desktop/vscode/dashboard
```

2. **Install dependencies**
```bash
npm install
```

3. **Ensure backend is running**
```bash
# In another terminal
cd /Users/apple/Desktop/vscode
java -jar target/whatsapp-automation-1.0.0.jar
```

4. **Start the React development server**
```bash
npm start
```

The dashboard will open at `http://localhost:3000`

## 📱 Pages & Features

### 1. Login Page
- Sign up for new account
- Sign in with existing credentials
- Stores JWT token in localStorage
- Test credentials available

### 2. Dashboard
- **Statistics Cards**:
  - Total Messages Sent
  - Successful Deliveries
  - Failed Messages
  - Success Rate %

- **Send Test Event Form**:
  - Event Type: Order, Payment, Booking
  - Customer WhatsApp Phone
  - Event Details
  - Amount

### 3. Messages
- View all sent messages
- Filter by:
  - Status (All, Sent, Failed)
  - Event Type (Orders, Payments, Bookings)
- Display: Phone, Message, Status, Time sent
- Real-time status updates

### 4. Settings
- **Business Information**: Email, name, user ID
- **API Key**: Manage and copy API credentials
- **Webhook URL**: Integration endpoint
- **API Docs**: Example requests and formats
- **Pricing**: Display pricing tiers
- **Support**: Contact information

## 🔌 API Integration

The dashboard communicates with the Spring Boot backend via REST API:

```javascript
// Base URL
http://localhost:8080/api

// Endpoints
POST /auth/login           // User login
POST /auth/signup          // User registration
GET  /auth/health          // Health check
POST /webhook/event/{id}   // Send webhook event
```

## 🎨 UI Components

### Styled Components
- Login form with gradient background
- Navigation bar with mobile menu
- Statistics dashboard cards
- Message list with filtering
- Settings panels
- Copy-to-clipboard buttons

### Responsive Breakpoints
- Desktop: 1000px+
- Tablet: 768px - 999px
- Mobile: < 768px

## 📋 File Structure

```
dashboard/
├── public/
│   └── index.html              # Main HTML file
├── src/
│   ├── App.js                  # Main app component
│   ├── App.css
│   ├── index.js                # React entry point
│   ├── services/
│   │   └── api.js              # API client with axios
│   ├── components/
│   │   ├── Navigation.js        # Top navigation bar
│   │   └── Navigation.css
│   └── pages/
│       ├── Login.js            # Login/Signup page
│       ├── Login.css
│       ├── Dashboard.js        # Main dashboard
│       ├── Dashboard.css
│       ├── Messages.js         # Messages view
│       ├── Messages.css
│       ├── Settings.js         # Settings page
│       └── Settings.css
├── package.json
└── README.md
```

## 🔐 Authentication Flow

1. User enters credentials on login page
2. Sends POST request to `/api/auth/login`
3. Backend returns JWT token
4. Token stored in localStorage
5. Token included in all subsequent API requests
6. Token used to identify user and fetch their data

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

Creates optimized build in `build/` directory.

### Deploy to Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Deploy to Netlify
```bash
npm run build
# Upload build/ folder to Netlify
```

### Docker
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build
FROM node:18-alpine
RUN npm install -g serve
WORKDIR /app
COPY --from=0 /app/build ./build
CMD ["serve", "-s", "build"]
```

## 🌐 Environment Variables

Create `.env` file:
```
REACT_APP_API_BASE_URL=http://localhost:8080/api
```

## 💡 Development Tips

### Debug Mode
```bash
REACT_APP_DEBUG=true npm start
```

### Mock API Responses
Edit `src/services/api.js` to use mock data during development.

### Browser DevTools
- Install React Developer Tools extension
- Use Chrome DevTools for CSS debugging
- Check localStorage for token in Console

## 📊 Data Persistence

Currently uses localStorage:
- User session tokens
- Message statistics
- Filter preferences

In production, all data should be fetched from backend API.

## 🎯 Next Steps

1. **Backend Integration**: 
   - Connect to actual message database
   - Real-time message updates via WebSockets

2. **Analytics Dashboard**:
   - Charts and graphs (Chart.js / Recharts)
   - Message trends over time
   - Revenue analytics

3. **Advanced Features**:
   - Message template builder
   - Bulk message sending
   - Custom event types
   - Team management

4. **Performance**:
   - Implement pagination for messages
   - Lazy loading components
   - Code splitting with React.lazy

## 🤝 Contributing

1. Create a feature branch
2. Make your changes
3. Test thoroughly
4. Submit pull request

## 📝 License

MIT License

## 🆘 Support

For issues or questions:
1. Check the troubleshooting section
2. Review API documentation
3. Contact support@whatsapp-automation.com

---

**Status**: MVP Complete ✅ | **Backend**: Spring Boot Running | **Frontend**: React Dashboard Live
