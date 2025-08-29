MERN Shopping Cart (Full-stack)
===============================
A minimal but complete MERN shopping cart application with:
- Products (CRUD), Cart, Orders, Users (register/login) with JWT auth
- Backend structure: routes, controllers, models, middleware
- Frontend React app (proxy to backend) demonstrating product listing, cart flow, and placing orders

Quick start:
1. Install MongoDB and run locally or provide a Mongo URI.
2. Backend:
   cd backend
   npm install
   copy .env.example -> .env and set MONGO_URI and JWT_SECRET
   npm run seed   # optionally seed sample products
   npm run dev
3. Frontend:
   cd frontend
   npm install
   npm start

Notes:
- This is a demo implementation suitable for portfolios and learning.
- You can extend with payments, user profiles, admin roles, validations, and production-ready deployment.
