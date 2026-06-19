import { useEffect, useState } from 'react';
import { io } from 'socket.io-client';

const socket = io('http://localhost:5000');

export default function NotificationToast() {
  const [notification, setNotification] = useState<{ message: string; type: string } | null>(null);

  useEffect(() => {
    // Escuchar eventos del servidor
    socket.on('userCreated', (data) => {
      setNotification({ message: data.message, type: 'success' });
      setTimeout(() => setNotification(null), 4000);
    });

    socket.on('userUpdated', (data) => {
      setNotification({ message: data.message, type: 'info' });
      setTimeout(() => setNotification(null), 4000);
    });

    socket.on('userDeleted', (data) => {
      setNotification({ message: data.message, type: 'error' });
      setTimeout(() => setNotification(null), 4000);
    });

    return () => {
      socket.off('userCreated');
      socket.off('userUpdated');
      socket.off('userDeleted');
    };
  }, []);

  if (!notification) return null;

  return (
    <div className="fixed bottom-4 right-4 z-50 animate-slide-up">
      <div className={`p-4 rounded-lg shadow-lg text-white max-w-sm ${
        notification.type === 'success' ? 'bg-green-600' :
        notification.type === 'info' ? 'bg-blue-600' :
        'bg-red-600'
      }`}>
        <p className="font-medium">{notification.message}</p>
      </div>
    </div>
  );
}