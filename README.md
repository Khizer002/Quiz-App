# Quiz App 🧠

An interactive quiz app built with React and TypeScript. Pick your difficulty and how many questions you want, then answer multiple-choice questions pulled live from the Open Trivia DB API. Track your score as you go and see your final results at the end.

---

## What it does

- Choose quiz **difficulty** — Easy, Medium, or Hard
- Choose **number of questions** before starting
- Questions are fetched live from the **Open Trivia DB** free API
- Answer multiple-choice questions one by one
- Score tracked in real time
- Results screen at the end showing how you did

---

## Why I built this

Good practice for working with a real public API in React — handling fetch calls, loading states, and rendering dynamic data with TypeScript types keeping everything clean. The difficulty/question selection adds a bit of state management complexity that makes it more interesting than a basic static quiz.

---

## Tech Stack

| Technology | Usage |
|------------|-------|
| React | UI and component structure |
| TypeScript | Typed API responses and component props |
| Open Trivia DB API | Live quiz questions source |
| Vite | Build tool and dev server |
| CSS | Styling and responsive layout |

---

## How to run it locally

```bash
git clone https://github.com/KhizerAhmad/Quiz-App.git
cd Quiz-App
npm install
npm run dev
```

Then open [http://localhost:5173](http://localhost:5173) in your browser.

No API key needed — Open Trivia DB is completely free and public.

---

## Project Structure

```
Quiz-App/
│
├── public/
├── src/
│   ├── components/      # Question card, options, score tracker, results
│   ├── types/           # TypeScript interfaces for API response
│   ├── App.tsx
│   └── index.css
├── index.html
├── vite.config.ts
└── package.json
```

---

## API Used

This app uses the [Open Trivia Database](https://opentdb.com/) — a free, community-maintained trivia API with thousands of questions across dozens of categories.

**Example request:**
```
https://opentdb.com/api.php?amount=10&difficulty=medium&type=multiple
```

---

## Features at a glance

- **Difficulty selection** — Easy, Medium, Hard
- **Custom question count** — pick how many questions per session
- **Live API fetch** — fresh questions every time, no hardcoded data
- **Score tracking** — updates after each answer
- **Results screen** — final score summary at the end
- **Responsive UI** — works on mobile and desktop

---

## Available Scripts

```bash
npm run dev        # Start dev server
npm run build      # Build for production
npm run preview    # Preview production build
npm run lint       # Run ESLint
```

---

## Screenshot

<img width="1901" height="939" alt="image" src="https://github.com/user-attachments/assets/e5c6ab54-19c4-41ec-b68d-3a55b08eb62d" />


---

## Author

**Khizer Ahmad** — built this to practice real API integration, TypeScript typing of external data, and managing multi-step quiz state in React.

Feel free to fork it and add categories, a timer, or a leaderboard.
