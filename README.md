# Task Management App

A full-stack web application built with **Next.js 15 (App Router)** for managing tasks with secure authentication.

## 1️⃣ Tech Stack
- **Framework**: Next.js 15 (App Router)
- **Frontend**: React, Tailwind CSS (Glassmorphism UI)
- **Backend**: Next.js Server Actions & API Routes
- **Database**: MongoDB (via Mongoose)
- **Authentication**: Custom JWT (JSON Web Tokens) via HTTP-only Cookies
- **Language**: JavaScript

## Database Choice
**Database**: MongoDB
- **Reason**: MongoDB was chosen because it provides flexible schema design, easy integration with JavaScript-based stacks, and is suitable for rapid prototyping of CRUD-based applications.

**Backend Note**:
Although the backend is implemented using Next.js API Routes and Server Actions,
it follows a proper client-server architecture with protected APIs and JWT-based authentication.



## 2️⃣ Steps to Run the Project

### Prerequisites
- Node.js installed (v18+ recommended)
- A MongoDB Connection String (Atlas or Local)

### Installation
1.  **Clone/Download** the repository.
2.  **Install Dependencies**:
    ```bash
    npm install
    ```
3.  **Environment Setup**:
    Create a `.env` file in the root directory and add your credentials:
    ```env
    MONGODB_URI=your_mongodb_connection_string
    JWT_SECRET=your_super_secret_key
    ```
4.  **Run Development Server**:
    ```bash
    npm run dev
    ```
5.  **Open Application**:
    Visit [http://localhost:3000](http://localhost:3000)

## 3️⃣ Authentication Explanation
We use a **secure, cookie-based authentication** flow:
1.  **Login**: User credentials are sent to `/api/auth/login`. The server verifies them against the MongoDB database.
2.  **Token Generation**: On success, the server signs a **JWT** (JSON Web Token) containing the `userId`.
3.  **Secure Storage**: This token is stored in an `httpOnly, secure` **cookie** named `auth_token`.
    - *Why?* HttpOnly cookies cannot be accessed by client-side JavaScript, protecting against XSS attacks.
4.  **Middleware Protection**: A `middleware.js` file runs on every request.
    - If a user tries to access `/tasks` without a token, they are redirected to `/login`.
    - If a user tries to access `/login` while already logged in, they are redirected to `/tasks`.
5.  **API verification**: Every backend API route (`GET /api/tasks`, `POST /api/tasks`, etc.) validates the token from the cookie before processing the request.
6.  **Logout**: On logout, the `auth_token` cookie is cleared, immediately ending the session.


## 4️⃣ Assumptions & Limitations
- **Single User Demo**: The app is designed to be multi-user compatible (data is linked to `userId`), but for demonstration, it auto-seeds a default user:
  - **Email**: `abhay@example.com`
  - **Password**: `pass123`
- **Network Dependency**: Since we use MongoDB Atlas (cloud), the app requires an active internet connection to fetch/save data.
- **Session Duration**: The JWT token expires in **1 day**. After that, the user must login again.
