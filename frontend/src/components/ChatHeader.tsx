import { useSocket } from '../context/SocketContext';

interface ChatHeaderProps {
  room: string;
  username: string;
  onLeave: () => void;
}

export const ChatHeader = ({ room, username, onLeave }: ChatHeaderProps) => {
  const { isConnected } = useSocket();

  return (
    <div className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between shadow-sm">
      <div className="flex items-center gap-4">
        <div>
          <h1 className="text-xl font-bold text-gray-900 capitalize">{room} Room</h1>
          <p className="text-sm text-gray-500">Logged in as {username}</p>
        </div>
      </div>
      
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <div
            className={`w-3 h-3 rounded-full ${
              isConnected ? 'bg-green-500' : 'bg-red-500'
            }`}
          />
          <span className="text-sm text-gray-600">
            {isConnected ? 'Connected' : 'Disconnected'}
          </span>
        </div>
        
        <button
          onClick={onLeave}
          className="px-4 py-2 text-sm font-medium text-red-600 hover:text-red-700 hover:bg-red-50 rounded-lg transition-colors"
        >
          Leave Room
        </button>
      </div>
    </div>
  );
};

