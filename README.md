# FitTrack — Gym & Fitness Website (MERN, Multi-Page)

**MongoDB + Express + React (Vite multi-page) + Node.js** · JWT auth · Recharts

## Run kaise karein
**Pehle install karein (ek baar):** Node.js 18.11+ (https://nodejs.org) aur MongoDB Community Server (https://www.mongodb.com/try/download/community). MongoDB service chal rahi ho.
(MongoDB install nahi karna to free **MongoDB Atlas** ka link `server/.env` ke `MONGO_URI` mein daal dein.)

**Development mode (sabse aasan):**
```bash
npm install        # root + server + client sab install ho jata hai
npm run dev        # backend (5000) + frontend (5173) ek saath
```
Browser: **http://localhost:5173**

**Production mode (ek hi port par poori website):**
```bash
npm run build      # client/dist ban jata hai
npm start          # http://localhost:5000
```

Pehli dafa server start par database mein **programs, trainers, plans aur demo account** khud ban jate hain.
**Demo login:** `demo@fittrack.com` / `demo123`

**Data dobara load karna:** `server/src/seed/data.js` edit karein → `npm run reseed` → browser refresh.

**Common errors**
- `MongoDB connection failed` → MongoDB start karein (Windows: Services → MongoDB Server → Start) ya Atlas link lagayein.
- `port 5000 already in use` → `server/.env` mein `PORT=5001` karein aur `client/vite.config.js` ke proxy mein bhi `5001`.
- Register/login fail → terminal mein check karein backend `MongoDB connected` dikha raha hai.

## Backend structure (Node + Express + MongoDB, MVC)
```
server/
  server.js                 -> entry: connect DB → seed → listen
  .env                      -> PORT, MONGO_URI, JWT_SECRET
  API.md                    -> poori API documentation
  api-tests.http            -> API test requests (VS Code REST Client)
  src/
    app.js                  -> express app (middleware, routes, error handler)
    config/db.js            -> MongoDB connection
    models/                 -> User, Workout, Meal, Progress, Reminder, Feedback, Water, Notification, Program, Trainer, Plan, Contact
    controllers/            -> logic: auth, user, workout, meal, progress, reminder, feedback, water, notification, dashboard, export, public, contact
    routes/                 -> URL → controller mapping (index.js sab ko /api ke neeche jodta hai)
    middleware/             -> authMiddleware (JWT protect), errorMiddleware, rateLimiter
    utils/                  -> asyncHandler, httpError, token, crud (generic CRUD), helpers
    seed/                   -> data.js (editable data) + seed.js
```
**Sirf backend chalana:** `cd server` → `npm install` → `npm run dev` → http://localhost:5000/api

**MongoDB Compass:** Compass kholein → *New Connection* → URI: `mongodb://127.0.0.1:27017/fittrack` → *Connect*. Server ek dafa chalne ke baad `fittrack` database mein collections dikhte hain: `users, workouts, meals, progresses, reminders, feedbacks, waters, notifications, programs, trainers, plans, contacts`.

**API test:** `server/api-tests.http` (VS Code "REST Client" extension) ya Postman. Details: `server/API.md`.

## Frontend structure (React + React Router, har page ki apni .jsx file)
Sirf ek `client/index.html` hai (React isme mount hota hai — har React project mein hoti hai). Baqi sab pages `.jsx` components hain, aur har page ka apna URL hai.

```
client/src/
  main.jsx, App.jsx         -> sab routes (URL -> page) yahan hain
  pages/                    -> PUBLIC pages
     Home.jsx  About.jsx  Programs.jsx  Trainers.jsx  Pricing.jsx  Contact.jsx  Login.jsx  Register.jsx
  pages/member/             -> LOGIN ke baad wale pages
     Dashboard.jsx  Workouts.jsx  Nutrition.jsx  Water.jsx  Progress.jsx  Reminders.jsx  Support.jsx  Profile.jsx
  components/               -> Navbar, Footer, Sidebar, Topbar, PublicLayout, MemberLayout, PageHero, ProgramCard, TrainerCard, Trend, Resource, AuthForm
  hooks/useGet.js  utils.js  api.js  auth.jsx  index.css
```
**URLs:** `/` `/about` `/programs` `/trainers` `/pricing` `/contact` `/login` `/register` · member: `/dashboard` `/workouts` `/nutrition` `/water` `/progress` `/reminders` `/support` `/profile`

**Naya page kaise banayein:** `pages/` mein `MyPage.jsx` banayein → `App.jsx` mein import karein aur `<Route path="mypage" element={<MyPage/>}/>` add karein → `Navbar.jsx` ya `Sidebar.jsx` mein link add karein.

## Layout
- **Public pages:** upar navbar (Home, About, Programs, Trainers, Pricing, Contact, Login/Join Now) + footer.
- **Member area:** left sidebar (Overview / Training / Nutrition / Progress / Account groups) + top bar (breadcrumb, notifications 🔔, logout). "← Back to website" link neeche.
- **Theme:** dark charcoal + orange accent (gym style). Profile mein Light/Dark switch hai.

## Data (sab fitness se related, MongoDB se)
Programs (HIIT, Strength, Yoga, 5K Runner…), Trainers, Membership plans, Contact messages, aur demo user ka workouts / meals / progress / water / reminders. Seed code: `server/seed.js` (`npm --prefix server run seed`).

## Docx requirements
Register/Login (JWT+bcrypt), Profile, Workouts CRUD (category, tags, search), Nutrition, Progress charts, Dashboard, Notifications, Reminders, Water tracker, Support/Feedback, CSV/PDF export, Settings (units, theme, notifications), mobile responsive.

## Notes
- Hero/program images Unsplash se load hote hain (internet chahiye). Na chalein to gradient dikhta hai. Apni images lagani hon to `client/public/` mein rakh kar `server/seed.js` ke `image` URLs badal dein.
- `server/.env` mein `JWT_SECRET` zaroor badlein.

## Pricing / Trainers / Progress data badalna
`server/src/seed/data.js` kholein → data edit karein → `npm --prefix server run reseed` → browser refresh.
