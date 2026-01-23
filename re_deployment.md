# 🛒 Ecommerce Store – Full-Stack Application

A full-stack ecommerce application built with **Node.js, Express, MongoDB, React, and Redux**.  
This project demonstrates real-world full-stack development, environment configuration, and debugging of legacy JavaScript applications.

The documentation focuses on **how to run the project locally**, **common pitfalls**, and **how they were resolved**, making it suitable for both learning and portfolio presentation.

---

## 🚀 Live Development Overview

- **Frontend**: React 16, Redux, React Router
- **Backend**: Node.js, Express, MongoDB
- **Authentication**: JWT
- **State Management**: Redux + Thunk
- **Styling**: CSS / node-sass
- **Development Mode**: Frontend & backend run as separate services

---

## 🧰 Technology Stack

### Backend
- Node.js `v12.22.12`
- Express.js
- MongoDB (local)
- Mongoose `5.x`
- JWT Authentication

### Frontend
- React `16.13`
- Redux
- Redux Thunk
- React Router DOM `v5`
- Axios

> ⚠️ This project uses **legacy dependencies**, so modern Node versions (16/18+) are **not compatible without refactoring**.

---

## 📁 Project Structure

```

ecommerce-store/
│
├── backend/
│   ├── app.js
│   ├── db.js
│   ├── routes/
│   ├── package.json
│   └── .env
│
├── frontend/
│   ├── public/
│   ├── src/
│   ├── package.json
│   └── README.md
│
└── pre-deployment.md

````

---

## ⚙️ Local Development Setup

### ✅ Prerequisites

Make sure you have the following installed:

- **Node.js** `v12.22.12`
- **npm** `v6.14.x`
- **MongoDB** (local instance)
- **Git**

---

## 🔧 Backend Setup

### 1️⃣ Navigate to backend directory

```bash
cd backend
````

---

### 2️⃣ Install dependencies

```bash
npm install
```

---

### 3️⃣ Environment variables

Create a `.env` file inside `backend/`:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/ecommerce
JWT_SECRET=mysecretkey
```

---

### 4️⃣ Start MongoDB

```bash
mongod
```

MongoDB must be running on port `27017`.

---

### 5️⃣ Start backend server

```bash
npm run server
```

Expected output:

```
✅ Connected to MongoDB
Server running on port 5000
```

Backend URL:

```
http://localhost:5000
```

---

## 🎨 Frontend Setup

### 1️⃣ Navigate to frontend directory

```bash
cd frontend
```

---

### 2️⃣ Install dependencies

```bash
npm install
```

> ⚠️ If `node-sass` fails, ensure Node.js version is **12.x**, then delete `node_modules` and retry.

---

### 3️⃣ Start frontend server

```bash
npm start
```

Frontend URL:

```
http://localhost:3000
```

---

## 🔁 Frontend ↔ Backend Communication

The frontend uses a development proxy:

```json
"proxy": "http://localhost:5000"
```

This allows API calls like:

```js
axios.get("/api/v1/product");
```

to automatically route to the backend.

---

## 🧠 Key Debugging & Fixes (Real-World Experience)

### 🟥 Issue: Blank frontend page

**Cause**:

* Redux middleware (`redux-logger`) crashing the app
* Unsafe Redux DevTools setup
* Unhandled JWT decoding errors

---

### ✅ Fix: Stable Redux Store Configuration

```js
import { createStore, applyMiddleware, compose } from "redux";
import thunk from "redux-thunk";
import rootReducer from "./root-reducer";

const middleware = [thunk];

const composeEnhancers =
  window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ || compose;

const store = createStore(
  rootReducer,
  composeEnhancers(applyMiddleware(...middleware))
);

export default store;
```

`redux-logger` was disabled temporarily to ensure stability.

---

### 🔐 JWT Safety Fix

```js
if (localStorage.jwtToken) {
  try {
    const decoded = jwt_decode(localStorage.jwtToken);
    store.dispatch(setCurrentUser(decoded));
  } catch (err) {
    console.error("Invalid JWT token", err);
  }
}
```

Prevents frontend crashes from malformed tokens.

---

## 🧪 API Testing

Example endpoints:

| Method | Endpoint                |
| ------ | ----------------------- |
| POST   | `/api/v1/user/register` |
| POST   | `/api/v1/user/login`    |
| GET    | `/api/v1/product`       |
| GET    | `/api/v1/category`      |

Test using **Postman** or **VS Code REST Client**.

---

## 🌐 Running URLs

| Service  | URL                                                          |
| -------- | ------------------------------------------------------------ |
| Frontend | [http://localhost:3000](http://localhost:3000)               |
| Backend  | [http://localhost:5000](http://localhost:5000)               |
| API Base | [http://localhost:5000/api/v1](http://localhost:5000/api/v1) |

---

## ⚠️ Common Issues & Solutions

| Issue            | Solution                   |
| ---------------- | -------------------------- |
| Blank React page | Disable redux-logger       |
| `Cannot GET /`   | Expected for API backend   |
| MongoDB error    | Ensure `mongod` is running |
| JWT crash        | Wrap decode in try/catch   |
| node-sass error  | Use Node.js 12             |

---

## 🎯 What This Project Demonstrates

* Full-stack development workflow
* Legacy dependency management
* Debugging real production-style issues
* Secure authentication handling
* Clean API & frontend separation
* Developer-friendly documentation

---

## 📌 Future Improvements

* Upgrade to Node 18+
* Replace `node-sass` with `sass`
* Migrate Redux to Redux Toolkit
* Dockerize frontend & backend
* Add CI/CD pipeline

#### This diagram illustrates the high-level interaction between the React frontend, the Node.js/Express backend, and the MongoDB database.
```mermaid
graph TB
    %% Actors
    User((User/Customer))

    subgraph Frontend_Container [Frontend: React App]
        UI[React Components<br/>Home, Shop, Checkout]
        Router[React Router<br/>Private & Public Routes]
        ReduxStore[Redux Store<br/>User & Product State]
        Axios[Axios Client<br/>API Requests]
        
        UI --> Router
        Router --> UI
        UI --> ReduxStore
        ReduxStore --> Axios
    end

    subgraph Backend_Container [Backend: Node/Express]
        AppJS[app.js<br/>Middleware & Entry]
        AuthR[Auth Routes<br/>/register, /login]
        ProdR[Product Routes<br/>/product, /category]
        Val[Joi Validation]
        Mongoose[Mongoose Models<br/>User, Product, Category]
        
        AppJS --> AuthR
        AppJS --> ProdR
        AuthR --> Val
        AuthR --> Mongoose
        ProdR --> Mongoose
    end

    subgraph Database_Layer [Data Storage]
        MongoDB[(MongoDB Atlas)]
    end

    %% Connections
    User --> UI
    Axios -- "HTTP/JWT Token" --> AppJS
    Mongoose -- "BSON/Query" --> MongoDB

    %% Styling
    style Frontend_Container fill:#e1f5fe,stroke:#01579b
    style Backend_Container fill:#f1f8e9,stroke:#33691e
    style Database_Layer fill:#fff3e0,stroke:#e65100
    style ReduxStore fill:#f3e5f5,stroke:#7b1fa2