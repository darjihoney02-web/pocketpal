# 💜 PocketPal — Smart Expense Tracker

\<p align="center">
&#x20; \<img src="assets/pocketpal-banner.webp" alt="PocketPal — Track Smart. Spend Smarter." width="100%">
\</p>

\<p align="center">
&#x20; \*\*Track Smart. Spend Smarter.\*\*
&#x20; \<br>
&#x20; A premium expense tracker with a modern interface and smart financial insights.
\</p>

\<p align="center">
&#x20; \<a href="[https://darjihoney02-web.github.io/pocketpal/](https://darjihoney02-web.github.io/pocketpal/)">
&#x20;   🚀 \<strong>LIVE DEMO\</strong>
&#x20; \</a>
&#x20; \&nbsp;\&nbsp;|\&nbsp;\&nbsp;
&#x20; \<a href="[https://github.com/darjihoney02-web/pocketpal](https://github.com/darjihoney02-web/pocketpal)">
&#x20;   ⭐ \<strong>STAR REPOSITORY\</strong>
&#x20; \</a>
\</p>

\<p align="center">
&#x20; \<img src="[https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white](https://img.shields.io/badge/HTML5-E34F26?style=flat-square\&logo=html5\&logoColor=white)" alt="HTML5">
&#x20; \<img src="[https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white](https://img.shields.io/badge/CSS3-1572B6?style=flat-square\&logo=css3\&logoColor=white)" alt="CSS3">
&#x20; \<img src="[https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square\&logo=javascript\&logoColor=black)" alt="JavaScript">
&#x20; \<img src="[https://img.shields.io/badge/Node.js-339933?style=flat-square&logo=nodedotjs&logoColor=white](https://img.shields.io/badge/Node.js-339933?style=flat-square\&logo=nodedotjs\&logoColor=white)" alt="Node.js">
&#x20; \<img src="[https://img.shields.io/badge/Express.js-000000?style=flat-square&logo=express&logoColor=white](https://img.shields.io/badge/Express.js-000000?style=flat-square\&logo=express\&logoColor=white)" alt="Express">
&#x20; \<img src="[https://img.shields.io/badge/Supabase-3ECF8E?style=flat-square&logo=supabase&logoColor=white](https://img.shields.io/badge/Supabase-3ECF8E?style=flat-square\&logo=supabase\&logoColor=white)" alt="Supabase">
\</p>

---

## 📌 About PocketPal

PocketPal is a personal expense tracking application designed to make everyday money management simpler, smarter, and more organized.

It provides users with a convenient way to record expenses, organize spending by category, manage budgets, and understand their financial habits through visual insights.

Built with a modern frontend and a Node.js backend integrated with Supabase, PocketPal is also a practical full-stack development project focused on real-world application development.

**Our philosophy: Track every rupee. Spend with intent.**

## ✨ Features

- **Expense Management** — Add, view, edit, and delete expenses.
- **User Authentication** — User authentication using Supabase Auth.
- **Personal Expense Records** — Associate expense records with authenticated users.
- **Category Management** — Organize expenses into different categories.
- **Budget Interface** — Dedicated interface for budget management.
- **Visual Analytics** — Understand spending through graphical representations.
- **Modern UI** — Clean interface with a focus on usability.
- **Responsive Design** — Designed to work across different screen sizes.

## 🛠️ Tech Stack

| Technology   | Purpose                          |
| ------------ | -------------------------------- |
| HTML5        | Frontend structure               |
| CSS3         | Styling and responsive interface |
| JavaScript   | Frontend functionality           |
| Chart.js     | Data visualization               |
| Node.js      | Backend runtime                  |
| Express.js   | REST API development             |
| Supabase     | Database and authentication      |
| PostgreSQL   | Relational database              |
| dotenv       | Environment variable management  |
| Git & GitHub | Version control                  |

## 🏗️ Project Architecture

PocketPal follows a frontend-backend architecture.

```text
          USER
            |
            v
     FRONTEND (HTML/CSS/JS)
            |
            | HTTP Requests
            v
       EXPRESS API
            |
            | Authentication
            v
        SUPABASE
            |
            v
       PostgreSQL
```

The frontend handles user interaction, while the Express backend processes API requests and communicates with Supabase.

## 📂 Project Structure

```text
pocketpal/
│
├── assets/
│   └── pocketpal-banner.webp
│
├── backend/
│   ├── server.js
│   ├── package.json
│   ├── package-lock.json
│   └── .gitignore
│
├── index.html
├── .gitignore
└── README.md
```

## 🚀 Getting Started

