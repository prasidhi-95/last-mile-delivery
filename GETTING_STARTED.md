# 🚀 Getting Started - Quick Reference

## The One-Page Guide to Launch Your App

### Prerequisites Check ✓
- [ ] Node.js 18+ installed
- [ ] PostgreSQL installed and running
- [ ] Git (optional)

---

## 3-Step Launch

### Step 1: Database (2 minutes)
```bash
# Create database
psql -U postgres
CREATE DATABASE last_mile_delivery;
\q

# Import schema
psql -U postgres -d last_mile_delivery -f backend/db/schema.sql
```

### Step 2: Backend (3 minutes)
```bash
cd backend
cp .env.example .env
# Edit .env - add your database password
npm run dev
```

✅ Backend running on http://localhost:3000

### Step 3: Frontend (2 minutes)
```bash
# New terminal window
cd frontend
cp .env.local.example .env.local
npm run dev
```

✅ Frontend running on http://localhost:5173

---

## First Run Test Flow (5 minutes)

### 1. Register User
Go to http://localhost:5173 → Register
```
Name: Test User
Email: test@example.com
Password: password123
Role: Customer
```

### 2. Login
Click "Login here" → Enter credentials

### 3. Create Order
Click "Create Order" tab → Fill form
```
Pickup: 123 Main St (40.71, -74.00)
Drop: 456 Oak Ave (40.72, -73.98)
Package: 20×15×10 cm
Weight: 2 kg
Type: B2C
Payment: Prepaid
```

### 4. View Order
Dashboard shows your order → Click to see details

---

## Common Commands

```bash
# Backend
npm run dev          # Development with auto-restart
npm start            # Production
npm install          # Install dependencies

# Frontend  
npm run dev          # Development with hot reload
npm run build        # Production build
npm run preview      # Preview production build

# Database
psql -U postgres                    # Connect to PostgreSQL
psql -l                             # List databases
psql -d last_mile_delivery          # Connect to app database
\dt                                 # Show tables
```

---

## Troubleshooting

### Problem: Can't connect to database
```bash
# Check PostgreSQL is running
sudo service postgresql status
sudo service postgresql start

# Check credentials in backend/.env
# Default: user=postgres, password=your_password
```

### Problem: Port already in use
```bash
# Kill process on port 3000 (backend)
lsof -i :3000 | kill -9 <PID>

# Kill process on port 5173 (frontend)
lsof -i :5173 | kill -9 <PID>
```

### Problem: Module not found errors
```bash
# Reinstall dependencies
cd backend && rm -rf node_modules && npm install
cd frontend && rm -rf node_modules && npm install
```

### Problem: Login not working
- Check `.env` files are configured correctly
- Ensure backend is running on port 3000
- Check browser console (F12) for errors

---

## File Locations

| What | Where |
|------|-------|
| Backend config | `backend/.env` |
| Frontend config | `frontend/.env.local` |
| Database schema | `backend/db/schema.sql` |
| API endpoints | `backend/routes/*.routes.js` |
| React pages | `frontend/src/pages/*.jsx` |
| Styles | `frontend/src/styles/*.css` |

---

## Environment Variables

### Backend (.env)
```
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=YOUR_PASSWORD
DB_NAME=last_mile_delivery
JWT_SECRET=any_secret_key_here
PORT=3000
FRONTEND_URL=http://localhost:5173
```

### Frontend (.env.local)
```
VITE_API_BASE_URL=http://localhost:3000/api
VITE_APP_NAME=Last Mile Delivery
```

---

## API Testing (curl examples)

### Health Check
```bash
curl http://localhost:3000/health
```

### Register User
```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name":"User","email":"user@test.com",
    "password":"pass123","role":"customer"
  }'
```

### Login & Get Token
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"user@test.com","password":"pass123"}'
```

Response includes `token` - save for next requests:
```bash
TOKEN="your_token_here"
```

### Get Profile (Protected)
```bash
curl -H "Authorization: Bearer $TOKEN" \
  http://localhost:3000/api/auth/profile
```

---

## File Structure at a Glance

```
Last MIle Dilivery/
├── README.md                    ← Start here for details
├── PROJECT_COMPLETION.md        ← Full completion summary
├── GETTING_STARTED.md           ← This file!
│
├── backend/
│   ├── .env.example             ← Copy to .env
│   ├── package.json             ← Dependencies
│   ├── server.js                ← Entry point
│   ├── db/schema.sql            ← Database setup
│   ├── config/                  ← Configuration
│   ├── models/                  ← Database models
│   ├── services/                ← Business logic
│   ├── controllers/             ← Route handlers
│   ├── routes/                  ← API endpoints
│   ├── middleware/              ← Auth & error handling
│   └── utils/                   ← Helpers & validators
│
└── frontend/
    ├── .env.local.example       ← Copy to .env.local
    ├── package.json             ← Dependencies
    ├── vite.config.js           ← Build config
    ├── public/index.html        ← HTML template
    └── src/
        ├── main.jsx             ← React entry
        ├── App.jsx              ← Main component
        ├── components/          ← Reusable components
        ├── pages/               ← Page components
        ├── context/             ← State management
        ├── services/            ← API client
        └── styles/              ← CSS files
```

---

## Performance Tips

- Backend queries use indexes (fast!)
- Frontend uses React Context (no prop drilling)
- Vite enables instant HMR (hot reload)
- Connection pooling (efficient DB usage)
- CSS is optimized (no unnecessary files)

---

## Security Reminders

- 🔐 Never commit `.env` files
- 🔐 Keep `JWT_SECRET` confidential
- 🔐 Change default passwords
- 🔐 Use HTTPS in production
- 🔐 Keep dependencies updated: `npm audit fix`

---

## Deployment Checklist

Before going to production:

- [ ] Backend: Set `NODE_ENV=production`
- [ ] Frontend: Run `npm run build`
- [ ] Database: Backup before deploying
- [ ] HTTPS: Set up SSL certificates
- [ ] Env: Update all URLs for production
- [ ] Email: Configure SMTP correctly
- [ ] Monitoring: Add error tracking (Sentry)
- [ ] Backups: Schedule database backups

---

## Need Help?

1. Check **README.md** for detailed documentation
2. See **backend/README.md** for API details
3. See **frontend/README.md** for UI workflows
4. Check error messages in browser console (F12)
5. Check server logs in terminal output

---

## What You Have

✅ **55 production-ready files**
✅ **20 API endpoints**
✅ **7 database tables**
✅ **4 React pages**
✅ **Complete authentication system**
✅ **Role-based access control**
✅ **Email notifications**
✅ **Responsive design**
✅ **Error handling**
✅ **Comprehensive documentation**

---

## You're Ready! 🎉

Everything is set up and ready to go!

```bash
# Terminal 1: Backend
cd backend && npm run dev

# Terminal 2: Frontend  
cd frontend && npm run dev

# Then open: http://localhost:5173
```

**Happy building!** 🚀

---

*Last Updated: Today*
*Project Status: ✅ Complete & Production Ready*
