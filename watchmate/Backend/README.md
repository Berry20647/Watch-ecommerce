# 🛠️ WatchMate Backend – Watch E-commerce REST API

This is the **backend API** for **WatchMate**, a modern MERN-based watch e-commerce platform. It powers all core operations including user authentication, product management, order processing, contact queries, and admin controls.

---

## 📌 Overview

This backend is developed using **Node.js**, **Express.js**, and **MongoDB**, designed to serve a secure and efficient API for the WatchMate frontend. It supports role-based operations, customization features, eSewa integration, and a fully functional admin dashboard.

---

## ✅ Features

- 👤 User Registration & Login (JWT-based)
- 🔐 Role-Based Access (Admin/User)
- 📦 Product CRUD Operations
- 🧾 Booking & Order Management
- 📬 Contact Form Submissions
- 📊 Admin Dashboard (User, Product, Contact, Order Control)
- ❤️ Bookmarking Functionality
- 🌐 RESTful API Architecture
- 📁 Static File Uploads Handling

---

## 🛡️ Security & Middleware

- **CORS** configured with credential support (`http://localhost:5173`)
- **Helmet** for HTTP header protection
- **Morgan** for request logging
- **Rate Limiting** ready for request throttling (not shown, can be extended)
- **Static File Serving** with custom headers for cross-origin support
- **Environment Variables** managed with `dotenv`

---

## 🔌 Routes

- `/api/users` – User Auth & Profile Management
- `/api/products` – Product Management
- `/api/bookings` – Order/Booking System
- `/api/contact` – Contact Messages Handling
- `/api/bookmarks` – Watch Bookmark Feature
- `/api/dashboard` – Admin Controls

---

## 🧪 Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB with Mongoose
- **Auth:** JSON Web Token (JWT)
- **Security:** Helmet, CORS, Rate Limiter
- **Logger:** Morgan
- **Environment Config:** dotenv

---

## 📂 Static Uploads

Uploaded assets (e.g., product images) are served from `/uploads` directory with appropriate cross-origin headers configured.

---

## 🧑‍💻 Author

**preeti shrestha**  
📧 preetishrestha8@gmail.com
