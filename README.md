# TrendPulse – Phase 2 Demo (JavaScript Project)

## 📌 Overview
TrendPulse is a small JavaScript demo project that simulates fetching and analyzing social media posts.

It demonstrates important JavaScript concepts such as:
- Async/Await & Promises
- setTimeout / setInterval
- Safe data handling (optional chaining & nullish coalescing)
- Regex text analysis
- Object manipulation
- Date formatting

---

## ⚙️ How It Works

The project uses a fake in-memory database of posts:

- Each post contains:
  - Author info (name, email, verification status)
  - Content (text with hashtags and mentions)
  - Engagement stats (likes, shares, comments)
  - Creation date

---

## 🚀 Main Features

### 1. Fetch Post by ID (Simulated API)
`js
fetchPostById(id)