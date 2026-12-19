# PocketPal — Smart Expense Tracker

## 🚀 Live Demo

**Try PocketPal here:**  
👉 https://darjihoney02-web.github.io/pocketpal/

**Track every rupee. Spend with intent.**

PocketPal is a full-stack personal expense tracking application designed to help users record expenses, organize spending, and understand their financial habits through a simple, modern interface.

The project combines a responsive frontend, a REST API, user authentication, and a Supabase database.

---

## Overview

Managing everyday expenses can become difficult without a clear picture of where money goes.

PocketPal provides a centralized place to record and manage expenses. It is also a hands-on full-stack development project focused on learning frontend development, REST APIs, authentication, and database integration.

## Features

- **Expense Management** — Add, view, edit, and delete expenses.
- **User Authentication** — Authentication using Supabase Auth.
- **Personalized Data** — Expenses are associated with the authenticated user.
- **Category Organization** — Organize expenses by category.
- **Budget Interface** — Dedicated budget management screen.
- **Spending Analytics** — Visualize expense information using charts.
- **Responsive Interface** — Designed for desktop and mobile screens.

## Tech Stack

| Layer | Technologies |
|---|---|
| Frontend | HTML5, CSS3, JavaScript |
| Charts | Chart.js |
| Backend | Node.js, Express.js |
| Database | Supabase (PostgreSQL) |
| Authentication | Supabase Auth |
| API Communication | REST API |
| Environment Configuration | dotenv |
| Version Control | Git and GitHub |

## Project Structure

```text
pocketpal/
│
├── index.html
├── README.md
├── .gitignore
│
└── backend/
    ├── server.js
    ├── package.json
    ├── package-lock.json
    ├── .gitignore
    └── .env              # Create locally; never commit
```

## Getting Started

Follow these steps to run PocketPal locally.

### Prerequisites

Make sure you have installed:

- [Node.js](https://nodejs.org/)
- [Python](https://www.python.org/) or another local static web server
- A [Supabase](https://supabase.com/) project

### 1. Clone the Repository

```bash
git clone https://github.com/darjihoney02-web/pocketpal.git
cd pocketpal
```

### 2. Configure the Backend

Navigate to the backend directory:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file inside the `backend` directory:

```env
SUPABASE_URL=your_supabase_project_url
SUPABASE_SECRET_KEY=your_supabase_secret_key
```

Replace the placeholder values with your own Supabase project credentials.

**Important:** Never commit your `.env` file or expose your Supabase secret key in frontend code or public repositories.

### 3. Configure the Supabase Database

Create a table named `expenses` with the following columns:

| Column | Type | Configuration |
|---|---|---|
| id | int8 | Primary key, identity |
| title | text | Not null |
| amount | numeric | Not null |
| category | text | Not null |
| created_at | timestamptz | Default: now() |
| user_id | uuid | Authenticated user's ID |

Configure Supabase Authentication for your application.

### 4. Start the Backend Server

From the `backend` directory, run:

```bash
npm start
```

The API will run at:

```text
http://localhost:5000
```

To verify that the server is running, open:

```text
http://localhost:5000
```

Expected response:

```json
{
  "status": "ok",
  "message": "PocketPal API is running!"
}
```

### 5. Start the Frontend

Open another terminal in the project root directory:

```bash
py -m http.server 5500
```

Open the application in your browser:

```text
http://127.0.0.1:5500/index.html
```

Keep both the frontend and backend servers running while testing the application.

## API Documentation

Base URL:

```text
http://localhost:5000
```

All expense endpoints require a valid Supabase access token in the Authorization header.

```http
Authorization: Bearer <access_token>
```

### Available Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | API health check |
| GET | `/api/expenses` | Retrieve user's expenses |
| POST | `/api/expenses` | Create an expense |
| PUT | `/api/expenses/:id` | Update an expense |
| DELETE | `/api/expenses/:id` | Delete an expense |

### Example: Create an Expense

**Request**

```http
POST /api/expenses
Content-Type: application/json
Authorization: Bearer <access_token>
```

**Request Body**

```json
{
  "title": "Lunch",
  "amount": 150,
  "category": "Food"
}
```

The API validates expense details and associates the new record with the authenticated user.

## Security

PocketPal includes backend authentication and basic request validation.

- Verifies Supabase access tokens on protected expense endpoints.
- Associates expense records with authenticated user IDs.
- Restricts update and delete operations to the requesting user's records.
- Keeps the Supabase secret key on the backend.
- Uses environment variables for sensitive backend configuration.

## Current Development Status

PocketPal is being developed as a full-stack learning and portfolio project.

The local backend and Supabase integration have been implemented. Further improvements, testing, and deployment configuration are ongoing.

## Future Improvements

- Enhanced financial insights.
- Improved budget tracking.
- More detailed analytics and reports.
- Additional testing and validation.
- Production backend deployment.

## Developer

**Honey Darji**

BCA Student | Web Development | AI & Technology Enthusiast

- GitHub: [@darjihoney02-web](https://github.com/darjihoney02-web)
- Portfolio: [Personal Portfolio](https://darjihoney02-web.github.io/Personal_Porfolio/)

---

If you find this project useful, consider giving the repository a ⭐.

**Built with curiosity, consistency, and a passion for learning.**
