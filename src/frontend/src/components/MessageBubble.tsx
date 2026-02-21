import type { Message } from '../backend';
import { MessageRenderer } from './MessageRenderer';

interface MessageBubbleProps {
  message: Message;
}

export function MessageBubble({ message }: MessageBubbleProps) {
  const isUser = message.role === 'user';
  const isJarvis = message.role === 'assistant';

  if (!isUser && !isJarvis) return null;

  const timestamp = new Date(Number(message.timestamp) / 1000000);

  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div
        className={`max-w-[80%] rounded-lg p-4 ${
          isUser
            ? 'glass-panel-user border-jarvis-blue/30'
            : 'glass-panel-jarvis border-jarvis-cyan/30'
        }`}
      >
        <div className="mb-2 flex items-center gap-2">
          <span
            className={`text-xs font-semibold uppercase tracking-wider ${
              isUser ? 'text-jarvis-blue' : 'text-jarvis-cyan'
            }`}
          >
            {isUser ? 'You' : 'JARVIS'}
          </span>
          <span className="text-xs text-muted-foreground">
            {timestamp.toLocaleTimeString()}
          </span>
        </div>
        <MessageRenderer content={message.content} />
      </div>
    </div>
  );
}
