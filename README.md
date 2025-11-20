# Kindly - Mission 30303

A fullstack web application built with Next.js and Tailwind CSS, recreating the [Kindly](https://www.kindly.club/) platform. This project aims to facilitate donations and support for various social initiatives, specifically focusing on school transformation and individual causes.

## 🚀 Tech Stack

- **Framework:** [Next.js 15](https://nextjs.org/) (App Router)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **Font:** [Outfit](https://fonts.google.com/specimen/Outfit) (via `next/font/google`)
- **Icons:** [Heroicons](https://heroicons.com/)

## 📂 Project Structure

This project follows a **Service-Oriented Architecture (SOA)** to ensure scalability and separation of concerns.

```
app/
├── api/              # API Route Handlers (Controllers)
│   ├── causes/       # GET/POST causes
│   └── contact/      # POST contact form
├── causes/           # Causes pages (List & Detail)
├── about/            # About Us page
├── initiatives/      # Initiatives page
└── contact/          # Contact page
components/           # Reusable UI components (Navbar, Hero, StoryCard, etc.)
services/             # Business Logic Layer
│   └── causes.ts     # Logic for fetching/manipulating causes
lib/                  # Data Access Layer & Utilities
│   └── db.ts         # Mock Database Client (Singleton)
types/                # Shared TypeScript Interfaces
```

## ✨ Features

- **Responsive Design:** Fully responsive UI built with Tailwind CSS.
- **Dynamic Routing:** Individual pages for each cause using Next.js dynamic routes (`/causes/[slug]`).
- **API Integration:** Custom API routes for fetching data and handling form submissions.
- **Service Layer:** Business logic is isolated in services, making it reusable and testable.
- **Mock Database:** A simulated database layer that can be easily swapped for a real DB (e.g., Prisma + PostgreSQL).

## 🛠️ Getting Started

1.  **Clone the repository:**
    ```bash
    git clone <repository-url>
    cd my-fullstack-app
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Run the development server:**
    ```bash
    npm run dev
    ```

4.  **Open your browser:**
    Navigate to [http://localhost:3000](http://localhost:3000) to see the application running.

## 📝 License

This project is for educational purposes.
