# 🚀 Scalable Next.js Authentication & Dashboard Architecture

![Next.js](https://img.shields.io/badge/Next.js-14-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![Redux Toolkit](https://img.shields.io/badge/Redux_Toolkit-764ABC?style=for-the-badge&logo=redux&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Zod](https://img.shields.io/badge/Zod-3E67B1?style=for-the-badge&logo=zod&logoColor=white)



## 📌 Overview
A robust, production-ready authentication and dashboard system built with Next.js App Router. This project demonstrates advanced frontend architecture, focusing on scalability, clean code principles, and optimal user experience. It features secure routing, centralized state management, strict type safety, and robust form validation.

## ✨ Key Features
* **Advanced Routing & Protection:** Utilizes Next.js Edge Middleware for secure route protection, handling token verification before rendering.
* **Feature-Sliced Architecture:** Clean separation of concerns using Route Groups `(auth)`, `(admin)` and modular component design (`ui`, `shared`, `layouts`).
* **State Management & Data Fetching:** Integrated **RTK Query** for efficient API communication, caching, and state synchronization.
* **Strict Validation:** Form inputs and API payloads are strictly validated using **Zod** schemas (`login.schema.ts`, `register.schema.ts`).
* **Type Safety:** 100% TypeScript coverage with centralized interfaces (`authTypes.ts`).
* **Modern UI:** Responsive and accessible components styled with Tailwind CSS (integrated with `components.json` for UI library modularity).

## 📂 Architecture Highlights
The project structure is designed for enterprise-level scalability:
```text
src/
├── app/
│   ├── (admin)/dashboard/   # Protected routes
│   └── (auth)/              # Public authentication routes
├── components/
│   ├── ui/                  # Reusable atomic UI components
│   ├── shared/              # Cross-feature components
│   └── layouts/             # Page wrappers and layout structures
├── lib/
│   ├── redux/               # Global store & RTK Query APIs
│   ├── types/               # Global TypeScript interfaces
│   ├── validations/         # Schema validation files (Zod)
│   └── utils/               # Helper functions & cookie management
└── middleware.ts            # Edge middleware for route guarding

🛠️ Getting Started
Prerequisites
Node.js 18.x or later

npm, yarn, or pnpm

Installation
Clone the repository:

Bash
git clone [Your-Repository-URL]
Install dependencies:

Bash
npm install
Environment Setup:
Create a .env.local file in the root directory and add the following variables:

Code snippet
# API Base URL
NEXT_PUBLIC_API_URL=[https://your-api-endpoint.com/api](https://your-api-endpoint.com/api)


Run the development server:

Bash
npm run dev
Open http://localhost:3000 to view it in the browser.

👨‍💻 Author
Mohammed Elhadad

Role: Front-End Software Engineer

LinkedIn: https://www.linkedin.com/in/mohamedg-elhadad/

GitHub: https://github.com/mohamedelhadad-22

If you find this project interesting, feel free to reach out or leave a star! ⭐