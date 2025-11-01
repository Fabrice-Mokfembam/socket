# Chat Application Backend

A real-time chat application backend built with Node.js, Express, Socket.io, and MongoDB.

## Features

- Real-time messaging with Socket.io
- Room-based chat support
- Typing indicators
- Message persistence with MongoDB
- RESTful API for message history

## Setup Instructions

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Environment Configuration**
   Create a `.env` file in the root of the backend folder with the following:
   ```
   PORT=5000
   MONGODB_URI=your_mongodb_connection_string_here
   NODE_ENV=development
   ```

3. **Start the Server**
   ```bash
   # Development mode (with nodemon)
   npm run dev
   
   # Production mode
   npm start
   ```

## Socket.io Events

### Client to Server:
- `join-room` - Join a chat room
- `leave-room` - Leave a chat room
- `send-message` - Send a message to a room
- `typing` - Send typing indicator

### Server to Client:
- `user-joined` - Notify when a user joins
- `user-left` - Notify when a user leaves
- `receive-message` - Receive a new message
- `user-typing` - Receive typing indicator

## API Endpoints

- `GET /api/messages/:room` - Get message history for a room
- `POST /api/messages` - Save a message (optional)

## Project Structure

```
backend/
├── config/
│   └── database.js      # MongoDB connection configuration
├── models/
│   └── Message.js       # Message schema model
├── routes/
│   └── messages.js      # Message API routes
├── server.js            # Main server file
├── package.json
└── .env                 # Environment variables (create this)
```

