# Last-Mile Delivery Tracker - Full Stack Application

A comprehensive full-stack delivery management system built with Node.js/Express backend and React frontend.

## Project Overview

The Last-Mile Delivery Tracker is designed to streamline delivery operations with:
- **Order Management**: Create, track, and manage delivery orders
- **Auto-Assignment**: Intelligent agent assignment based on proximity and availability
- **Rate Calculation**: Dynamic pricing with volumetric weight and surcharges
- **Real-time Tracking**: Order status updates and timeline history
- **Multi-role Support**: Customers, delivery agents, and administrators

## Tech Stack

### Backend
- **Runtime**: Node.js (v18+)
- **Framework**: Express.js v4.18.2
- **Database**: PostgreSQL
- **Authentication**: JWT (jwt-simple)
- **Security**: bcryptjs for password hashing
- **Email**: Nodemailer
- **Validation**: Joi schema validation
- **Connection Pool**: pg (PostgreSQL client)

### Frontend
- **Framework**: React 18.2.0
- **Build Tool**: Vite
- **Routing**: React Router DOM v6
- **HTTP Client**: Axios
- **State Management**: React Context API
- **Styling**: CSS (custom stylesheets)

## Project Structure

```
Last Mile Delivery/
├── backend/
│   ├── config/
│   │   ├── constants.js          # Order statuses, roles, configurations
│   │   └── database.js           # PostgreSQL connection pool
│   ├── db/
│   │   └── schema.sql            # Database schema with all tables
│   ├── controllers/              # Request handlers
│   │   ├── auth.controller.js
│   │   ├── orders.controller.js
│   │   ├── zones.controller.js
│   │   ├── rates.controller.js
│   │   └── agents.controller.js
│   ├── models/                   # Database models
│   │   ├── User.js
│   │   ├── Order.js
│   │   ├── Zone.js
│   │   ├── RateCard.js
│   │   └── Agent.js
│   ├── services/                 # Business logic
│   │   ├── rate.calculation.service.js
│   │   ├── auto.assignment.service.js
│   │   ├── order.service.js
│   │   └── notification.service.js
│   ├── routes/                   # API endpoints
│   │   ├── auth.routes.js
│   │   ├── orders.routes.js
│   │   ├── zones.routes.js
│   │   ├── rates.routes.js
│   │   └── agents.routes.js
│   ├── middleware/               # Express middleware
│   │   ├── auth.middleware.js
│   │   └── error.middleware.js
│   ├── utils/                    # Utility functions
│   │   ├── logger.js             # Structured logging
│   │   ├── helpers.js            # Distance, weight calculations
│   │   └── validators.js         # Joi validation schemas
│   ├── server.js                 # Express app entry point
│   ├── package.json
│   ├── .env.example
│   └── README.md

└── frontend/
    ├── public/
    │   └── index.html            # HTML entry point
    ├── src/
    │   ├── components/           # Reusable React components
    │   │   ├── Navigation.jsx
    │   │   ├── AuthForm.jsx
    │   │   ├── OrderForm.jsx
    │   │   └── OrderCard.jsx
    │   ├── pages/                # Page-level components
    │   │   ├── LoginPage.jsx
    │   │   ├── RegisterPage.jsx
    │   │   ├── DashboardPage.jsx
    │   │   └── OrderDetailPage.jsx
    │   ├── services/             # API layer
    │   │   └── api.js            # Axios client with JWT interceptors
    │   ├── context/              # React Context
    │   │   └── AuthContext.jsx
    │   ├── styles/               # CSS stylesheets
    │   │   ├── global.css
    │   │   ├── navigation.css
    │   │   ├── auth-form.css
    │   │   ├── auth-page.css
    │   │   ├── order-form.css
    │   │   ├── order-card.css
    │   │   ├── dashboard.css
    │   │   └── order-detail.css
    │   ├── App.jsx               # Main app component
    │   └── main.jsx              # React entry point
    ├── vite.config.js            # Vite configuration
    ├── package.json
    ├── .env.local.example
    └── README.md
```

## Installation & Setup

### 1. Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Configure environment variables in .env
# REQUIRED: Database credentials, JWT secret
```

#### Backend Environment Variables
```
# Database
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=your_password
DB_NAME=last_mile_delivery

# JWT
JWT_SECRET=your_secret_key_here

# SMTP (Email notifications)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_email@gmail.com
SMTP_PASSWORD=your_app_password
SMTP_FROM=noreply@lastmiledelivery.com

# Server
PORT=3000
NODE_ENV=development

# Frontend
FRONTEND_URL=http://localhost:5173
```

#### Database Setup

1. **Create PostgreSQL Database**:
```bash
psql -U postgres
CREATE DATABASE last_mile_delivery;
```

2. **Run Schema**:
```bash
psql -U postgres -d last_mile_delivery -f db/schema.sql
```

#### Start Backend Server
```bash
npm run dev
# Server runs on http://localhost:3000
# Health check: http://localhost:3000/health
```

### 2. Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Create .env.local file
cp .env.local.example .env.local

# Configure API endpoint if different
# VITE_API_BASE_URL=http://localhost:3000/api
```

