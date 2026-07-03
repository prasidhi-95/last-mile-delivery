# Backend Setup & Quick Start Guide

## Prerequisites
- Node.js v18+
- PostgreSQL 12+
- npm

## Quick Setup (5 minutes)

### 1. Database Setup
```bash
# Create PostgreSQL database
psql -U postgres -c "CREATE DATABASE last_mile_delivery;"

# Import schema
psql -U postgres -d last_mile_delivery -f backend/db/schema.sql
```

### 2. Environment Configuration
```bash
cd backend
cp .env.example .env
```

Edit `.env` with your credentials:
```
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=your_password
DB_NAME=last_mile_delivery
JWT_SECRET=your_super_secret_key_12345
PORT=3000
FRONTEND_URL=http://localhost:5173
```

### 3. Install & Run
```bash
npm install
npm run dev
```

Backend will start on http://localhost:3000

## API Testing

### 1. Register Admin User
```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Admin User",
    "email": "admin@example.com",
    "password": "password123",
    "phone": "9876543210",
    "role": "admin"
  }'
```

### 2. Login
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@example.com",
    "password": "password123"
  }'
```

Response will contain JWT token - save it for next requests.

### 3. Create Zone
```bash
curl -X POST http://localhost:3000/api/zones \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{
    "name": "Zone A",
    "description": "Downtown area",
    "boundaries": {
      "minLat": 40.7000,
      "maxLat": 40.7500,
      "minLong": -74.0100,
      "maxLong": -73.9500
    }
  }'
```

Save the zone ID from response.

### 4. Create Rate Card
```bash
curl -X POST http://localhost:3000/api/rates \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{
    "fromZoneId": "ZONE_ID",
    "toZoneId": "ZONE_ID",
    "orderType": "B2C",
    "ratePerKg": 50,
    "minCharge": 100,
    "maxCharge": 1000
  }'
```

### 5. Create Customer User
```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Customer",
    "email": "customer@example.com",
    "password": "password123",
    "phone": "9876543211",
    "role": "customer"
  }'
```

### 6. Create Delivery Agent
```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Delivery Agent",
    "email": "agent@example.com",
    "password": "password123",
    "phone": "9876543212",
    "role": "agent",
    "zoneId": "ZONE_ID",
    "latitude": 40.7200,
    "longitude": -73.9800
  }'
```

### 7. Create Order (as customer)
```bash
curl -X POST http://localhost:3000/api/orders \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer CUSTOMER_TOKEN_HERE" \
  -d '{
    "pickupAddress": "123 Main St",
    "dropAddress": "456 Oak Ave",
    "pickupLocation": {
      "latitude": 40.7100,
      "longitude": -74.0050
    },
    "dropLocation": {
      "latitude": 40.7250,
      "longitude": -73.9750
    },
    "packageDimensions": {
      "length": 20,
      "breadth": 15,
      "height": 10
    },
    "actualWeight": 2,
    "orderType": "B2C",
    "paymentType": "Prepaid"
  }'
```

## Health Check
```bash
curl http://localhost:3000/health
# Response: {"status":"Backend is running"}
```

## Common Errors & Solutions

| Error | Solution |
|-------|----------|
| `connect ECONNREFUSED 127.0.0.1:5432` | PostgreSQL not running: `sudo service postgresql start` |
| `permission denied` | Check DB credentials in `.env` |
| `invalid token` | Token expired or malformed - login again |
| `port 3000 already in use` | Kill process: `lsof -i :3000 \| kill -9 <PID>` |
| `CORS error` | Ensure `FRONTEND_URL` in `.env` matches frontend URL |

## File Descriptions

| File | Purpose |
|------|---------|
| `server.js` | Express app entry point, middleware setup |
| `config/database.js` | PostgreSQL connection pool |
| `config/constants.js` | Order statuses, roles, configurations |
| `controllers/*.js` | Request handlers, business logic orchestration |
| `services/*.js` | Core business logic (rate calc, assignment, etc) |
| `models/*.js` | Database query functions |
| `routes/*.js` | API endpoint definitions |
| `middleware/*.js` | Authentication, error handling |
| `utils/*.js` | Helpers, validators, logger |
| `db/schema.sql` | PostgreSQL schema and indexes |

## Performance Tips

1. **Database**: Indexes already created on frequently queried fields
2. **Connection Pool**: Default 10 clients, adjust in `config/database.js` if needed
3. **Caching**: Consider Redis for rate cards, zones (future enhancement)
4. **Rate Limiting**: Add express-rate-limit for production
5. **Logging**: Currently logs to console, add file logging for production

## Next Steps

1. Start frontend: `cd ../frontend && npm run dev`
2. Access frontend on http://localhost:5173
3. Register and test the complete workflow
4. Review [main README.md](../README.md) for full documentation

---
**Backend Ready! 🚀**