Follow the instructions below to run PocketPal locally.

### Prerequisites

Make sure you have:

- [Node.js](https://nodejs.org/) installed.
- npm (included with Node.js).
- A [Supabase](https://supabase.com/) account.
- A code editor such as [Visual Studio Code](https://code.visualstudio.com/).

### 1. Clone the Repository

```bash
git clone https://github.com/darjihoney02-web/pocketpal.git
```

Navigate into the project:

```bash
cd pocketpal
```

### 2. Install Backend Dependencies

Navigate to the backend folder:

```bash
cd backend
```

Install the required packages:

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env` file inside the `backend` directory.

Add your Supabase credentials:

```env
SUPABASE_URL=your_supabase_project_url
SUPABASE_SECRET_KEY=your_supabase_secret_key
```

Replace the placeholder values with your actual Supabase project credentials.

**Security note:** Never upload your `.env` file or expose your Supabase secret key in frontend JavaScript or a public repository.

### 4. Configure Supabase

Create a Supabase project and configure the `expenses` table.

Recommended table structure:

| Column     | Data Type   | Configuration         |
| ---------- | ----------- | --------------------- |
| id         | int8        | Primary key, identity |
| title      | text        | Not null              |
| amount     | numeric     | Not null              |
| category   | text        | Not null              |
| created_at | timestamptz | Default: now()        |
| user_id    | uuid        | User ID               |

Enable and configure the authentication providers required by your application.

### 5. Start the Backend

From the `backend` directory:

```bash
npm start
```

The backend runs locally at:

```text
http://localhost:5000
```

To check whether the API is running, visit:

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

### 6. Start the Frontend

Open another terminal in the main project directory.

Run:

```bash
py -m http.server 5500
```

Open the application:

```text
http://127.0.0.1:5500/index.html
```

Keep both the frontend and backend servers running while testing the application.

## 🔌 API Documentation

**Base URL:**

```text
http://localhost:5000
```

### Available Endpoints

| HTTP Method | Endpoint            | Description       |
| ----------- | ------------------- | ----------------- |
| GET         | `/`                 | Check API health  |
| GET         | `/api/expenses`     | Retrieve expenses |
| POST        | `/api/expenses`     | Create an expense |
| PUT         | `/api/expenses/:id` | Update an expense |
| DELETE      | `/api/expenses/:id` | Delete an expense |

Protected expense endpoints require authentication using a valid Supabase access token.

### Example: Create an Expense

**Endpoint:**

```http
POST /api/expenses
```

**Request Body:**

```json
{
  "title": "Lunch",
  "amount": 150,
  "category": "Food"
}
```

The backend processes the request and stores the expense in Supabase.

## 🔐 Security

Security is an important part of PocketPal's backend architecture.

- Supabase credentials are managed through environment variables.
- The Supabase secret key remains on the backend.
- Protected API operations use authentication.
- Expense records are associated with authenticated users.
- User-specific access is enforced by the backend.

Never commit credentials, access tokens, or other sensitive information to GitHub.

## 🗺️ Future Improvements

PocketPal is an evolving project. Potential improvements include:

- AI-powered spending insights.
- Smart expense categorization.
- Monthly and yearly financial reports.
- Advanced budget tracking.
- Spending pattern analysis.
- Enhanced dashboard visualizations.
- Production backend deployment.

## 👩‍💻 Developer

**Honey Darji**

BCA Student | Web Developer | AI Explorer

Interested in building practical applications, exploring emerging technologies, and developing solutions to real-world problems.

\<p align="left">   \<a href="[https://github.com/darjihoney02-web](https://github.com/darjihoney02-web)">     \<img src="[https://img.shields.io/badge/GitHub-Honey%20Darji-181717?style=for-the-badge&logo=github](https://img.shields.io/badge/GitHub-Honey%20Darji-181717?style=for-the-badge\&logo=github)" alt="GitHub">   \</a>   \<a href="[https://www.linkedin.com/in/honey-darji-0202S78371](https://www.linkedin.com/in/honey-darji-0202S78371)">     \<img src="[https://img.shields.io/badge/LinkedIn-Connect-0A66C2?style=for-the-badge&logo=linkedin](https://img.shields.io/badge/LinkedIn-Connect-0A66C2?style=for-the-badge\&logo=linkedin)" alt="LinkedIn">   \</a> \</p>

---

\<p align="center">
&#x20; Made with 💜 by \<strong>Honey Darji\</strong>
&#x20; \<br>
&#x20; \<em>Track Smart. Spend Smarter.\</em>
\</p>
