# GoalTracker

A full-stack MERN goal management application that allows users to create, update, delete, and track goals with priority levels, status management, and activity visualization.

## Features

* User Registration & Login

* JWT Authentication

* Secure Password Hashing with bcrypt

* Landing Page

* Create Goals

* Update Goals

* Delete Goals

* Goal Status Tracking

  * Pending
  * In Progress
  * Completed

* Goal Priority Levels

  * Low
  * Medium
  * High

* Search Goals

* Filter Goals by Status

* Sort Goals

  * Newest
  * Oldest
  * Priority
  * Alphabetical

* Pagination

* Activity Heatmap Visualization

* Toast Notifications

* Protected Routes

* Responsive Design

## Tech Stack

### Frontend

* React
* Redux Toolkit
* React Router DOM
* Axios
* React Toastify
* React Icons

### Backend

* Node.js
* Express.js
* MongoDB
* Mongoose
* JWT Authentication
* bcrypt

## Installation

### Clone the Repository

```bash
git clone https://github.com/rupeshp551/goal-tracker.git
cd goal-tracker
```

### Install Backend Dependencies

```bash
cd backend
npm install
```

### Install Frontend Dependencies

```bash
cd ../frontend
npm install
```

## Environment Variables

### Backend

Create a `.env` file inside the `backend` directory:

```env
NODE_ENV=development
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
CLIENT_URL=http://localhost:5173
```

### Frontend

Create a `.env` file inside the `frontend` directory:

```env
VITE_API_URL=http://localhost:5000
```

### Example Files

```text
backend/
├── .env.example

frontend/
├── .env.example
```

## Running the Application

### Run Backend

```bash
cd backend
npm run server
```

### Run Frontend

Open a second terminal:

```bash
cd frontend
npm run dev
```

## Deployment

### Backend (Render)

Set the following environment variables:

```env
NODE_ENV=production
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
CLIENT_URL=your_vercel_frontend_url
```

### Frontend (Vercel)

Set the following environment variable:

```env
VITE_API_URL=your_render_backend_url
```

## Project Structure

```text
backend/
├── config/
├── controllers/
├── middleware/
├── models/
├── routes/

frontend/
├── src/
│   ├── app/
│   ├── components/
│   ├── features/
│   ├── pages/
│   │   ├── Landing.jsx
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   └── Dashboard.jsx
│   └── assets/
```
