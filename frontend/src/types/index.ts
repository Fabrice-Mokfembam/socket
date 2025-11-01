export interface User {
  id: string;
  username: string;
}

export interface Message {
  userId: string;
  username: string;
  message: string;
  room: string;
  timestamp: string;
}

export interface Room {
  id: string;
  name: string;
  description?: string;
}

export interface TypingIndicator {
  username: string;
  isTyping: boolean;
}

