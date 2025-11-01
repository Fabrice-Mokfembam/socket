import { useEffect, useRef } from 'react';
import { useSocket } from '../context/SocketContext';
import { formatMessageTime } from '../utils/formatTime';
import type { Message as MessageType } from '../types';

interface MessageListProps {
  currentUsername: string;
}

const Message = ({ message, isOwn }: { message: MessageType; isOwn: boolean }) => {
  return (
    <div className={`flex ${isOwn ? 'justify-end' : 'justify-start'} mb-4`}>
      <div className={`max-w-[70%] ${isOwn ? 'order-2' : ''}`}>
        {!isOwn && (
          <div className="text-xs text-gray-500 mb-1 px-2">{message.username}</div>
        )}
        <div
          className={`rounded-lg px-4 py-2 ${
            isOwn
              ? 'bg-blue-600 text-white rounded-br-none'
              : 'bg-gray-200 text-gray-900 rounded-bl-none'
          }`}
        >
          <p className="text-sm break-words">{message.message}</p>
          <p
            className={`text-xs mt-1 ${
              isOwn ? 'text-blue-100' : 'text-gray-500'
            }`}
          >
            {formatMessageTime(message.timestamp)}
          </p>
        </div>
      </div>
    </div>
  );
};

export const MessageList = ({ currentUsername }: MessageListProps) => {
  const { messages, typingUsers } = useSocket();
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, typingUsers]);

  return (
    <div className="flex-1 overflow-y-auto p-4 space-y-2">
      {messages.length === 0 ? (
        <div className="flex items-center justify-center h-full text-gray-400">
          <p>No messages yet. Start the conversation!</p>
        </div>
      ) : (
        messages.map((message, index) => (
          <Message
            key={`${message.timestamp}-${index}`}
            message={message}
            isOwn={message.username === currentUsername}
          />
        ))
      )}
      
      {typingUsers.length > 0 && (
        <div className="flex items-center text-gray-500 text-sm italic">
          <span>{typingUsers.join(', ')} {typingUsers.length === 1 ? 'is' : 'are'} typing...</span>
        </div>
      )}
      
      <div ref={messagesEndRef} />
    </div>
  );
};

