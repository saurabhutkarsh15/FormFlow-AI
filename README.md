# Hackathon Starter Workspace

A clean, reusable full-stack starter skeleton for a solo hackathon.

## Tech Stack

- **Frontend:** React, Vite, Tailwind CSS
- **Backend:** Node.js, Express, Google GenAI SDK (`@google/genai`)

## Folder Structure

```text
.
├── client/
│   ├── src/
│   │   ├── components/   # Reusable UI components
│   │   ├── pages/        # Page views
│   │   ├── services/     # API client helpers
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── server/
│   ├── routes/           # Express route handlers (includes /api/health)
│   ├── index.js          # Express app entry point
│   └── package.json
├── .env.example          # Example environment variables
├── .gitignore
└── README.md
```

## Setup

### 1. Environment Variables

Copy `.env.example` to `.env` in the project root and fill in values as needed:

```bash
cp .env.example .env
```

On Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

> Do not commit your `.env` file. It is already ignored in `.gitignore`.

### 2. Install Dependencies

If dependencies are not installed yet (for example, on a fresh clone):

```bash
# Backend
cd server
npm install

# Frontend
cd ../client
npm install
```

> **Windows PowerShell note:** If PowerShell blocks `npm` due to script execution policy, use `npm.cmd` instead (for example, `npm.cmd run dev`).

## Running the App

Open two terminal windows (one for the backend, one for the frontend):

### Start the Backend

```bash
cd server
npm run dev
```

The backend runs on `http://localhost:5000` by default.
Health check endpoint: `GET http://localhost:5000/api/health`

### Start the Frontend

```bash
cd client
npm run dev
```

The frontend runs on `http://localhost:5173` by default and proxies `/api` requests to the backend.
