import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLocalStorage } from '../hooks/useLocalStorage';

export const Home = () => {
  const navigate = useNavigate();
  const [username] = useLocalStorage<string>('username', '');

  useEffect(() => {
    if (!username) {
      navigate('/login');
    }
  }, [username, navigate]);

  const handleJoinRoom = (roomName: string) => {
    navigate(`/chat/${roomName}`);
  };

  if (!username) {
    return null;
  }

  const rooms = [
    { id: 'general', name: 'General', description: 'General discussion room' },
    { id: 'random', name: 'Random', description: 'Random conversations' },
    { id: 'tech', name: 'Tech Talk', description: 'Technology discussions' },
    { id: 'gaming', name: 'Gaming', description: 'Gaming discussions' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-2">
              Welcome, {username}!
            </h1>
            <p className="text-gray-600">Select a room to start chatting</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {rooms.map((room) => (
              <button
                key={room.id}
                onClick={() => handleJoinRoom(room.id)}
                className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow text-left group"
              >
                <div className="flex items-center justify-between mb-2">
                  <h2 className="text-xl font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
                    {room.name}
                  </h2>
                  <svg
                    className="w-5 h-5 text-gray-400 group-hover:text-blue-600 transition-colors"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </div>
                <p className="text-gray-600 text-sm">{room.description}</p>
              </button>
            ))}
          </div>

          <div className="mt-8 text-center">
            <p className="text-gray-500 text-sm">
              Or join a custom room by navigating to{' '}
              <code className="bg-gray-200 px-2 py-1 rounded">/chat/[room-name]</code>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

