# 🧑‍💻 Student Team Members Management App

> SRMIST · 21CSS301T – Full Stack Development · CLAT-2 Group Task · 2025-26 Even

A full-stack MERN application to manage student team members with profile photo uploads, built with **React.js**, **Node.js**, **Express**, and **MongoDB**.

---

## 📋 Features

- **Home Page** – Team introduction, live member count, navigation
- **Add Member** – Form with image upload, client-side validation, stores to MongoDB
- **View Members** – Card grid with search/filter, profile photos, delete
- **Member Details** – Full profile view with contact info, links, and API reference
- **REST API** – Clean Express routes, Multer for file uploads

---

## 🗂️ Project Structure

```
team-app/
├── backend/
│   ├── middleware/
│   │   └── upload.js        # Multer config
│   ├── models/
│   │   └── Member.js        # Mongoose schema
│   ├── routes/
│   │   └── members.js       # API routes
│   ├── uploads/             # Saved profile images
│   ├── .env.example
│   ├── package.json
│   └── server.js
└── frontend/
    ├── public/
    │   └── index.html
    └── src/
        ├── pages/
        │   ├── HomePage.js
        │   ├── AddMemberPage.js
        │   ├── ViewMembersPage.js
        │   └── MemberDetailsPage.js
        ├── api.js            # Axios helpers
        ├── App.js            # Router + Navbar
        ├── index.css         # Global styles
        └── index.js
```

---

## 🚀 Installation & Running

### Prerequisites
- Node.js v18+
- MongoDB (local install or MongoDB Atlas free tier)

### 1. Clone the repo
```bash
git clone https://github.com/<your-username>/<team-name>.git
cd <team-name>
```

### 2. Backend setup
```bash
cd backend
npm install

# Copy env example and edit
cp .env.example .env
# Edit .env → set MONGO_URI (default: mongodb://localhost:27017/teamapp)

npm run dev     # starts on http://localhost:5000
```

### 3. Frontend setup
```bash
cd ../frontend
npm install
npm start       # starts on http://localhost:3000
```

---

## 🌐 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/members` | Get all team members |
| `GET` | `/api/members/:id` | Get a single member by ID |
| `POST` | `/api/members` | Add a new member (multipart/form-data) |
| `DELETE` | `/api/members/:id` | Delete a member |

### POST /api/members — Form fields

| Field | Type | Required |
|-------|------|----------|
| name | string | ✅ |
| role | string | ✅ |
| email | string | ✅ |
| phone | string | ❌ |
| regNumber | string | ❌ |
| bio | string | ❌ |
| github | string | ❌ |
| linkedin | string | ❌ |
| image | file (image) | ❌ |

### Test in browser
```
http://localhost:5000/api/members
http://localhost:5000/api/members/<member_id>
```

---

## 🧪 Testing the API (Browser / Postman)

**GET all members:**
```
http://localhost:5000/api/members
```

**GET one member:**
```
http://localhost:5000/api/members/6650abc123...
```

**POST** — use Postman or the app's form (multipart/form-data)

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React.js 18, React Router v6 |
| Styling | Custom CSS (CSS variables, dark theme) |
| HTTP Client | Axios |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| File Uploads | Multer |
| Dev Tools | VS Code, MongoDB Compass, Nodemon |

---

## 👥 Team

**Team Name:** *Alpha Dev Squad*

| Name | Reg. No. | Role |
|------|----------|------|
|Hardik Patidar|RA2311027010088|Full Stack Developer|
|Jaibrat Yadav|RA2311027010103|Backend Developer|
|KBhavya|RA2311027010113|Frontend Developer|

---

## 📌 Notes

- Images are stored in `backend/uploads/` and served at `http://localhost:5000/uploads/<filename>`
- The `uploads/` folder is excluded from git (only `.gitkeep` is tracked)
- CORS is enabled for local development
