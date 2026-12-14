# Restaurant App (MERN)

A beginner-friendly full-stack restaurant ordering app built with MongoDB, Express, React and Node.js.

## Features
- Responsive restaurant homepage
- Menu loaded from the Express API
- Category filters and search
- Add/remove items in a shopping cart
- Place an order with customer details
- Orders are saved to MongoDB when MongoDB is configured
- Demo mode works without MongoDB (orders stay in server memory until the server restarts)

## Requirements
- Node.js 20.19+ or 22.12+
- npm
- MongoDB Community Server or a MongoDB Atlas connection (optional for demo mode)

## 1. Start the backend

Open a terminal in the `server` folder:

```bash
npm install
```

Copy `.env.example` to `.env` and optionally add your MongoDB connection string:

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/restaurant_app
CLIENT_URL=http://localhost:5173
```

Start the backend:

```bash
npm run dev
```

Backend runs at http://localhost:5000.

## 2. Start the frontend

Open a second terminal in the `client` folder:

```bash
npm install
npm run dev
```

Open the URL printed by Vite (usually http://localhost:5173).

## 3. How to test
1. Open the website.
2. Add food items to your cart.
3. Open the cart and enter your name, email and phone.
4. Click **Place order**.
5. You should see an order confirmation.

## Project structure

```text
restaurant-app/
├── client/              # React frontend
│   ├── src/
│   │   ├── components/
│   │   ├── data/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   └── package.json
└── server/              # Express + MongoDB backend
    ├── models/
    ├── routes/
    ├── data/
    ├── .env.example
    ├── package.json
    └── index.js
```

## Important
- Never upload your real `.env` file or database password to GitHub.
- The included food photos are loaded from Unsplash URLs, so an internet connection is needed to display them.
- This is a learning project, not a production-ready payment system. It does not collect card details.
