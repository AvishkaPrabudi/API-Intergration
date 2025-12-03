# API Integration Task - MongoDB Setup Guide

## Overview
This project saves user data to MongoDB. The backend is a Node.js/Express server that connects to MongoDB at `localhost:27017`.

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (running locally on port 27017)
- npm or yarn

### Backend Setup

1. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start MongoDB** (if not running):
   ```bash
   # Windows (if MongoDB is installed)
   mongod
   
   # Or use Docker
   docker run -d -p 27017:27017 --name mongodb mongo:latest
   ```

4. **Start the backend server:**
   ```bash
   npm start
   # or for development with auto-reload
   npm run dev
   ```

   The server will run on `http://localhost:5000`

### Frontend Setup

1. **Navigate to frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the frontend development server:**
   ```bash
   npm run dev
   ```

   The app will run on `http://localhost:5173` (or another available port)

## API Endpoints

### Users
- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get a single user by ID
- `POST /api/users` - Create a new user
- `PUT /api/users/:id` - Update a user
- `DELETE /api/users/:id` - Delete a user
- `GET /api/health` - Health check

### User Schema
```json
{
  "firstName": "string (required, min 2 chars)",
  "lastName": "string (required, min 2 chars)",
  "email": "string (required, unique, valid email)",
  "age": "number (required, 18-100)",
  "gender": "enum: male | female | other (required)"
}
```

## Features

✅ Add users through the form
✅ Edit existing users
✅ Delete users
✅ View all users in a table with pagination
✅ Filter users by email
✅ Data persists in MongoDB
✅ Form validation with Zod schema

## Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running: `mongod`
- Check if port 27017 is accessible
- Verify `MONGODB_URI` in `.env` file

### CORS Error
- Backend should accept requests from frontend (CORS is enabled)
- If issues persist, update `backend/server.js` CORS settings

### API Not Responding
- Check if backend server is running on port 5000
- Verify `API_BASE_URL` in `frontend/src/stores/useUserStore.ts`

## Database

MongoDB will automatically create:
- Database: `api_integration`
- Collection: `users`

You can view data using MongoDB Compass or the MongoDB shell:
```bash
mongosh
use api_integration
db.users.find()
```

## Environment Variables

### Backend (.env)
```
MONGODB_URI=mongodb://localhost:27017
DB_NAME=api_integration
PORT=5000
NODE_ENV=development
```

### Frontend
No additional env vars needed, but verify `API_BASE_URL` in store matches backend URL.
