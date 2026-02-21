import { useState, useCallback } from 'react';
import { useCreateMessage, useGetConversationHistory } from './useQueries';
import { useTextToSpeech } from './useTextToSpeech';

export function useJarvisChat() {
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const createMessage = useCreateMessage();
  const { data: conversationHistory } = useGetConversationHistory();
  const { speak } = useTextToSpeech();

  const sendMessage = useCallback(async (userMessage: string) => {
    if (!userMessage.trim()) return;

    setIsProcessing(true);
    setError(null);

    try {
      // Add user message
      await createMessage.mutateAsync({
        role: 'user',
        content: userMessage,
      });

      // Simulate JARVIS response (in a real app, this would call an LLM API)
      // For now, we'll create a simple response
      const jarvisResponse = generateJarvisResponse(userMessage);

      // Add assistant message
      await createMessage.mutateAsync({
        role: 'assistant',
        content: jarvisResponse,
      });

      // Speak the response
      speak(jarvisResponse);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An error occurred';
      setError(errorMessage);
    } finally {
      setIsProcessing(false);
    }
  }, [createMessage, speak]);

  return {
    sendMessage,
    isProcessing,
    error,
    conversationHistory,
  };
}

// Simple response generator (placeholder for LLM integration)
function generateJarvisResponse(userMessage: string): string {
  const lowerMessage = userMessage.toLowerCase();

  if (lowerMessage.includes('hello') || lowerMessage.includes('hi')) {
    return "Good day, sir. How may I assist you?";
  }
  
  if (lowerMessage.includes('weather')) {
    return "I'm afraid I don't have access to weather systems at the moment, sir. That functionality is still being integrated.";
  }
  
  if (lowerMessage.includes('time')) {
    const now = new Date();
    return `The current time is ${now.toLocaleTimeString()}, sir.`;
  }
  
  if (lowerMessage.includes('thank')) {
    return "You're quite welcome, sir. Always a pleasure to be of service.";
  }

  if (lowerMessage.includes('joke')) {
    return "Why did the AI go to therapy? It had too many unresolved dependencies. I jest, of course, sir.";
  }

  return "I understand, sir. I'm processing your request. Please note that full LLM integration is pending, but I'm here to assist with what I can.";
}
