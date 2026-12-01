# FitTrack API

Base URL: `http://localhost:5000/api` · Format: JSON · Errors: `{ "message": "..." }`
Protected routes need header: `Authorization: Bearer <token>` (token comes from register/login).

## Auth & Profile
| Method | URL | Body | Auth |
|---|---|---|---|
| POST | `/auth/register` | `{name,email,password,avatar?}` → `{token,user}` | – |
| POST | `/auth/login` | `{email,password}` → `{token,user}` | – |
| GET | `/me` | – | ✔ |
| PUT | `/me` | `{name,weight,height,goal,units,theme,notifications,avatar,password?}` | ✔ |
| DELETE | `/me` | deletes account + all its data | ✔ |

## Resources (all ✔ login required, each user sees only their own data)
Same 5 endpoints for **`/workouts`**, **`/meals`**, **`/progress`**, **`/reminders`**, **`/feedback`**:

| Method | URL | What |
|---|---|---|
| GET | `/workouts` | list. Query: `q` (search), `category`, `from=YYYY-MM-DD`, `to=YYYY-MM-DD` |
| GET | `/workouts/:id` | one record |
| POST | `/workouts` | create |
| PUT | `/workouts/:id` | update |
| DELETE | `/workouts/:id` | delete |

Fields:
- **workouts:** `name*, category(Cardio|Strength|Flexibility|Sports), tags, sets, reps, weight, duration, calories, notes, date`
- **meals:** `name*, mealType(Breakfast|Lunch|Dinner|Snack), quantity, calories*, protein, carbs, fat, date`
- **progress:** `weight, chest, waist, hips, runTime, lift, date`
- **reminders:** `title*, type(Workout|Meal|Goal|Water), time* (HH:MM), active`
- **feedback:** `subject*, message*` (status = Open by default)

## Other
| Method | URL | What |
|---|---|---|
| GET | `/water?date=` | `{date,glasses}` (default today) ✔ |
| PUT | `/water` | `{glasses,date?}` ✔ |
| GET | `/dashboard` | stats, weekly chart, recent workouts, today's meals ✔ |
| GET | `/notifications` | latest 15 ✔ |
| PUT | `/notifications/read` | mark all read ✔ |
| GET | `/export/workouts` · `/export/meals` · `/export/progress` | CSV download ✔ |
| GET | `/public/programs?category=` | website programs |
| GET | `/public/trainers` | website trainers |
| GET | `/public/plans` | pricing plans |
| POST | `/contact` | `{name,email,subject?,message}` |
| GET | `/health` | server status |

## Status codes
`200` ok · `201` created · `400` validation error · `401` not logged in / bad token · `404` not found · `409` duplicate (email) · `429` too many attempts · `500` server error
