# Chat Application Frontend

A modern, real-time chat application built with React, TypeScript, TailwindCSS, Socket.io, and React Router.

## Features

- 🚀 Real-time messaging with Socket.io
- 🎨 Modern UI with TailwindCSS
- 🏠 Room-based chat system
- ⌨️ Typing indicators
- 💾 Local storage for username persistence
- 📱 Responsive design
- 🔄 Connection status indicators
- ⚡ Fast and optimized

## Project Structure

```
frontend/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── ChatHeader.tsx
│   │   ├── Layout.tsx
│   │   ├── MessageInput.tsx
│   │   └── MessageList.tsx
│   ├── context/            # React Context providers
│   │   └── SocketContext.tsx
│   ├── hooks/              # Custom React hooks
│   │   └── useLocalStorage.ts
│   ├── lib/                # Configuration and constants
│   │   └── constants.ts
│   ├── pages/              # Page components
│   │   ├── ChatRoom.tsx
│   │   ├── Home.tsx
│   │   └── Login.tsx
│   ├── router/             # React Router configuration
│   │   └── index.tsx
│   ├── services/           # API and Socket services
│   │   ├── api.ts
│   │   └── socket.ts
│   ├── types/              # TypeScript type definitions
│   │   └── index.ts
│   ├── utils/              # Utility functions
│   │   └── formatTime.ts
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
```

## Setup

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Environment Variables** (Optional)
   Create a `.env` file if you need to customize the backend URL:
   ```env
   VITE_API_URL=http://localhost:5000
   VITE_SOCKET_URL=http://localhost:5000
   ```

3. **Start Development Server**
   ```bash
   npm run dev
   ```

## Routes

- `/login` - Login page to enter username
- `/` - Home page with room selection
- `/chat/:room` - Chat room (e.g., `/chat/general`)

## Socket.io Events

### Client → Server:
- `join-room` - Join a chat room
- `leave-room` - Leave a chat room
- `send-message` - Send a message
- `typing` - Send typing indicator

### Server → Client:
- `receive-message` - Receive new message
- `user-joined` - User joined notification
- `user-left` - User left notification
- `user-typing` - Typing indicator

## Technologies Used

- **React 19** - UI library
- **TypeScript** - Type safety
- **React Router DOM** - Routing
- **Socket.io Client** - Real-time communication
- **TailwindCSS** - Styling
- **Vite** - Build tool
