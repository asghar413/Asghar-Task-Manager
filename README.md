# Team Task Manager

A full-stack (MERN) web application for managing team projects and tracking tasks. 

## Tech Stack
- **Frontend**: React.js, React Router DOM, Axios
- **Backend**: Node.js, Express.js
- **Database**: MongoDB & Mongoose
- **Authentication**: JWT (JSON Web Tokens) & bcryptjs

## Features
- **User Authentication**: Secure signup and login functionality.
- **Project Management**: Create and manage different projects.
- **Task Tracking**: Add tasks to projects and track their progress.

## Getting Started

### Prerequisites
- Node.js installed on your local machine.
- A MongoDB cluster or local MongoDB instance.

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/asghar-ethara/Task-Manager-Asghar.git
   cd Task-Manager-Asghar
   ```

2. **Install Backend Dependencies**
   ```bash
   npm install
   ```

3. **Install Frontend Dependencies**
   ```bash
   cd frontend
   npm install
   ```

4. **Environment Variables**
   Create a `.env` file in the root directory (where `server.js` is located) and add the following variables:
   ```env
   MONGO_URL=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret_key
   ```

### Running the Application

1. **Start the Backend Server** (from the root directory)
   ```bash
   npm run dev
   ```
   *The backend will run on `http://localhost:5000`*

2. **Start the Frontend Application** (from the `frontend` directory)
   ```bash
   npm start
   ```
   *The frontend will run on `http://localhost:3000` and proxy API requests to the backend.*
