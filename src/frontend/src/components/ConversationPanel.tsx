import { useGetConversationHistory } from '../hooks/useQueries';
import { MessageBubble } from './MessageBubble';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useEffect, useRef } from 'react';
import { Loader2 } from 'lucide-react';

export function ConversationPanel() {
  const { data: history, isLoading } = useGetConversationHistory();
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [history?.messages]);

  if (isLoading) {
    return (
      <div className="glass-panel flex h-full items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-jarvis-cyan" />
      </div>
    );
  }

  const messages = history?.messages || [];
  const userMessages = messages.filter(m => m.role === 'user' || m.role === 'assistant');

  return (
    <div className="glass-panel h-full overflow-hidden">
      <ScrollArea className="h-full">
        <div ref={scrollRef} className="space-y-4 p-6">
          {userMessages.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center gap-4 py-20 text-center">
              <img 
                src="/assets/generated/arc-reactor-logo.dim_256x256.png" 
                alt="Arc Reactor" 
                className="h-24 w-24 opacity-50 animate-pulse-glow"
              />
              <div>
                <h2 className="text-xl font-semibold text-jarvis-cyan">
                  Systems Online
                </h2>
                <p className="mt-2 text-sm text-muted-foreground">
                  Press the microphone button to begin, sir.
                </p>
              </div>
            </div>
          ) : (
            userMessages.map((message, index) => (
              <MessageBubble key={index} message={message} />
            ))
          )}
        </div>
      </ScrollArea>
    </div>
  );
}
