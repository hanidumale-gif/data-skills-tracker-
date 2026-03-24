<<<<<<< HEAD
# data-skills-tracker-
=======
# 📊 DataSkills — Professional Data Skills Development Tracker

A full-stack SaaS web application for tracking data science skill development. Built with React, Vite, Tailwind CSS, JSON Server, Recharts, and Framer Motion.

---

## 🚀 Quick Start

### 1. Install dependencies
```bash
npm install
```

### 2. Start the mock backend (JSON Server)
In one terminal window:
```bash
npx json-server --watch db.json --port 3001
```

### 3. Start the frontend (Vite dev server)
In a second terminal window:
```bash
npm run dev
```

### 4. Open in browser
```
http://localhost:5173
```

---

## 🔐 Demo Credentials

| Role  | Email                    | Password   |
|-------|--------------------------|------------|
| Admin | admin@dataskills.io      | admin123   |
| User  | alice@example.com        | alice123   |
| User  | bob@example.com          | bob123     |

> **Quick Fill:** Use the "Demo User" / "Demo Admin" buttons on the Login page.

---

## 🗂️ Project Structure

```
data-skills-tracker/
├── db.json                     # Mock database (JSON Server)
├── src/
│   ├── components/
│   │   ├── Navbar.jsx          # Glassmorphism navbar with dark mode
│   │   ├── Footer.jsx          # Site-wide footer
│   │   ├── ProtectedRoute.jsx  # Auth guards (user + admin)
│   │   ├── SkillCard.jsx       # Course card component
│   │   └── Modal.jsx           # Reusable modal popup
│   ├── context/
│   │   ├── AuthContext.jsx     # Auth state (login, signup, logout)
│   │   └── ThemeContext.jsx    # Dark/light mode toggle
│   ├── pages/
│   │   ├── Home.jsx            # Landing page (8 sections)
│   │   ├── About.jsx           # About page with team + timeline
│   │   ├── Skills.jsx          # Course catalog with search & filter
│   │   ├── CourseDetails.jsx   # Individual course with enroll CTA
│   │   ├── Dashboard.jsx       # User dashboard with Recharts
│   │   ├── AdminDashboard.jsx  # Admin CRUD for courses & users
│   │   ├── Profile.jsx         # User profile editor
│   │   ├── Contact.jsx         # Contact form + FAQ
│   │   ├── Login.jsx           # Login with role redirect
│   │   └── Signup.jsx          # Registration
│   ├── services/
│   │   └── api.js              # Axios API service layer
│   ├── App.jsx                 # Routes + providers
│   ├── main.jsx                # Entry point
│   └── index.css               # Tailwind + global styles
├── tailwind.config.js
├── vite.config.js
└── package.json
```

---

## ✨ Features

### 🔐 Authentication
- Login / Signup with localStorage persistence
- Role-based routing: admin → `/admin`, user → `/dashboard`
- Protected routes with `ProtectedRoute` and `AdminRoute`

### 👑 Admin Dashboard
- **Courses CRUD**: Add, Edit, Delete courses with modal forms
- **Users Management**: View and delete users
- Charts: Bar chart (by category) + Pie chart (FREE vs PRO)
- Search/filter in both tables

### 📊 User Dashboard
- Area chart — learning hours over 6 months
- Bar chart — lessons per day this week
- Enrolled courses with progress bars
- Recent activity feed
- Stats cards

### 📚 Course Catalog
- Fetches from JSON Server API
- Search by title, description, or tags
- Filter by level (FREE/PRO) and category
- Responsive grid layout

### 📄 Course Details
- Full course info, modules list, instructor card
- Enroll button (updates user in API)
- Student reviews
- Related courses

### 👤 Profile
- Edit name and bio
- Progress chart
- Enrolled courses with progress
- Updates persisted to API

---

## 🎨 Design System

| Token | Value |
|-------|-------|
| Primary | `#16b065` (brand green) |
| Accent | `#0ea5e9` (sky blue) |
| Font Display | Syne |
| Font Body | DM Sans |
| Font Mono | JetBrains Mono |
| Dark mode | Class-based (`dark:`) |

---

## 🛠️ Tech Stack

| Technology | Purpose |
|-----------|---------|
| React 18 | UI framework |
| Vite | Build tool & dev server |
| Tailwind CSS 3 | Utility-first styling |
| React Router DOM 6 | Client-side routing |
| Axios | HTTP client for API calls |
| JSON Server | Mock REST API backend |
| Recharts | Data visualization charts |
| Framer Motion | Animations & transitions |
| Context API | Auth & theme global state |

---

## 📡 API Endpoints (JSON Server)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/courses` | List all courses |
| GET | `/courses/:id` | Get single course |
| POST | `/courses` | Create course (admin) |
| PUT | `/courses/:id` | Update course (admin) |
| DELETE | `/courses/:id` | Delete course (admin) |
| GET | `/users` | List all users |
| PUT | `/users/:id` | Update user profile |
| DELETE | `/users/:id` | Delete user (admin) |
| POST | `/contacts` | Submit contact form |

---

## 📝 Notes

- The app uses **demo/mock data** — no real authentication
- Passwords stored in `db.json` are plaintext (demo only, not production practice)
- All changes to db.json persist as long as JSON Server is running
- For university submission, all CRUD operations are fully functional and observable in the Network tab

---

*Built for academic submission — DataSkills Platform, 2025*
>>>>>>> 507733c (first commit)
