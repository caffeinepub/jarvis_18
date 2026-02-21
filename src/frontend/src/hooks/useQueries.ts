import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { Message, ConversationHistory } from '../backend';

export function useGetConversationHistory() {
  const { actor, isFetching } = useActor();

  return useQuery<ConversationHistory>({
    queryKey: ['conversationHistory'],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.getConversationHistory();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCreateMessage() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ role, content }: { role: string; content: string }) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.createMessage(role, content);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['conversationHistory'] });
    },
  });
}

export function useClearConversation() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.clearConversation();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['conversationHistory'] });
    },
  });
}

export function useGetSystemPrompt() {
  const { actor, isFetching } = useActor();

  return useQuery<string>({
    queryKey: ['systemPrompt'],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.getSystemPrompt();
    },
    enabled: !!actor && !isFetching,
  });
}
