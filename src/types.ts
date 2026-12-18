import type { SandboxTemplate } from './patterns/types';
import type { Dispatch, SetStateAction } from 'react';

export type ToastMessage = {
  type: 'error' | 'success';
  message: string;
};

export type PromptConfig = {
  mode?: 'prompt' | 'confirm';
  title: string;
  content?: string;
  onCancel?: () => void;
  onConfirm?: (value: string) => void;
};

export type SandboxTemplatesSetter = Dispatch<SetStateAction<SandboxTemplate[]>>;
