import { Button } from '@/components/ui/button';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { Trash2 } from 'lucide-react';
import { useClearConversation } from '../hooks/useQueries';

export function ClearConversationButton() {
  const clearConversation = useClearConversation();

  const handleClear = () => {
    clearConversation.mutate();
  };

  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button
          variant="outline"
          size="sm"
          className="glass-panel-button border-destructive/30 text-destructive hover:bg-destructive/10"
        >
          <Trash2 className="mr-2 h-4 w-4" />
          Clear History
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent className="glass-panel border-jarvis-cyan/20">
        <AlertDialogHeader>
          <AlertDialogTitle className="text-jarvis-cyan">Clear Conversation?</AlertDialogTitle>
          <AlertDialogDescription>
            This will remove all messages from the conversation history. The system prompt will be preserved.
            This action cannot be undone.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel className="glass-panel-button">Cancel</AlertDialogCancel>
          <AlertDialogAction
            onClick={handleClear}
            className="bg-destructive/20 hover:bg-destructive/30 text-destructive border border-destructive/30"
          >
            Clear History
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
