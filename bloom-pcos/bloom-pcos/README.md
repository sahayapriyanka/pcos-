# 🌸 Bloom — Health & PCOS Tracker App

A beautiful, privacy-first health tracking app designed for women managing PCOS. Track your cycle, log daily health data, calculate BMI, get food suggestions, and access evidence-based health tips.

## 🚀 Tech Stack

| Layer     | Tech                          |
|-----------|-------------------------------|
| Frontend  | React + Vite + React Router   |
| Backend   | Node.js + Express             |
| Database  | MongoDB + Mongoose            |
| Auth      | JWT + bcryptjs                |
| Styling   | Inline CSS (warm dark theme)  |

---

## 📁 Project Structure

```
bloom-pcos/
├── client/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   ├── api/axios.js
│   │   ├── context/AuthContext.jsx
│   │   ├── hooks/useStorage.js
│   │   ├── components/
│   │   │   ├── Layout.jsx
│   │   │   ├── Card.jsx
│   │   │   ├── Pill.jsx
│   │   │   └── ScoreDisplay.jsx
│   │   └── pages/
│   │       ├── Login.jsx
│   │       ├── Dashboard.jsx
│   │       ├── CycleTracker.jsx
│   │       ├── DailyLog.jsx
│   │       ├── BMICalculator.jsx
│   │       ├── FoodGuide.jsx
│   │       └── HealthTips.jsx
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
│
├── server/
│   ├── models/
│   │   ├── User.js
│   │   ├── HealthLog.js
│   │   └── CycleData.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── logs.js
│   │   └── cycle.js
│   ├── middleware/auth.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── logController.js
│   │   └── cycleController.js
│   ├── server.js
│   ├── .env.example
│   └── package.json
│
└── README.md
```

---

## ⚙️ Setup

### 1. Clone & Install

```bash
git clone https://github.com/YOUR_USERNAME/bloom-pcos.git
cd bloom-pcos

cd server && npm install
cd ../client && npm install
```

### 2. Environment Setup

```bash
cd server
cp .env.example .env
# Fill in your MongoDB URI and JWT secret
```

### 3. Run

```bash
# Terminal 1
cd server && npm run dev

# Terminal 2
cd client && npm run dev
```

---

## 🔑 Environment Variables (`server/.env`)

```env
PORT=5000
MONGO_URI=mongodb+srv://<user>:<pass>@cluster.mongodb.net/bloom-pcos
JWT_SECRET=your_jwt_secret_here
JWT_EXPIRE=30d
```

---

## 📡 API Endpoints

### Auth
| Method | Route                | Description       |
|--------|----------------------|-------------------|
| POST   | /api/auth/register   | Register user     |
| POST   | /api/auth/login      | Login & get token |
| GET    | /api/auth/me         | Current user      |

### Health Logs
| Method | Route             | Description              |
|--------|-------------------|--------------------------|
| GET    | /api/logs         | Get all logs (with filter)|
| POST   | /api/logs         | Create daily log         |
| PUT    | /api/logs/:date   | Update log by date       |
| GET    | /api/logs/stats   | Get analytics stats      |

### Cycle Data
| Method | Route             | Description              |
|--------|-------------------|--------------------------|
| GET    | /api/cycle        | Get cycle settings       |
| POST   | /api/cycle        | Set/update cycle data    |

---

## ✨ Features

- 🔐 JWT Auth (register / login)
- 📅 Period cycle tracking with phase detection (Menstrual → Follicular → Ovulation → Luteal)
- 📓 Daily health log (flow, mood, symptoms, water, sleep, notes)
- ⚖️ BMI calculator with PCOS-specific guidance
- 🥗 PCOS food guide (eat more / limit)
- 💡 Evidence-based health tips dashboard
- 📊 Analytics (avg sleep, water, top symptoms)
- 🌸 Beautiful warm dark theme designed for women

---

## 🌐 Deployment

- **Frontend**: Vercel
- **Backend**: Railway / Render
- **DB**: MongoDB Atlas

---

## ⚠️ Medical Disclaimer

This app is for informational purposes only and does not constitute medical advice. Always consult a healthcare professional for medical decisions.

---

## 📄 License

MIT
