# User Management & System Metrics Dashboard

This project is a full-stack application designed to manage Linux system users and monitor system metrics. It consists of a React-based frontend and a Node.js-based backend.

## 🏗️ System Architecture

The following diagram illustrates the high-level architecture and data flow between the components:

```text
.
├── test-frontend/          # React + Vite Frontend
│   └── src/
│       ├── components/     # UI Components
│       ├── services/       # API Integration
│       ├── hooks/          # Custom React Hooks
│       └── ...
└── test-backend/           # Node.js + Express Backend
    └── server/
        ├── config          # Configuration files
        ├── controllers     # Request Handlers
        ├── helpers         # Helper functions
        ├── repositories    # Data Access Layer
        ├── routes          # API Routes
        └── app.js

```

### Data Flow

```text
Frontend -- "HTTP Request" --> Backend
Backend -- "Read System Data" --> OS
OS -- "System Info" --> Backend
Backend -- "JSON Response" --> Frontend
```

---

## 🚀 Quick Start Guide

Follow these steps to get the project up and running quickly.

### 1. Setup Backend

The backend handles user management and system metrics. On Linux, it requires administrative privileges to interact with system files.

```bash
cd test-backend
npm install
# Run with sudo to allow system file access (e.g., /etc/passwd)
sudo node index.js
```

By default, the backend server runs on http://localhost:3001\_

### 2. Setup Frontend

The frontend provides a modern dashboard to interact with the backend API.

```bash
cd test-frontend
npm install
npm run build
npm run preview
```

_Once running, navigate to the URL provided in the terminal (usually http://localhost:4173) to explore the application._

---

## 🛠️ Technical Overview

### Frontend (React + TypeScript)

- **Framework**: React 19 with Vite for optimal development experience.
- **Type Safety**: Fully integrated TypeScript for robust component interfaces and API data mapping.
- **Styling**: Centralized Vanila CSS in `index.css` for a sleek, consistent design.
- **Resilience**: Global `ErrorBoundary` to gracefully handle runtime rendering issues.
- **Integration**: Services located in `src/services` handle communication with the backend.

### Backend (Node.js + JS)

- **Framework**: Express.js server for handling API requests.
- **Functionality**:
  - **User Management**: Queries and modifies Linux system users (requires root/sudo).
  - **System Metrics**: Provides real-time Linux metrics for monitoring.
- **CORS**: Configured to tightly control access from specific frontend origins.
- **Environment**: Configurable via `.env` for easy deployment adjustments.

---

## 📡 API Endpoints

- **Base URL**: `http://localhost:3001/api`
- **User Management**: `/api/users/v1`
- **System Metrics**: `/api/system/v1`
