import { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import { getAllVehicles } from '@/lib/firestore';
import { sendChatMessage, type ChatMessage } from '@/lib/chatbot';
import type { Vehicle } from '@/types/vehicle';
import { toast } from 'react-hot-toast';

interface ChatContextType {
  messages: ChatMessage[];
  isOpen: boolean;
  isLoading: boolean;
  vehicles: Vehicle[];
  sendMessage: (content: string) => Promise<void>;
  toggleChat: () => void;
  clearHistory: () => void;
}

const ChatContext = createContext<ChatContextType | undefined>(undefined);

export const ChatProvider = ({ children }: { children: ReactNode }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [vehiclesLoaded, setVehiclesLoaded] = useState(false);

  // Load inventory when chat opens
  useEffect(() => {
    if (isOpen && !vehiclesLoaded) {
      loadInventory();
    }
  }, [isOpen, vehiclesLoaded]);

  const loadInventory = useCallback(async () => {
    try {
      const allVehicles = await getAllVehicles();
      setVehicles(allVehicles);
      setVehiclesLoaded(true);
    } catch (error) {
      console.error('Error loading vehicles for chat:', error);
      toast.error('Failed to load inventory data');
    }
  }, []);

  // Add welcome message when chat opens for first time
  useEffect(() => {
    if (isOpen && messages.length === 0) {
      const welcomeMessage: ChatMessage = {
        id: 'welcome-' + Date.now(),
        role: 'assistant',
        content: `Hi! I'm your Carvana Plus assistant. I can help you:
• Find vehicles that match your needs
• Answer questions about specific vehicles
• Compare different vehicles
• Explain features and specifications

What can I help you find today?`,
        timestamp: new Date(),
      };
      setMessages([welcomeMessage]);
    }
  }, [isOpen]);

  const sendMessage = useCallback(
    async (content: string) => {
      if (!content.trim() || isLoading) return;

      // Add user message
      const userMessage: ChatMessage = {
        id: 'user-' + Date.now(),
        role: 'user',
        content: content.trim(),
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, userMessage]);
      setIsLoading(true);

      try {
        // Send to OpenAI
        const response = await sendChatMessage(content.trim(), messages, vehicles);

        // Add assistant message
        const assistantMessage: ChatMessage = {
          id: 'assistant-' + Date.now(),
          role: 'assistant',
          content: response.content,
          timestamp: new Date(),
          vehicles: response.vehicles,
        };

        setMessages((prev) => [...prev, assistantMessage]);
      } catch (error: any) {
        console.error('Error sending message:', error);
        
        // Add error message
        const errorMessage: ChatMessage = {
          id: 'error-' + Date.now(),
          role: 'assistant',
          content: error.message.includes('API key') 
            ? "I'm sorry, but I'm not properly configured right now. Please make sure the OpenAI API key is set up correctly."
            : "I'm having trouble connecting right now. Please try again in a moment.",
          timestamp: new Date(),
        };

        setMessages((prev) => [...prev, errorMessage]);
        toast.error('Failed to get response');
      } finally {
        setIsLoading(false);
      }
    },
    [messages, vehicles, isLoading]
  );

  const toggleChat = useCallback(() => {
    setIsOpen((prev) => !prev);
  }, []);

  const clearHistory = useCallback(() => {
    setMessages([]);
    // Add welcome message again
    const welcomeMessage: ChatMessage = {
      id: 'welcome-' + Date.now(),
      role: 'assistant',
      content: `Chat history cleared! How can I help you find the perfect vehicle?`,
      timestamp: new Date(),
    };
    setMessages([welcomeMessage]);
  }, []);

  return (
    <ChatContext.Provider
      value={{
        messages,
        isOpen,
        isLoading,
        vehicles,
        sendMessage,
        toggleChat,
        clearHistory,
      }}
    >
      {children}
    </ChatContext.Provider>
  );
};

export const useChat = () => {
  const context = useContext(ChatContext);
  if (!context) {
    throw new Error('useChat must be used within ChatProvider');
  }
  return context;
};