#### Start Frontend Dev Server
```bash
npm run dev
# App runs on http://localhost:5173
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile (protected)

### Orders
- `POST /api/orders` - Create order (customers only)
- `GET /api/orders` - List orders (filtered by role)
- `GET /api/orders/:orderId` - Get order details
- `PATCH /api/orders/:orderId/status` - Update order status

### Zones
- `POST /api/zones` - Create zone (admin only)
- `GET /api/zones` - List all zones
- `GET /api/zones/:zoneId` - Get zone details

### Rate Cards
- `POST /api/rates` - Create rate card (admin only)
- `GET /api/rates` - List rate cards
- `GET /api/rates/:rateId` - Get rate card details

### Agents
- `GET /api/agents/profile` - Get agent profile (agents only)
- `PATCH /api/agents/status` - Update agent status
- `PATCH /api/agents/location` - Update agent location

## Key Features

### 1. Rate Calculation Service
Automatically calculates delivery charges based on:
- Actual package weight
- Volumetric weight (L×B×H ÷ 5000)
- Billable weight (max of actual vs volumetric)
- Zone-to-zone rate cards
- COD surcharges
- Min/Max charge limits

### 2. Auto-Assignment Service
Intelligently assigns agents based on:
- Zone availability
- Agent proximity to delivery location (Haversine formula)
- Current load capacity
- Agent status (available/assigned/offline)
- Radius constraints (50km default)

### 3. Order Management
- Complete order lifecycle tracking
- Status history with audit trail
- Order creation with automatic zone detection
- Status-based notifications
- Payment type handling (Prepaid/COD)

### 4. Authentication & Authorization
- JWT-based authentication
- Role-based access control:
  - **Customer**: Create orders, view own orders
  - **Agent**: Accept deliveries, update location/status
  - **Admin**: Manage zones, rates, view all orders

### 5. Real-time Notifications
- Order confirmation emails
- Status update notifications
- Failed delivery alerts
- Rescheduling notifications

## Development

### Backend Development
```bash
cd backend
npm run dev
# Runs with nodemon for auto-restart on file changes
```

### Frontend Development
```bash
cd frontend
npm run dev
# Vite dev server with hot module replacement
```

### Building for Production

**Backend**: Node.js runs directly
```bash
cd backend
npm start
```

**Frontend**: Build for production
```bash
cd frontend
npm run build
# Output in dist/ folder
npm run preview
```

## Database Schema

### Tables
- **users**: User accounts with roles
- **zones**: Delivery zones with geographic boundaries
- **agents**: Delivery agents linked to zones
- **orders**: Delivery orders with pricing
- **rate_cards**: Zone-to-zone rate tables
- **order_history**: Immutable audit trail of order status changes
- **cod_surcharges**: Payment method surcharges

### Indexes
Performance indexes on:
- User email (unique)
- Agent status and zone
- Order customer, agent, status
- Rate card zones
- Order history for timeline queries

## Error Handling

### Backend
- Global error middleware catches all errors
- Structured logging with timestamps
- Validation errors with detailed messages
- HTTP status codes: 400 (validation), 401 (auth), 403 (forbidden), 404 (not found), 500 (server)

### Frontend
- Axios interceptor handles 401 → redirect to login
- Form validation feedback
- Error messages displayed to users
- Loading states for async operations

## Security Features

- **Password Hashing**: bcryptjs with 10 rounds
- **JWT Tokens**: Stateless authentication
- **Role-based Access**: Middleware checks on protected routes
- **CORS**: Configured for frontend origin
- **Input Validation**: Joi schemas on all inputs
- **SQL Injection Prevention**: Parameterized queries

## Testing

### Manual Testing Workflow

1. **Register Users**
   - Customer: customer@example.com
   - Agent: agent@example.com
   - Admin: admin@example.com

2. **Admin Tasks**
   - Create zones via POST /api/zones
   - Create rate cards via POST /api/rates

3. **Customer Flow**
   - Create order → Auto-assigned to nearest agent
   - View order details → See timeline
   - Receive email notifications

4. **Agent Flow**
   - Update status (Available → Assigned → Offline)
   - Update location → Affects auto-assignment
   - View assigned orders

## Troubleshooting

### Database Connection Error
- Ensure PostgreSQL is running: `sudo service postgresql start`
- Check credentials in `.env`
- Verify database exists: `psql -l`

### Port Already in Use
```bash
# Backend (3000)
lsof -i :3000 | kill -9 <PID>

# Frontend (5173)
lsof -i :5173 | kill -9 <PID>
```

### JWT Token Issues
- Ensure `JWT_SECRET` is set in backend `.env`
- Token must be in Authorization header: `Bearer <token>`
- Token expires based on implementation (set expiry if needed)

### CORS Errors
- Verify `FRONTEND_URL` in backend `.env`
- Ensure frontend calls backend via proxy or env variable

## Performance Optimization

- Database indexing on frequently queried fields
- Connection pooling with pg
- Axios request interceptor for token injection
- React Context for state management (avoids prop drilling)
- CSS scoped to components
- Lazy loading for components (implement in future)

## Future Enhancements

- Real-time notifications (WebSockets)
- Agent location tracking with Google Maps
- Payment gateway integration
- SMS notifications
- Admin dashboard with analytics
- Order filtering and search
- Delivery proofs (photo/signature)
- Customer ratings and reviews
- Machine learning for optimal route assignment
- Mobile app (React Native)

## License

This project is part of a college assignment. All rights reserved.

## Support

For issues or questions, contact the development team or refer to the API documentation in each controller file.

---

**Happy Delivering! 🚀**
