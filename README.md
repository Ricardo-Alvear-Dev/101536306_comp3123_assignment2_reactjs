# Employee Management System

## Project Information

- Course: COMP3123 – Full Stack Development I
- Assignment: Assignment 2
- Student Name: Ricardo Alvear
- Student ID: 101536306

## Project Overview

The Employee Management System is a full-stack MERN application that allows authenticated users to create, view, update, search and delete employee records. Users can also upload employee profile pictures and manage their own employee records through a responsive web interface.

## Technologies Used

### Frontend

- React
- Vite
- React Router DOM
- TanStack Query
- Axios
- Tailwind CSS
- Zod
- React Hot Toast

### Backend

- Node.js
- Express.js
- TypeScript
- MongoDB
- Mongoose
- JSON Web Tokens (JWT)
- bcrypt
- Zod
- Multer
- Sharp
- Helmet
- Express Rate Limit

## Features

### Authentication

- User registration and login
- Password hashing
- JWT-based authentication
- Persistent authentication after refreshing
- Protected frontend routes
- Automatic logout when authentication is rejected
- Account-specific employee records

### Employee Management

- Create employees
- View employee records
- View individual employee details
- Update employee information
- Delete employees with confirmation
- Search employees by department and position
- Debounced search requests

### Image Management

- Employee profile picture uploads
- Image previews
- JPEG, PNG and WebP support
- Maximum upload size of 2 MiB
- Backend image validation and processing
- Image replacement
- Placeholder initials for employees without pictures

### User Interface

- Responsive design
- Loading indicators
- Error and empty states
- Form validation
- Success and error notifications
- Accessible navigation and form controls

## Installation and Setup

### Prerequisites

- Node.js and npm
- MongoDB
- Git

### Backend Setup

Navigate to the backend directory:

`cd api`

Install dependencies:

`npm install`

Copy `.env.example` to `.env` and configure the required environment variables.

Environment variables:

| Variable | Purpose |
|---|---|
| PORT | Express server port |
| MONGODB_URI | MongoDB connection string |
| JWT_SECRET | Secret used to sign JWTs |
| CORS_ORIGIN | Allowed frontend origin |

Start the backend:

`npm run dev`

The backend runs at http://localhost:3000.

### Frontend Setup

Navigate to the frontend directory:

`cd frontend`

Install dependencies:

`npm install`

Copy `.env.example` to `.env`.

Configure the following environment variable:

`VITE_API_URL=http://localhost:3000/api/v1`

Start the frontend:

`npm run dev`

The frontend runs at http://localhost:5137.

Vite was selected because it provides a fast development server, hot module replacement and an optimized production build process.

## Frontend Routes

| Route | Access | Description |
|---|---|---|
| /login | Public | User login |
| /signup | Public | User registration |
| /employees | Protected | Employee list and search |
| /employees/add | Protected | Create an employee |
| /employees/:id | Protected | Employee details |
| /employees/:id/edit | Protected | Update an employee |
| * | Public | Not Found page |

## Backend API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/v1/user/signup | Register a user |
| POST | /api/v1/user/login | Authenticate a user |
| GET | /api/v1/emp/employees | Retrieve employees |
| POST | /api/v1/emp/employees | Create an employee |
| GET | /api/v1/emp/employees/:eid | Retrieve an employee |
| PATCH | /api/v1/emp/employees/:eid | Update an employee |
| DELETE | /api/v1/emp/employees?eid=:id | Delete an employee |
| GET | /api/v1/emp/employees/search | Search employees |
| GET | /health | Backend health check |

Employee endpoints require a valid JWT in the Authorization header.

## Application Architecture

The React frontend communicates with the Express backend through REST API requests using a shared Axios instance.

The backend handles authentication, authorization, validation, business logic and database operations. MongoDB stores user and employee information.

TanStack Query manages server state, API requests and cache invalidation. React Context manages authentication state.

## Authentication and Security

Passwords are hashed using bcrypt before being stored in MongoDB.

JWTs are stored in localStorage to preserve authentication after refreshing the browser. Axios request interceptors automatically attach the JWT to protected API requests.

When the backend rejects an authenticated request with a 401 response, the frontend clears the session and redirects the user to the login page.

Employee database operations are scoped to the authenticated user's ID to prevent unauthorized access to other users' records.

Additional security measures include:

- Helmet security headers
- CORS configuration
- Request rate limiting
- Backend input validation
- File type and size validation
- Environment variables for sensitive configuration

### localStorage vs. HTTP-only Cookies

localStorage provides a straightforward way to persist JWTs, but JavaScript can access stored tokens, making them vulnerable to theft through cross-site scripting attacks.

HTTP-only cookies prevent JavaScript from directly reading authentication tokens. They are generally preferable for production applications when combined with HTTPS, appropriate SameSite settings and CSRF protection.

This project uses localStorage for authentication. Logout removes the local session but does not revoke an already issued JWT on the server.

## Production Build

Navigate to the frontend directory and run:

`npm run build`

To preview the production build locally, run:

`npm run preview -- --port 5137 --strictPort`

## Future Improvements

- HTTP-only cookie authentication
- Server-side token revocation
- Cloud-based image storage
- Pagination and sorting
- Advanced employee filtering
- Automated frontend and backend tests
- Continuous integration and deployment

## AI Assistance

ChatGPT was used to assist with implementation guidance, code examples, debugging, authentication, frontend integration, validation and documentation. AI-generated suggestions were used during development and should be reviewed and tested before submission.
