# Frontend Setup & Quick Start Guide

## Prerequisites
- Node.js v18+
- npm
- Backend running on http://localhost:3000

## Quick Setup (2 minutes)

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment
```bash
cp .env.local.example .env.local
```

Environment variables in `.env.local`:
```
VITE_API_BASE_URL=http://localhost:3000/api
VITE_APP_NAME=Last Mile Delivery
```

### 3. Run Development Server
```bash
npm run dev
```

Frontend will start on http://localhost:5173

## User Workflows

### 1. Customer Flow
```
Register → Login → Dashboard → Create Order → Track Status
```

**Register as Customer**:
- Email: customer@example.com
- Password: password123
- Role: Customer

**Create Order**:
1. Go to "Create Order" tab
2. Enter pickup/drop addresses with coordinates
3. Add package dimensions (L×B×H in cm)
4. Select order type and payment method
5. Submit → Order created with auto-assigned agent

**Track Order**:
- Dashboard shows all your orders
- Click order to see details and status timeline
- Email notifications sent on status changes

### 2. Agent Flow
```
Register → Login → Dashboard → Update Location/Status → View Assignments
```

**Register as Agent**:
- Email: agent@example.com
- Password: password123
- Role: Delivery Agent
- Zone ID: (from zones list)

**Update Status**:
- Available → Assigned → Offline
- Location updates improve auto-assignment accuracy

### 3. Admin Flow
```
Login → Setup Zones → Create Rate Cards → Monitor Orders
```

**Note**: Admin features require backend setup via API (see backend README)

## Component Structure

| Component | Purpose | Location |
|-----------|---------|----------|
| Navigation | Nav bar with auth links | src/components/Navigation.jsx |
| AuthForm | Login/Register form | src/components/AuthForm.jsx |
| OrderForm | Create order form | src/components/OrderForm.jsx |
| OrderCard | Order preview card | src/components/OrderCard.jsx |
| LoginPage | Login page | src/pages/LoginPage.jsx |
| RegisterPage | Register page | src/pages/RegisterPage.jsx |
| DashboardPage | Main dashboard | src/pages/DashboardPage.jsx |
| OrderDetailPage | Order details | src/pages/OrderDetailPage.jsx |

## Styling

All styles use standard CSS (no frameworks like Bootstrap):
- **Responsive**: Mobile-first approach
- **Modern**: Gradient backgrounds, smooth transitions
- **Accessible**: Proper colors, contrast, spacing

Key stylesheets:
- `styles/global.css` - Global styles
- `styles/navigation.css` - Navbar
- `styles/auth-form.css` - Auth form
- `styles/dashboard.css` - Dashboard layout
- `styles/order-detail.css` - Order detail page

## API Integration

All API calls go through `src/services/api.js`:
- Axios instance configured with baseURL
- Automatic JWT token injection in Authorization header
- 401 → Automatic redirect to login
- Environment-based API endpoint

Example API call:
```javascript
import api from '../services/api';

// Automatically adds token to header
const orders = await api.get('/orders');

// POST with data
await api.post('/orders', orderData);
```

## Authentication Context

`src/context/AuthContext.jsx` manages:
- Current user state
- JWT token (localStorage)
- Login/register/logout functions
- Protected route checks

Usage in components:
```javascript
import { AuthContext } from '../context/AuthContext';
const { user, isAuthenticated, login } = useContext(AuthContext);
```

## Building for Production

```bash
npm run build
# Creates dist/ folder with optimized build

npm run preview
# Preview production build locally
```

Deploy `dist/` folder to any static hosting:
- Vercel
- Netlify
- AWS S3 + CloudFront
- GitHub Pages

## Development Tools

- **Vite DevServer**: Hot module replacement (auto-refresh on file save)
- **React DevTools**: Chrome extension for React debugging
- **Network Tab**: Check API calls and responses
- **Console**: Monitor errors and logs

## Common Issues

| Issue | Solution |
|-------|----------|
| Blank page | Check browser console for errors |
| API 404 errors | Ensure backend is running on port 3000 |
| Login not working | Check .env.local `VITE_API_BASE_URL` |
| CORS errors | Verify backend has FRONTEND_URL in .env |
| Token not persisting | Check localStorage in DevTools |

## Performance Optimization

Current optimizations:
- Vite for fast bundling
- CSS scoped to components
- React.StrictMode enabled for development

Future enhancements:
- Code splitting with lazy loading
- Image optimization
- Service workers for offline support
- React.memo for component memoization

## File Structure

```
src/
├── components/          # Reusable components
├── pages/              # Page-level components
├── services/           # API client
├── context/            # React Context
├── styles/             # CSS files
├── App.jsx             # Main app component
└── main.jsx            # Entry point
```

## Testing the Application

### Test Flow:
1. **Register** new customer account
2. **Login** with credentials
3. **View Dashboard** (should show empty orders initially)
4. **Create Order**:
   - Pickup: 123 Main St (40.71°, -74.00°)
   - Drop: 456 Oak Ave (40.72°, -73.98°)
   - Package: 20×15×10 cm, 2kg
   - Type: B2C, Prepaid
5. **Order Created** - Check for:
   - Success message
   - Order appears in dashboard
   - Can click to see details
6. **Check Email** - Should receive confirmation

## Deployment Checklist

- [ ] Backend deployed and running
- [ ] Database migrations applied
- [ ] Zones and rate cards configured
- [ ] VITE_API_BASE_URL points to production backend
- [ ] Frontend built: `npm run build`
- [ ] dist/ folder deployed to hosting
- [ ] CORS configured for production domain
- [ ] Email service configured
- [ ] SSL certificates installed

## Next Steps

1. Complete backend setup: See [backend README.md](../backend/README.md)
2. Test API endpoints using curl/Postman
3. Create test users and data
4. Test complete order flow
5. Review [main README.md](../README.md) for full documentation

---
**Frontend Ready! 🎉**
