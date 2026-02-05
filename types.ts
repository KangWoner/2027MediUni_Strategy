
export interface AdmissionTopic {
  id: string;
  title: string;
  description: string;
  basePrompt: string;
  icon: string;
  category: 'policy' | 'essay' | 'strategy' | 'info';
}

export interface PromptState {
  original: string;
  refined: string;
  isRefining: boolean;
}
