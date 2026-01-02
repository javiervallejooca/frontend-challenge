# Backend API

This is the backend API for the user management system.

## Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- npm (comes with Node.js)

## Installation

1. Clone the repository (if you haven't already).
2. Navigate to the backend directory:
   ```bash
   cd test-backend
   ```
3. Install the dependencies:
   ```bash
   npm install
   ```

## Configuration

Ensure you have a `.env` file in the root directory with the following variables:
- `FRONTEND_URL`: The URL of the frontend application.
- `ENDPOINT_CURRENT_VERSION`: The current version of the API (e.g., `v1`).

## Running the API

### Linux (Important)

To run the API on Linux with the necessary permissions to read system users and perform administrative actions, you **must** use `sudo`:

```bash
sudo node index.js
```

### Other Systems

On other systems, you can start the API using:

```bash
npm start
```

## API Endpoints

The API is structured with versioning. The base URL is `http://localhost:3001/api`.

### User Management (`/api/users/v1`)

- `GET /`: Get a list of users.
- `POST /`: Create a new user.
- `PUT /:currentUsername`: Update an existing user.
- `DELETE /:username`: Delete a user.

### System (`/api/system/v1`)

- `GET /`: Get system information.

## CORS Protection

The API includes CORS protection. However, it is configured to allow connections from the following frontend addresses:
- `http://localhost:5173` (defined via `FRONTEND_URL` in `.env`)
- `http://127.0.0.1:5173`
- `http://localhost:4173`
- `http://127.0.0.1:4173`

You can modify these allowed origins in `server/config/cors.js`.

## Appendix: Linux User Restrictions

The following restrictions and validations are enforced by the backend:

### Username Format (user.helper.js)
- **Length**: Must be between **3 and 32 characters**.
- **Character Set**: Only lowercase letters, numbers, underscores (`_`), and hyphens (`-`) are allowed.
- **Starting Characters**: Cannot start with a number or a hyphen.
- **Reserved Names**: System reserved names (e.g., `root`, `bin`, `www-data`, `postgres`, etc.) are prohibited.

### Account Management (user.repository.js)
- **Uniqueness**: Usernames must be unique across the entire system.
- **UID Range**: The application specifically manages "normal" users with **UIDs between 1000 and 60000**.
- **Self-Deletion Protection**: A user cannot delete the account that is currently running the backend process (enforced via `getCurrentUsername`).
- **Persistence**: User creation includes home directory creation (`-m` flag), and deletion includes home directory removal (`-r` flag).


