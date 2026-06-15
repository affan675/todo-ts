# 📝 Typed Todo List

_A production-grade todo application built with TypeScript, HTML5, and CSS3.  
Persists data with localStorage and enforces strict type safety at compile time._

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?logo=typescript)](https://www.typescriptlang.org/)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![GitHub stars](https://img.shields.io/github/stars/affan675/typed-todo-list?style=social)](https://github.com/affan675/typed-todo-list)
[![GitHub forks](https://img.shields.io/github/forks/affan675/typed-todo-list?style=social)](https://github.com/affan675/typed-todo-list)
[![GitHub issues](https://img.shields.io/github/issues/affan675/typed-todo-list)](https://github.com/affan675/typed-todo-list/issues)
[![Last commit](https://img.shields.io/github/last-commit/affan675/typed-todo-list)](https://github.com/affan675/typed-todo-list/commits/main)

---

## 📑 Table of Contents

- [Overview](#-overview)
- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Architecture](#-architecture)
- [Installation](#-installation)
- [Usage](#-usage)
- [Roadmap](#-roadmap)
- [Contributing](#-contributing)
- [License](#-license)
- [Author](#-author)
- [Acknowledgements](#-acknowledgements)
- [Support](#-support)

---

## 🔍 Overview

This is my **first TypeScript-native application**, built from scratch without any frameworks. It’s a classic todo list that never crashes because of a wrong data type. TypeScript enforces the shape of every task at write time – no more accidental `{ text: "Buy milk", completed: "yes" }`.

**Why it exists:**  
- Prove that TypeScript catches bugs before they reach the browser.  
- Demonstrate how to structure a small, maintainable frontend project.  
- Serve as a portfolio piece for my journey from JavaScript to TypeScript.

**Target users:**  
Junior developers learning TypeScript, or anyone who wants a lightweight, type-safe todo app.

**Key value proposition:**  
Zero runtime errors caused by malformed data. Full local‑storage persistence with automatic data validation on load.

---

## ✨ Features

### Core Features
- ✅ Add new tasks with a single click or Enter key  
- ✅ Mark tasks complete / incomplete  
- ✅ Delete tasks individually  
- ✅ Filter by **All**, **Active**, or **Completed**  
- ✅ Data persists across page reloads via `localStorage`  

### Advanced Features
- 🛡 **Full type safety** – TypeScript catches invalid task shapes at compile time  
- 🔒 **XSS prevention** – all user input is escaped before rendering  
- 🧪 **Runtime data validation** – corrupted localStorage is detected and reset  

### Future‑ready Features (see Roadmap)
- 📝 Edit task text inline  
- 📅 Due dates & priority levels (`"low" | "medium" | "high"`)  
- 🌙 Light/Dark mode toggle  
- 📦 Export tasks as JSON  

---

## 🛠 Tech Stack

| Layer       | Technology                                      |
|-------------|-------------------------------------------------|
| **Frontend** | HTML5, CSS3 (Flexbox, Grid), TypeScript         |
| **Storage**  | Browser `localStorage` API                      |
| **Tools**    | TypeScript Compiler (`tsc`), Git, GitHub        |
| **Testing**  | Manual type‑checking (future: Jest + ts‑jest)   |

---

## 🏗 Architecture

### High‑level Overview
```text
User Interface (index.html + styles.css)
│
▼
TypeScript Logic (src/main.ts)
│
├─► Todo Type Definitions
├─► State Management (Array<Todo>)
├─► DOM Manipulation (render, events)
├─► LocalStorage Helpers (save/load with validation)
└─► Filtering Logic
```

The app follows a **simple state‑driven architecture**: the `todos` array is the single source of truth. Every user action updates the array, persists it to `localStorage`, and triggers a re‑render.

### Folder Structure
```text
typed-todo-list/
├── index.html       # Main HTML structure
├── styles.css       # All styling (no frameworks)
├── tsconfig.json    # TypeScript compiler configuration
├── src/
│   └── main.ts      # Entire application logic
└── dist/            # Compiled JavaScript (generated)
    └── main.js
```

---

## ⚙️ Installation

### Prerequisites
- Node.js (v16 or later, includes npm)  
- A modern web browser  

### 1. Clone the repository
```bash
git clone https://github.com/affan675/typed-todo-list.git
cd typed-todo-list
```

### 2. Install TypeScript
```bash
npm install typescript --save-dev
```

### 3. Compile the TypeScript
```bash
npx tsc
# Or, to watch for changes:
npx tsc --watch
```

### 4. Open the app
Simply open `index.html` in your browser, or use a local server:
```bash
npx serve .
```
Then visit `http://localhost:3000`.

---

## 🚀 Usage
1. Type a task in the input field and press **Enter** or click **Add**.
2. Click the **checkbox** to toggle completion.
3. Click the **✖ button** to delete a task.
4. Use the filter buttons (**All / Active / Completed**) to view specific tasks.
5. Refresh the page – all tasks remain, thanks to `localStorage`.

**Example Workflow:**
```text
Add "Learn TypeScript" → Mark it as done → Filter "Completed" → see only the done task → switch to "All" → all tasks visible.
```

---

## 🗺 Roadmap

| Version | Goals |
|---------|-------|
| 1.0     | ✅ Core todo CRUD + localStorage + filters (current) |
| 1.1     | ⏳ Edit task text, due date, priority (union types) |
| 1.2     | ⏳ Dark mode toggle, categories, export/import |
| 2.0     | ⏳ Rewrite with a lightweight framework (React + TypeScript) |

---

## 👥 Contributing
Contributions are welcome! Please follow this workflow:
1. Fork the repository.
2. Create a feature branch: `git checkout -b feat/your-feature`
3. Commit using Conventional Commits:  
   `git commit -m "feat: add edit task functionality"`
4. Push to your fork and open a Pull Request.
5. Ensure your code compiles without errors (`npx tsc --noEmit`).

For major changes, open an issue first to discuss what you’d like to change.

---

## 📜 License
This project is licensed under the MIT License – you’re free to use, modify, and distribute it.

---

## ✍️ Author
**Affan Adil**

- **GitHub**: @affan675
- **LinkedIn**: affan675
- **Portfolio**: affan675.github.io/01_portfolio_v2
- **Email**: affanadil119@gmail.com

---

## 🙏 Acknowledgements
- The TypeScript team for the amazing language
- GitHub for hosting
- The open‑source community for endless inspiration

---

## 🆘 Support
- 🐛 Found a bug? Open an issue
- 💡 Feature request? Create a discussion in the Issues tab
- 📧 Contact directly: affanadil119@gmail.com

<p align="center">
  <br/>
  Maintained with ❤️ by <strong>Affan Adil</strong><br/>
  <em>This project is open‑source and welcomes contributions from everyone.</em>
</p>