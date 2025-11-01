import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { Login } from '../pages/Login';
import { Home } from '../pages/Home';
import { ChatRoom } from '../pages/ChatRoom';
import { SocketProvider } from '../context/SocketContext';

const router = createBrowserRouter([
  {
    path: '/login',
    element: <Login />,
  },
  {
    path: '/',
    element: <Home />,
  },
  {
    path: '/chat/:room',
    element: <ChatRoom />,
  },
]);

export const AppRouter = () => {
  return (
    <SocketProvider>
      <RouterProvider router={router} />
    </SocketProvider>
  );
};

