import { createContext, useContext, useEffect, useState, useRef } from 'react';
import type { ReactNode } from 'react';
import type { Socket } from 'socket.io-client';
import { socketService } from '../services/socket';
import type { Message, TypingIndicator } from '../types';

interface SocketContextType {
  socket: Socket | null;
  messages: Message[];
  typingUsers: string[];
  isConnected: boolean;
  sendMessage: (room: string, message: string, username: string) => void;
  joinRoom: (room: string) => void;
  leaveRoom: (room: string) => void;
  sendTyping: (room: string, username: string, isTyping: boolean) => void;
  clearMessages: () => void;
}

const SocketContext = createContext<SocketContextType | undefined>(undefined);

export const SocketProvider = ({ children }: { children: ReactNode }) => {
  const [socket, setSocket] = useState<Socket | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [typingUsers, setTypingUsers] = useState<string[]>([]);
  const [isConnected, setIsConnected] = useState(false);
  const typingTimeoutsRef = useRef<Map<string, ReturnType<typeof setTimeout>>>(new Map());
  const currentRoomRef = useRef<string>('');

  // Function to generate dummy messages
  const generateDummyMessages = (room: string): Message[] => {
    const now = Date.now();
    const dummyUsers = ['Alice', 'Bob', 'Charlie', 'Diana'];
    const dummyMessages = [
      'Hey everyone! 👋',
      'How\'s it going?',
      'Just checking in!',
      'This is a great chat room!',
      'Anyone up for a discussion?',
      'Hello from the frontend!',
      'Testing the chat functionality',
      'Looking good so far!',
      'Nice to be here!',
      'What\'s on your mind today?',
    ];

    return Array.from({ length: 5 }, (_, i) => {
      const randomUser = dummyUsers[Math.floor(Math.random() * dummyUsers.length)];
      const randomMessage = dummyMessages[Math.floor(Math.random() * dummyMessages.length)];
      return {
        userId: `user-${i}`,
        username: randomUser,
        message: randomMessage,
        room: room,
        timestamp: new Date(now - (5 - i) * 60000).toISOString(), // Messages from the past 5 minutes
      };
    });
  };

  useEffect(() => {
    const socketInstance = socketService.connect();
    setSocket(socketInstance);
    setIsConnected(socketInstance.connected);

    socketInstance.on('connect', () => {
      setIsConnected(true);
    });

    socketInstance.on('disconnect', () => {
      setIsConnected(false);
    });

    socketInstance.on('receive-message', (message: Message) => {
      setMessages((prev) => [...prev, message]);
    });

    socketInstance.on('user-typing', (data: TypingIndicator) => {
      if (data.isTyping) {
        setTypingUsers((prev) => {
          if (!prev.includes(data.username)) {
            return [...prev, data.username];
          }
          return prev;
        });

        // Clear typing indicator after 3 seconds
        const timeout = setTimeout(() => {
          setTypingUsers((prev) => prev.filter((user) => user !== data.username));
          typingTimeoutsRef.current.delete(data.username);
        }, 3000);

        // Clear existing timeout for this user
        const existingTimeout = typingTimeoutsRef.current.get(data.username);
        if (existingTimeout) {
          clearTimeout(existingTimeout);
        }
        typingTimeoutsRef.current.set(data.username, timeout);
      } else {
        setTypingUsers((prev) => prev.filter((user) => user !== data.username));
        const timeout = typingTimeoutsRef.current.get(data.username);
        if (timeout) {
          clearTimeout(timeout);
          typingTimeoutsRef.current.delete(data.username);
        }
      }
    });

    return () => {
      socketService.disconnect();
      typingTimeoutsRef.current.forEach((timeout) => clearTimeout(timeout));
      typingTimeoutsRef.current.clear();
    };
  }, []);

  const sendMessage = (room: string, message: string, username: string) => {
    if (socket && isConnected) {
      socket.emit('send-message', { room, message, username });
    }
  };

  const joinRoom = (room: string) => {
    // If switching rooms, clear messages first
    if (currentRoomRef.current && currentRoomRef.current !== room) {
      setMessages([]);
    }
    
    currentRoomRef.current = room;
    
    // Add dummy messages for the room
    const dummyMessages = generateDummyMessages(room);
    setMessages(dummyMessages);
    
    if (socket && isConnected) {
      socket.emit('join-room', room);
    }
  };

  const leaveRoom = (room: string) => {
    if (socket && isConnected) {
      socket.emit('leave-room', room);
    }
  };

  const sendTyping = (room: string, username: string, isTyping: boolean) => {
    if (socket && isConnected) {
      socket.emit('typing', { room, username, isTyping });
    }
  };

  const clearMessages = () => {
    setMessages([]);
    currentRoomRef.current = '';
  };

  return (
    <SocketContext.Provider
      value={{
        socket,
        messages,
        typingUsers,
        isConnected,
        sendMessage,
        joinRoom,
        leaveRoom,
        sendTyping,
        clearMessages,
      }}
    >
      {children}
    </SocketContext.Provider>
  );
};

export const useSocket = () => {
  const context = useContext(SocketContext);
  if (context === undefined) {
    throw new Error('useSocket must be used within a SocketProvider');
  }
  return context;
};

