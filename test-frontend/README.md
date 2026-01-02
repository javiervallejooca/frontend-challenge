# Frontend Project

This is a React-based frontend application built with TypeScript and Vite. It serves as a user management interface with integrated API communication.

## 🚀 Getting Started

### Prerequisites

- Node.js (version 18 or higher recommended)
- npm 

### Installation

1.  **Clone the repository**:
    ```bash
    git clone <repository-url>
    cd frontend
    ```

2.  **Install dependencies**:
    ```bash
    npm install
    ```

3.  **Environment Setup**:
    Create a `.env` file in the root directory (if it doesn't already exist) and add the following:
    ```env
    VITE_API_BASE_URL=http://localhost:3001/api
    ```

### Running the Project

- **Development Mode**:
  ```bash
  npm run dev
  ```
- **Build for Production**:
  ```bash
  npm run build
  ```
- **Preview Production Build**:
  ```bash
  npm run preview
  ```

## 🛠️ Technical Overview

### Core Framework
The project uses **React** (v19) for building the user interface, leveraging **TypeScript** for type safety and **Vite** as the build tool for a fast development experience.

### Styling
All global and component styles are managed within the `index.css` file. This centralized approach ensures consistent styling across the application without the need for additional CSS-in-JS libraries.

### Error Handling
The application includes a global `ErrorBoundary` component (located in `src/components/shared/ErrorBoundary.tsx`) to capture and handle rendering errors gracefully, preventing the entire app from crashing and providing a better user experience.

### API Integration & Data Mapping
- Data is fetched from the backend API defined via `VITE_API_BASE_URL`.
- The application maps raw API responses into internal data structures (typings can be found in `src/types`) to ensure consistency and type safety throughout the codebase.
- API service logic is centralized in the `src/services` directory.


