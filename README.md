# PlanIt 📋

> Plan your day. Own it.

A full-stack personal productivity app built with Ruby/Sinatra backend and React frontend, running locally on Android via Termux.

---

## Stack

| Layer | Tech |
|-------|------|
| Frontend | React + Vite |
| Backend | Ruby + Sinatra |
| Database | SQLite3 |
| Icons | Lucide React |
| HTTP | Axios |

---

## Features

- ✅ Add tasks with category, priority, due time and session duration
- ✅ Auto-tick tasks when due time hits (no duration) or session ends (with duration)
- ✅ Samsung-style alarm modal with spinning canvas color ring and glass UI
- ✅ Custom alarm sound upload (MP3, WAV, OGG) stored in IndexedDB
- ✅ Fallback multi-oscillator alarm tone
- ✅ Snooze 5 or 10 minutes
- ✅ 15 themes (Midnight, Bitcoin, Nostr, Ocean, Forest, Light, Slate, Emerald, Rose, Violet, Amber, Pine, Mocha, Cobalt, Blush)
- ✅ Splash screen with animated logo
- ✅ Browser notifications
- ✅ Filter tasks: All / Active / Done
- ✅ Color cycle speed control for alarm

---

## Project Structure

```
todo-app/
├── backend/
│   ├── app.rb          # Sinatra REST API
│   └── todos.db        # SQLite database
└── frontend/
    └── src/
        ├── App.jsx
        ├── components/
        │   ├── SplashScreen.jsx
        │   ├── AlarmModal.jsx
        │   ├── Header.jsx
        │   ├── AddTodoCard.jsx
        │   ├── TodoList.jsx
        │   ├── TodoItem.jsx
        │   ├── ThemePanel.jsx
        │   └── SettingsPanel.jsx
        ├── hooks/
        │   ├── useTodos.js
        │   └── useAlarm.js
        ├── constants/
        │   ├── themes.js
        │   ├── categories.js
        │   └── priorities.js
        └── utils/
            ├── time.js
            ├── audio.js
            └── db.js
```

---

## API Endpoints

| Method | Route | Description |
|--------|-------|-------------|
| GET | `/todos` | Get all todos |
| POST | `/todos` | Create a todo |
| PUT | `/todos/:id` | Update a todo |
| DELETE | `/todos/:id` | Delete a todo |

---

## Running Locally (Termux)

### Backend
```bash
cd ~/todo-app/backend
ruby app.rb
# Runs on http://127.0.0.1:4567
```

### Frontend
```bash
cd ~/todo-app/frontend
npm run dev -- --host
# Runs on http://127.0.0.1:5173
```

---

## Database Setup

If starting fresh or adding new columns:
```bash
cd ~/todo-app/backend
sqlite3 todos.db "ALTER TABLE todos ADD COLUMN duration_minutes INTEGER;"
```

---

## Task Schema

| Field | Type | Description |
|-------|------|-------------|
| id | INTEGER | Auto increment primary key |
| task | TEXT | Task description |
| category | TEXT | general, work, personal, bitcoin, nostr, health |
| priority | TEXT | low, medium, high |
| due_time | TEXT | HH:MM format |
| duration_minutes | INTEGER | Optional session duration |
| done | INTEGER | 0 or 1 |
| created_at | TEXT | Auto timestamp |

---

## Alarm System

- Checker runs every **10 seconds**
- If task has **no duration** → alarm fires at due time + task auto-marks done
- If task has **duration** → alarm fires at due time (start) + again when session ends + auto-marks done
- Alarm modal shows **immediately** before audio loads
- Custom sound stored in **IndexedDB** and persists across sessions

---

## Coming Soon

- [ ] Nostr version — todos stored as Nostr events, deployable on Vercel
- [ ] PWA support — installable, wake lock, offline mode
- [ ] Android native wake lock to turn screen on when alarm fires

---

## Built With

Built entirely on Android using Termux — Ruby backend, React frontend, SQLite database, all running on a phone. 🔥

---

## License

MIT

