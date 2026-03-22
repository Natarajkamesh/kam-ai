# 🤖 KAM AI — Study with AI

A powerful MERN Stack + Gemini AI educational platform with interactive diagrams, code execution guides, and subject-specific AI tutoring.

---

## 📁 Project Structure

```
kam-ai/
├── client/          ← React Frontend (Vite)
│   └── src/
│       ├── components/
│       ├── pages/
│       ├── context/
│       └── hooks/
├── server/          ← Node.js + Express Backend
│   ├── routes/
│   ├── controllers/
│   ├── middleware/
│   └── models/
├── .env.example
└── README.md
```

---

## ⚡ Step-by-Step Setup in VS Code

### STEP 1 — Prerequisites
Make sure you have installed:
- Node.js (v18+): https://nodejs.org
- MongoDB (local or Atlas): https://www.mongodb.com/atlas
- VS Code: https://code.visualstudio.com
- Git: https://git.scm.com

### STEP 2 — Get Gemini API Key
1. Go to https://aistudio.google.com/app/apikey
2. Click "Create API Key"
3. Copy the key (starts with `AIza...`)

### STEP 3 — Clone / Open Project
```bash
# Open VS Code terminal (Ctrl + `)
cd Desktop
# If downloaded as ZIP, extract and open folder
# OR clone if using git:
# git clone <repo-url>
cd kam-ai
```

### STEP 4 — Setup Backend (Server)
```bash
# In VS Code terminal:
cd server
npm install
```

Create a `.env` file inside `/server/`:
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/kamai
JWT_SECRET=kamai_super_secret_key_2024
GEMINI_API_KEY=YOUR_ACTUAL_GEMINI_KEY_HERE
```

Start MongoDB (if local):
```bash
# Windows: mongod
# Mac: brew services start mongodb-community
```

Start the server:
```bash
npm run dev
# Server runs on http://localhost:5000
```

### STEP 5 — Setup Frontend (Client)
Open a **new terminal** in VS Code (click + icon in terminal panel):
```bash
cd client
npm install
```

Create `.env` file inside `/client/`:
```
VITE_API_URL=http://localhost:5000/api
VITE_GEMINI_KEY=YOUR_ACTUAL_GEMINI_KEY_HERE
```

Start the frontend:
```bash
npm run dev
# App opens on http://localhost:5173
```

### STEP 6 — Open in Browser
Navigate to: **http://localhost:5173**

---

## 🔧 Common Errors & Fixes

| Error | Fix |
|-------|-----|
| `Cannot connect to MongoDB` | Run `mongod` in a separate terminal |
| `GEMINI_API_KEY invalid` | Check key at aistudio.google.com |
| `Port 5000 in use` | Change PORT in .env to 5001 |
| `Module not found` | Run `npm install` again in that folder |
| `CORS error` | Make sure server is running on port 5000 |
| `Vite env not loading` | Prefix variables with VITE_ |

---

## 🚀 Tech Stack
- **Frontend**: React 18 + Vite + TailwindCSS
- **Backend**: Node.js + Express.js
- **Database**: MongoDB + Mongoose
- **AI**: Google Gemini 1.5 Flash API
- **Auth**: JWT + bcrypt
- **Diagrams**: Mermaid.js
- **Code Highlight**: Prism.js
