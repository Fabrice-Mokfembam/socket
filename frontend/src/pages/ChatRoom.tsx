import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useSocket } from '../context/SocketContext';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { fetchMessages } from '../services/api';
import { ChatHeader } from '../components/ChatHeader';
import { MessageList } from '../components/MessageList';
import { MessageInput } from '../components/MessageInput';

export const ChatRoom = () => {
  const { room = 'general' } = useParams<{ room: string }>();
  const navigate = useNavigate();
  const [username] = useLocalStorage<string>('username', '');
  const [isLoading, setIsLoading] = useState(true);
  const { joinRoom, leaveRoom, clearMessages, sendMessage } = useSocket();

  useEffect(() => {
    if (!username) {
      navigate('/login');
      return;
    }

    // Join room when component mounts
    joinRoom(room);

    // Load message history
    const loadMessages = async () => {
      try {
        await fetchMessages(room);
        // Note: In a real app, you'd merge these with socket messages
        // For now, we'll let socket messages handle new ones
        setIsLoading(false);
      } catch (error) {
        console.error('Error loading messages:', error);
        setIsLoading(false);
      }
    };

    loadMessages();

    return () => {
      leaveRoom(room);
      clearMessages();
    };
  }, [room, username, navigate, joinRoom, leaveRoom, clearMessages]);

  if (!username) {
    return null;
  }

  const handleLeave = () => {
    leaveRoom(room);
    navigate('/');
  };

  const handleSendMessage = (message: string) => {
    sendMessage(room, message, username);
  };

  return (
    <div className="flex flex-col h-screen bg-gray-50">
      <ChatHeader room={room} username={username} onLeave={handleLeave} />
      
      {isLoading ? (
        <div className="flex-1 flex items-center justify-center">
          <div className="text-gray-400">Loading messages...</div>
        </div>
      ) : (
        <MessageList currentUsername={username} />
      )}
      
      <MessageInput
        room={room}
        username={username}
        onSendMessage={handleSendMessage}
      />
    </div>
  );
};

