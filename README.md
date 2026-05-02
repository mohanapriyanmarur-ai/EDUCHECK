# 🎓 Smart Study Platform

A full-stack web application for school and college students built with Node.js, Express, and vanilla HTML/CSS/JS.

---

## ✨ Features

| Feature | Description |
|--------|-------------|
| 📚 Study Materials | Subject-wise notes on Biology, Physics, Maths, Chemistry |
| ✏️ Answer Writing | Write answers and get word-level AI feedback |
| 🤖 Auto Correction | Highlights correct concepts (green) and missing points |
| ⚡ Quick Quiz | Randomized MCQs with timer, scoring, and review |

---

## 🗂 Project Structure

```
smart-study-platform/
├── server.js          ← Express backend + REST API
├── package.json       ← Node.js dependencies
├── README.md
└── public/
    ├── index.html     ← Main frontend page
    ├── style.css      ← All styles (responsive)
    └── script.js      ← Frontend JavaScript logic
```

---

## 🚀 How to Run Locally

### 1. Prerequisites
- [Node.js](https://nodejs.org/) v16 or higher

### 2. Install dependencies
```bash
cd smart-study-platform
npm install
```

### 3. Start the server
```bash
npm start
```
Or for auto-reload during development:
```bash
npm run dev
```

### 4. Open in browser
Visit: **http://localhost:3000**

---

## 🔌 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/subjects` | List all subjects |
| GET | `/api/materials/:subject` | Topics for a subject |
| GET | `/api/materials/:subject/:topicId` | Full topic content |
| GET | `/api/correction/questions` | Practice questions |
| POST | `/api/correction/check` | Check a student's answer |
| POST | `/api/quiz/generate` | Generate quiz questions |
| POST | `/api/quiz/submit` | Submit quiz and get score |

---

## 📖 How to Use

### Study Materials
1. Click **"📚 Materials"** in the nav bar
2. Select a subject (Biology, Physics, Maths, Chemistry)
3. Click any topic to read the full notes

### Answer Writing
1. Click **"✏️ Answer Writing"** in the nav bar
2. Select a practice question from the dropdown
3. Type your answer in the text area
4. Click **"Check My Answer"** to get instant feedback

### Quick Quiz
1. Click **"⚡ Quick Quiz"** in the nav bar
2. Choose subject, number of questions, and timer
3. Click **"Start Quiz"** and answer each question
4. View your score and detailed review at the end

---

## 🛠 Tech Stack

- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Backend**: Node.js, Express.js
- **Markdown rendering**: marked.js (CDN)
- **Communication**: REST API (JSON)
- **No database required** — all data is in-memory

---

## 📈 Extending the Platform

- **Add subjects**: Extend the `studyMaterials` and `quizQuestions` objects in `server.js`
- **Add a database**: Replace in-memory data with MongoDB or SQLite
- **Add authentication**: Integrate JWT-based login
- **Deploy**: Host on Railway, Render, or any Node.js platform

---

Made with ❤️ for students who want to learn smarter.
