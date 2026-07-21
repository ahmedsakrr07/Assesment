# TaskFlow - Modern Task Management Application

A feature-rich, high-performance Task Management Web Application built using **Vue 3**, **TypeScript**, and **Pinia**, styled with **Tailwind CSS v4** utilizing `@apply` directives. 

This project was built as a technical assessment, adhering to the best practices in modern web development, UI/UX aesthetics, and clean architecture.

---

## 🚀 Live Demo & Key Features

### 💻 Key Features
* **Full CRUD Operations:** Seamlessly add, edit, view, and delete tasks.
* **Vue Router Integration:** Dedicated task details page (`/task/:id`) with lazy-loaded views.
* **Dynamic Theme Switcher:** Fully functional Light and Dark modes with smooth transitions. User preference is persisted automatically in `localStorage`.
* **Robust API Fetching & Fallback:** Fetches initial task list from the **JSONPlaceholder API** with a simulated delay to showcase the loading state. If the request fails (e.g. offline/firewall blocks), it gracefully falls back to structured local mock data to keep the app 100% operational.
* **Modern Shimmer Loader:** Beautiful skeleton loading cards shown during data fetching.
* **Aesthetic Notification System:** Custom animated `SuccessModal` dialog pops up after adding, editing, or deleting a task, utilizing SVG illustrations and soft colors.
* **Real-time Live Filtering:** Instant task search query filtering combined with status filter tabs (`All`, `Pending`, `In Progress`, `Done`).
* **UX Safety Mechanisms:** Prevent navigation conflicts when clicking task edit/delete buttons inside cards using click event propagation modifiers (`@click.stop`).
* **Clean Code Structure:** Custom component scoped styling is consolidated cleanly in a central `style.css` using Tailwind `@apply` to avoid template clutter.

---

## 🛠️ Technology Stack

* **Core Framework:** Vue 3 (Composition API with `<script setup>` syntax)
* **Language:** TypeScript
* **State Management:** Pinia (Setup store syntax)
* **Routing:** Vue Router (Web hash history for seamless client-side routing)
* **Styling & Design System:** Tailwind CSS v4 + PostCSS + Google Cairo Font
* **Build System:** Vite
* **Typography:** '@fontsource/cairo'

---

## 📂 Project Structure

```bash
src/
├── assets/             # Assets and custom SVG icons (success.svg, hero.png, etc.)
├── components/         # Reusable UI Components
│   ├── AppHeader.vue      # App Header with branding, dark mode toggle, and Add Task button
│   ├── AppSkeleton.vue    # Shimmer loading skeleton loader
│   ├── DeleteConfirm.vue  # Safe task deletion confirmation dialog
│   ├── SuccessModal.vue   # Dynamic event success notification card
│   ├── TaskCard.vue       # Interactive task card displaying task status and actions
│   ├── TaskFilter.vue     # Live search and status filter tab bar
│   └── TaskForm.vue       # Input-validated modal for adding and updating tasks
├── router/             # Vue Router configuration
│   └── index.ts
├── stores/             # Pinia State Management
│   └── taskStore.ts       # Central store managing tasks, loading states, and filters
├── types/              # TypeScript Interfaces
│   └── task.ts            # Type definitions for Tasks
├── views/              # Page Views / Routes
│   ├── HomeView.vue       # Primary dashboard aggregating all features
│   └── TaskDetailView.vue # Detailed layout page for individual tasks
├── App.vue             # Root component handling global configurations (e.g. Theme)
├── main.ts             # Application entry point
└── style.css           # Consolidated global CSS with Tailwind directives
```

---

## ⚙️ How to Run & Build the Project

Follow these simple steps to run the project locally on your machine:

### 1. Clone the repository
```bash
git clone https://github.com/ahmedsakrr07/TaskInterview.git
cd TaskInterview
```

### 2. Install dependencies
```bash
npm install
```

### 3. Run the Development Server
```bash
npm run dev
```
Once the server starts, open **`http://localhost:5173/`** in your browser.

### 4. Build for Production
To generate the optimized production build bundle inside the `dist` folder:
```bash
npm run build
```
