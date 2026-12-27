# Note Manager (MVC + Auth)

A simple, clean **Note Manager** built with **Node.js + Express** using the **MVC** pattern and a basic **authentication** flow.

## Features

- User registration & login (session-based)
- Logout
- Protected notes (only the owner can see/edit/delete them)
- Full CRUD for notes
- Clean, modern UI
- File-based storage (JSON) – no database setup needed

## Project Structure (MVC)

```
note-manager/
├── app.js                 # Entry point
├── package.json
├── .env
├── config/
│   └── db.js              # Simple JSON file store
├── models/
│   ├── User.js
│   └── Note.js
├── controllers/
│   ├── authController.js
│   └── noteController.js
├── routes/
│   ├── auth.js
│   └── notes.js
├── middleware/
│   └── auth.js            # isAuthenticated / isGuest
├── views/
│   ├── partials/
│   ├── auth/
│   ├── notes/
│   └── error.ejs
├── public/
│   └── css/style.css
└── data/                  # users.json & notes.json (auto-created)
```

## Quick Start

```bash
cd note-manager
npm install
npm run dev          # or: npm start
```

Open → http://localhost:3000

1. Register a new account
2. Create, view, edit, and delete notes
3. Logout / Login again

## Auth Flow

- Passwords are hashed with **bcryptjs**
- Sessions stored with **express-session**
- Middleware protects `/notes/*` routes
- Guests are redirected to login; logged-in users are redirected away from login/register

## Tech Stack

- Node.js + Express
- EJS (views)
- bcryptjs
- express-session
- method-override (for PUT/DELETE)
- JSON file storage (easy to swap later for SQLite/MongoDB)

## Notes

- Change `SESSION_SECRET` in `.env` for production
- Data lives in `data/users.json` and `data/notes.json`
- This is intentionally simple so you can understand every piece of the MVC + auth flow
