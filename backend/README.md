MERN Shopping Cart - Backend
----------------------------
- Routes:
  GET  /api/products            - list products
  GET  /api/products/:id        - product details
  POST /api/products            - create product (protected)
  PUT  /api/products/:id        - update product (protected)
  DELETE /api/products/:id     - delete product (protected)

  POST /api/users/register     - register (returns JWT)
  POST /api/users/login        - login (returns JWT)

  GET  /api/cart               - get current user's cart (protected)
  POST /api/cart               - add item { productId, qty } (protected)
  PUT  /api/cart               - update item { productId, qty } (protected)
  DELETE /api/cart/:productId  - remove item (protected)

  POST /api/orders             - place order (protected)
  GET  /api/orders             - list user's orders (protected)

- To run backend:
  cd backend
  npm install
  copy .env.example -> .env and set MONGO_URI and JWT_SECRET
  npm run seed   # optional - adds sample products
  npm run dev
