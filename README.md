# Tiffany Jordan Ministries Website

This is the full stack website for Tiffany Jordan Ministries, built with React (Vite) and Express.js.

## Prerequisites

- Node.js (v14 or higher)
- npm

## How to Run the Project

You need to run **two separate terminals** to start the project: one for the backend server and one for the frontend website.

### Terminal 1: Backend Server (Stable Mode)

This command starts the API server and keeps it running. If it crashes, it will automatically restart.

```bash
npm run start:stable
```

*The server runs on `http://0.0.0.0:3000`.*

### Terminal 2: Frontend Website

This command starts the React website in development mode.

```bash
npm run dev
```

*The website runs on `http://localhost:5173` (or similar).*

## Features

- **Home Page**: Hero section, Mission, About, Resources, Partners, Events.
- **Store**: Shopping cart system with dedicated Cart page.
- **Events**: Registration system.
- **Training**: Courses and waitlist.
- **Contact**: Contact form and newsletter subscription.
- **Backend**: Handles emails (via Ethereal for testing), database (SQLite), and API requests.

## Troubleshooting

- **"Failed to fetch"**: Ensure the Backend Server (Terminal 1) is running.
- **Email not received**: Check the server terminal output for the "Preview URL" (since we are using a test email account).
