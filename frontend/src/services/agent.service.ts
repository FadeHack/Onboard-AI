// src/services/agent.service.ts
import api from '@/lib/api';

export interface AgentQuery {
  query: string;
}

export interface AgentResponse {
  response: string;
}

export const invokeAgent = async (data: AgentQuery): Promise<AgentResponse> => {
  const response = await api.post<AgentResponse>('/agent/invoke', data);
  return response.data;
};