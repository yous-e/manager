# UserManager Project

## Overview
UserManager is a web application designed for user management, featuring a Node.js backend API and a React.js frontend dashboard. This application allows administrators to register, authenticate, and manage users efficiently.

## Features
- User registration and authentication
- View and manage user list
- Delete users
- Responsive dashboard built with React

## Project Structure
```
UserManager
├── backend
│   ├── src
│   │   ├── controllers
│   │   ├── models
│   │   ├── routes
│   │   ├── app.js
│   │   └── config
│   ├── package.json
│   └── README.md
├── frontend
│   ├── src
│   │   ├── components
│   │   ├── pages
│   │   ├── App.jsx
│   │   └── index.js
│   ├── package.json
│   └── README.md
└── README.md
```

## Installation

### Backend
1. Navigate to the `backend` directory.
2. Run `npm install` to install dependencies.
3. Set up your database connection in `backend/src/config/db.js`.
4. Start the server with `npm start`.

### Frontend
1. Navigate to the `frontend` directory.
2. Run `npm install` to install dependencies.
3. Start the development server with `npm start`.

## Usage
- Access the frontend dashboard at `http://localhost:3000`.
- Use the API endpoints for user management:
  - `POST /register` - Register a new user
  - `POST /login` - Authenticate a user
  - `GET /users` - Retrieve the list of users
  - `DELETE /users/:id` - Delete a user by ID

## Contributing
Contributions are welcome! Please submit a pull request or open an issue for any enhancements or bug fixes.

## License
This project is licensed under the MIT License.# manager
