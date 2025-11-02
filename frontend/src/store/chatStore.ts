// src/store/chatStore.ts
import { create } from 'zustand';
import { invokeAgent, type AgentQuery } from '@/services/agent.service';
import { useTaskStore } from './taskStore'; // We'll need this to trigger refreshes

// Define the shape of a single message
export type Message = {
  id: string; // Unique ID for each message
  role: 'user' | 'agent';
  content: string;
};

interface ChatState {
  messages: Message[];
  isLoading: boolean;
  sendMessage: (query: string) => Promise<void>;
}

// A simple function to generate unique IDs
const generateId = () => Date.now().toString();

export const useChatStore = create<ChatState>((set, get) => ({
  messages: [
    // Start with a default welcome message from the agent
    {
      id: generateId(),
      role: 'agent',
      content: "Hello! I'm your onboarding assistant. How can I help you get started?",
    },
  ],
  isLoading: false,
  sendMessage: async (query: string) => {
    // Add the user's message to the chat history immediately
    const userMessage: Message = { id: generateId(), role: 'user', content: query };
    set(state => ({
      messages: [...state.messages, userMessage],
      isLoading: true, // Set loading state to true
    }));

    try {
      const response = await invokeAgent({ query });

      // Add the agent's response
      const agentMessage: Message = { id: generateId(), role: 'agent', content: response.response };
      set(state => ({
        messages: [...state.messages, agentMessage],
      }));
      
      // --- THE CRITICAL FEEDBACK LOOP ---
      // After the agent responds, check if the response indicates a task was completed.
      // This is a simple but effective heuristic.
      if (response.response.toLowerCase().includes("marked") && response.response.toLowerCase().includes("completed")) {
        // Get the fetchTasks function from the task store and call it
        useTaskStore.getState().fetchTasks();
      }

    } catch (error) {
      console.error("Failed to get agent response", error);
      const errorMessage: Message = {
        id: generateId(),
        role: 'agent',
        content: "I'm sorry, I'm having trouble connecting right now. Please try again in a moment.",
      };
      set(state => ({ messages: [...state.messages, errorMessage] }));
    } finally {
      set({ isLoading: false }); // Always set loading to false after completion/error
    }
  },
}));