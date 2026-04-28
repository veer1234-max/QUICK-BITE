# QuickBite — Full-Stack Food Ordering Platform

QuickBite includes three apps: customer frontend, admin panel, and backend API.

## Stack
- Frontend/Admin: React + Vite
- Backend: Node.js + Express
- Database: MongoDB + Mongoose
- Auth: JWT + bcrypt
- Payments: Stripe Checkout
- Uploads: Multer, served from `/images`

## Folder Structure
```txt
quickbite/
  backend/
  frontend/
  admin/
```

## Backend Setup
```bash
cd backend
npm install
cp .env.example .env
npm run dev
```

Set `backend/.env`:
```env
MONGO_URI=your_mongodb_uri
JWT_SECRET=your_long_random_secret
STRIPE_SECRET_KEY=your_stripe_secret_key
FRONTEND_URL=http://localhost:5173
ADMIN_URL=http://localhost:5174
PORT=4000
```

## Customer Frontend
```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

## Admin Panel
```bash
cd admin
npm install
cp .env.example .env
npm run dev -- --port 5174
```

## Deployment

### Render Backend
- Root directory: `backend`
- Build command: `npm install`
- Start command: `npm start`
- Add all variables from `.env.example`
- Set `FRONTEND_URL` and `ADMIN_URL` to deployed URLs.

### Vercel Frontend/Admin
Deploy `frontend` and `admin` as two separate Vercel projects.
- Framework: Vite
- Build command: `npm run build`
- Output: `dist`
- Env: `VITE_API_URL=https://your-render-backend.onrender.com`

## API Routes
- `POST /api/user/register`
- `POST /api/user/login`
- `POST /api/food/add`
- `GET /api/food/list`
- `POST /api/food/remove`
- `POST /api/cart/add` protected
- `POST /api/cart/remove` protected
- `POST /api/cart/get` protected
- `POST /api/order/place` protected
- `POST /api/order/verify`
- `POST /api/order/userorders` protected
- `GET /api/order/list`
- `POST /api/order/status`
