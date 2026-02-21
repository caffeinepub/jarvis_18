import { Button } from '@/components/ui/button';
import { Mic, MicOff } from 'lucide-react';

interface VoiceInputButtonProps {
  isListening: boolean;
  onStart: () => void;
  onStop: () => void;
  disabled?: boolean;
}

export function VoiceInputButton({ isListening, onStart, onStop, disabled }: VoiceInputButtonProps) {
  return (
    <Button
      size="lg"
      onClick={isListening ? onStop : onStart}
      disabled={disabled}
      className={`relative h-20 w-20 rounded-full transition-all ${
        isListening
          ? 'bg-jarvis-cyan/20 hover:bg-jarvis-cyan/30 animate-pulse-glow-active'
          : 'glass-panel-button hover:bg-jarvis-cyan/10'
      }`}
    >
      {isListening ? (
        <MicOff className="h-8 w-8 text-jarvis-cyan" />
      ) : (
        <div className="relative">
          <img 
            src="/assets/generated/arc-reactor-logo.dim_256x256.png" 
            alt="Activate" 
            className="h-10 w-10"
          />
          <Mic className="absolute inset-0 m-auto h-6 w-6 text-jarvis-cyan" />
        </div>
      )}
    </Button>
  );
}
