# Kabelo Restaurant — Setup Guide

## Project Structure
```
kabelo/
├── homepage.html       ← Main landing page
├── menu.html           ← Menu with cart (AngularJS)
├── delivery.html       ← Order/delivery form
├── reservation.html    ← Table reservation form
├── News.html           ← Reviews page
├── server.js           ← Node.js backend
├── package.json
├── database.json       ← Auto-created JSON database
└── [image files]       ← Copy your images here
```

## Copy Your Images
Place all these image files in the kabelo/ folder:
- backgroundpic.jpg
- nachos.jpg  (rename from nachos.jpg)
- pasta.jpg
- boba.jpeg
- kiwi.jpg
- cake.jpg

## Running the Backend (Optional)

### 1. Install Node.js
Download from https://nodejs.org

### 2. Install dependencies
```bash
cd kabelo
npm install
```

### 3. Start the server
```bash
npm start
```

### 4. Open in browser
Visit: http://localhost:3000/homepage.html

## Running Without Backend (Frontend Only)
Just open `homepage.html` directly in your browser.
All data is saved to **localStorage** automatically — no backend required for the frontend to work.

## API Endpoints (when backend is running)
| Method | URL                  | Description              |
|--------|----------------------|--------------------------|
| GET    | /api/menu            | Get all menu items       |
| POST   | /api/orders          | Place a new order        |
| GET    | /api/orders          | View all orders (admin)  |
| POST   | /api/reservations    | Make a reservation       |
| GET    | /api/reservations    | View all reservations    |
| POST   | /api/reviews         | Post a review            |
| GET    | /api/reviews         | View all reviews         |

## Features Added
- AngularJS throughout — dynamic filtering, cart, reactive forms
- Full client-side validation on every form (required, pattern, minlength, email)
- Cart system persisted in localStorage, carries over to delivery page
- Star rating UI on reviews page
- Seating preference cards on reservation page
- Order success screen with order ID
- Node.js/Express backend with JSON file database
- All data saved to both localStorage AND sent to backend
