<div align="center">

# ⚡ CodeVector

### Practise DSA. Track progress. Get AI feedback.

A full-stack coding practice platform with 2,913 problems, an in-browser editor and Gemini-powered code review.

![Node](https://img.shields.io/badge/Node.js-20.19+-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-7-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Express](https://img.shields.io/badge/Express-5-000000?style=for-the-badge&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose-47A248?style=for-the-badge&logo=mongodb&logoColor=white)

[Features](#-features) · [Quick start](#-quick-start) · [Structure](#%EF%B8%8F-project-structure) · [API](#-api) · [Limitations](#%EF%B8%8F-known-limitations)

</div>

---

## ✨ Features

| | Feature | What you get |
|:-:|---|---|
| 📚 | **DSA Tracker** | 2,913 problems (763 Easy · 1,464 Medium · 686 Hard) with topic filters, search and Solved / Revision status |
| 💻 | **Code editor** | Monaco editor with a timer, sample test runs and submissions |
| 🤖 | **AI code review** | Time and space complexity, improvements, edge cases and an interview-style explanation |
| 📊 | **Dashboard** | Solved counts, activity heatmap, streak, top topics, today's focus and recent activity |
| 📝 | **Notes** | Your accepted solutions, plus personal notes and Excalidraw sketches saved in your browser |
| 🎨 | **Whiteboard** | Sketch your approach beside the editor |
| 🔐 | **Accounts** | Email and password or Google sign-in, with JWT in an httpOnly cookie |

### Language support

| Language | Status |
|---|---|
| JavaScript | ✅ Supported |
| Python | ✅ Supported (needs the `python` command on the server) |
| C++ | 🚧 In progress |
| Java | 🚧 In progress |

---

## 🧱 How it works

```mermaid
flowchart LR
    A[React + Vite] -->|REST + cookie| B[Express API]
    B --> C[(MongoDB)]
    B --> D[Question bank<br/>JSON files]
    B --> E[Code runner<br/>Node / Python]
    B --> F[Gemini API]
```

---

## 🚀 Quick start

### You need

- Node.js **20.19+** or **22.12+**
- Python 3, available as `python`
- A MongoDB database (local or Atlas)
- A [Gemini API key](https://aistudio.google.com/app/apikey) for AI review
- A Google OAuth client ID for Google sign-in (optional)

### 1. Clone and install

```bash
git clone https://github.com/Rajjj108/CodeVector.git
cd CodeVector
npm install
cd client
npm install
cd ..
```

### 2. Configure

<details open>
<summary><b>server/.env</b></summary>

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=a_long_random_string
GEMINI_API_KEY=your_gemini_api_key
GOOGLE_CLIENT_ID=your_google_client_id
# NODE_ENV=production   (set this when deployed)
```

</details>

<details open>
<summary><b>client/.env</b></summary>

```env
# No /api at the end
VITE_API_URL=http://localhost:5000
```

</details>

> For Google sign-in with your own project, also replace the client ID in `client/src/main.jsx`.
> When deploying, add your frontend's address to the CORS list in `server/server.js`.

### 3. Run

Run these from the project's top folder, in two terminals.

```bash
# Terminal 1: backend
npm run dev
```

```bash
# Terminal 2: frontend
cd client
npm run dev
```

Open **http://localhost:5173**

---

## 🗂️ Project structure

```text
CodeVector/
├── client/                 React + Vite frontend
│   └── src/
│       ├── pages/          Landing, Login, Signup, Dashboard, DsaTracker, CodeEditor, Notes
│       ├── components/     Dashboard, editor, tracker and layout components
│       ├── context/        Authentication state
│       ├── hooks/          Responsive helpers
│       └── api/            API helpers
├── server/                 Express backend
│   ├── controllers/        Request logic, including the code judge
│   ├── routes/             API routes
│   ├── models/             Mongoose schemas
│   ├── middleware/         Auth and rate limiting
│   ├── judge/              Command runner
│   ├── utils/              Gemini and search
│   ├── scripts/            Question bank build tools
│   ├── data/question-bank/ Problems and indexes
│   └── server.js           Entry point
└── package.json            Backend dependencies and scripts
```

---

## 🔌 API

| Route | Purpose | Login |
|---|---|:-:|
| `/api/auth/*` | Sign up, log in, Google, log out, current user | Partly |
| `/api/questions`, `/api/search`, `/api/meta/topics` | Browse and search problems | No |
| `/api/code/run` | Run sample tests | Yes |
| `/api/submissions/*` | Submit and list solutions | Yes |
| `/api/progress/*` | Problem status | Yes |
| `/api/dashboard/*`, `/api/analytics/heatmap` | Dashboard data | Yes |
| `/api/ai/analyze` | AI code review | Yes |

---

## ⚠️ Known limitations

- **Code execution is not sandboxed.** Submitted code runs directly on the server. Do not host this for untrusted users without adding isolation.
- Submissions are currently checked against the sample cases only.
- C++ and Java do not yet run the provided starter code.
- Streak days follow the server's time zone.
- Personal notes stay in one browser and are not synced.

---

## 🤝 Contributing

1. Fork the repository
2. Create a branch: `git checkout -b feat/your-feature`
3. Commit and push
4. Open a pull request

## 📄 License

ISC, as declared in `package.json`.

<div align="center">

**Built by Mayank Raj**

⭐ Star the repo if it helps your preparation

</div>