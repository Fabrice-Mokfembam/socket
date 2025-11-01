import { API_BASE_URL } from '../lib/constants';
import type { Message } from '../types';

export const fetchMessages = async (room: string): Promise<Message[]> => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/messages/${room}`);
    if (!response.ok) {
      throw new Error('Failed to fetch messages');
    }
    return await response.json();
  } catch (error) {
    console.error('Error fetching messages:', error);
    return [];
  }
};

export const saveMessage = async (room: string, username: string, message: string): Promise<Message | null> => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/messages`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ room, username, message }),
    });
    if (!response.ok) {
      throw new Error('Failed to save message');
    }
    return await response.json();
  } catch (error) {
    console.error('Error saving message:', error);
    return null;
  }
};

