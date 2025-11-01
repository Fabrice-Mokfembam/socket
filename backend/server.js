const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const cors = require('cors');
const mongoose = require('mongoose');
const Message = require('./models/Message');
const connectDB = require('./config/database');
require('dotenv').config();

const app = express();
const server = http.createServer(app);

// Configure CORS for Socket.io
const io = socketIo(server, {
  cors: {
    origin: "*", // In production, replace with your frontend URL
    methods: ["GET", "POST"]
  }
});

// Middleware
app.use(cors());
app.use(express.json());

// Routes
const messageRoutes = require('./routes/messages');
app.use('/api/messages', messageRoutes);

// MongoDB Connection
connectDB();

// Basic route
app.get('/', (req, res) => {
  res.json({ message: 'Chat Application API is running!' });
});

// Socket.io connection handling
io.on('connection', (socket) => {
  console.log('User connected:', socket.id);

  // Handle user joining a room
  socket.on('join-room', (room) => {
    socket.join(room);
    console.log(`User ${socket.id} joined room: ${room}`);
    io.to(room).emit('user-joined', { userId: socket.id, room });
  });

  // Handle user leaving a room
  socket.on('leave-room', (room) => {
    socket.leave(room);
    console.log(`User ${socket.id} left room: ${room}`);
    io.to(room).emit('user-left', { userId: socket.id, room });
  });

  // Handle sending messages
  socket.on('send-message', async (data) => {
    const { room, message, username } = data;
    console.log(`Message from ${username} in room ${room}: ${message}`);
    
    const messageData = {
      userId: socket.id,
      username: username || 'Anonymous',
      message,
      room,
      timestamp: new Date().toISOString()
    };
    
    // Save message to database if MongoDB is connected
    try {
      if (mongoose.connection.readyState === 1) {
        const newMessage = new Message({
          room,
          username: username || 'Anonymous',
          message
        });
        await newMessage.save();
      }
    } catch (error) {
      console.error('Error saving message to database:', error.message);
    }
    
    // Broadcast message to all users in the room
    io.to(room).emit('receive-message', messageData);
  });

  // Handle typing indicator
  socket.on('typing', (data) => {
    const { room, username, isTyping } = data;
    socket.to(room).emit('user-typing', {
      username: username || 'Someone',
      isTyping
    });
  });

  // Handle disconnect
  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);
  });
});

// Start server
const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

