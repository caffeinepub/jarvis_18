import { ConversationPanel } from './ConversationPanel';
import { VoiceInputButton } from './VoiceInputButton';
import { ClearConversationButton } from './ClearConversationButton';
import { useJarvisChat } from '../hooks/useJarvisChat';
import { useSpeechRecognition } from '../hooks/useSpeechRecognition';
import { useEffect } from 'react';
import { Loader2 } from 'lucide-react';

export function JarvisAssistant() {
  const { sendMessage, isProcessing, error } = useJarvisChat();
  const { transcript, isListening, startListening, stopListening, isSupported } = useSpeechRecognition();

  useEffect(() => {
    if (transcript && !isListening) {
      sendMessage(transcript);
    }
  }, [transcript, isListening, sendMessage]);

  return (
    <div className="relative min-h-screen w-full overflow-hidden">
      {/* HUD Background */}
      <div 
        className="fixed inset-0 z-0 opacity-20"
        style={{
          backgroundImage: 'url(/assets/generated/hud-background.dim_1920x1080.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      
      {/* Grid overlay */}
      <div className="fixed inset-0 z-0 opacity-10 jarvis-grid" />

      {/* Main content */}
      <div className="relative z-10 flex min-h-screen flex-col">
        {/* Header */}
        <header className="glass-panel border-b border-jarvis-cyan/20 px-6 py-4">
          <div className="mx-auto flex max-w-5xl items-center justify-between">
            <div className="flex items-center gap-4">
              <img 
                src="/assets/generated/arc-reactor-logo.dim_256x256.png" 
                alt="Arc Reactor" 
                className="h-12 w-12 animate-pulse-glow"
              />
              <div>
                <h1 className="text-2xl font-bold tracking-wider text-jarvis-cyan">
                  J.A.R.V.I.S.
                </h1>
                <p className="text-xs text-jarvis-blue/70">
                  Just A Rather Very Intelligent System
                </p>
              </div>
            </div>
            <ClearConversationButton />
          </div>
        </header>

        {/* Main conversation area */}
        <main className="flex-1 overflow-hidden px-6 py-8">
          <div className="mx-auto h-full max-w-5xl">
            <ConversationPanel />
          </div>
        </main>

        {/* Footer with voice input */}
        <footer className="glass-panel border-t border-jarvis-cyan/20 px-6 py-6">
          <div className="mx-auto max-w-5xl">
            <div className="flex flex-col items-center gap-4">
              {/* Status indicators */}
              {isProcessing && (
                <div className="flex items-center gap-2 text-sm text-jarvis-cyan">
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Processing request...</span>
                </div>
              )}
              
              {error && (
                <div className="text-sm text-destructive">
                  Error: {error}
                </div>
              )}

              {!isSupported && (
                <div className="text-sm text-yellow-500">
                  Speech recognition not supported in this browser
                </div>
              )}

              {/* Voice input button */}
              <VoiceInputButton
                isListening={isListening}
                onStart={startListening}
                onStop={stopListening}
                disabled={isProcessing || !isSupported}
              />

              {isListening && (
                <p className="text-sm text-jarvis-cyan animate-pulse">
                  Listening...
                </p>
              )}
            </div>

            {/* Attribution */}
            <div className="mt-6 text-center text-xs text-muted-foreground">
              © {new Date().getFullYear()} · Built with ❤️ using{' '}
              <a
                href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-jarvis-cyan hover:text-jarvis-blue transition-colors"
              >
                caffeine.ai
              </a>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
