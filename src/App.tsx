import { useEffect, useRef, useState } from 'react';
import { Header } from './components/header/Header';
import { Menu } from './components/menu/Menu';
import { Sandbox } from './components/sandbox/Sandbox';
import { Settings } from './components/settings/Settings';
import { Toast } from './components/toast/Toast';
import { DragDropProvider } from '@dnd-kit/react';
import { Toolbar } from './components/toolbar/Toolbar';
import { PromptModal } from './components/prompt/Prompt';
import { Preview } from './components/preview/Preview';
import { saveSandboxToStorage, getSandboxStorageState, STORAGE_STATE } from './utils/sandboxStorage';
import type { PromptConfig, ToastMessage } from './types';
import type { SandboxTemplate, SelectedTemplate } from './patterns/types';

export const App = () => {
  const [templates, setTemplates] = useState<SandboxTemplate[]>([]);
  const [selectedTemplate, setSelectedTemplate] = useState<SelectedTemplate | null>(null);
  const [toast, setToast] = useState<ToastMessage | null>(null);
  const lastSavedJsonRef = useRef<string | null>(null);

  const [hasSavedSandbox, setHasSavedSandbox] = useState(() => {
    return getSandboxStorageState().status === STORAGE_STATE.OK;
  });
  const [promptConfig, setPromptConfig] = useState<PromptConfig | null>(null);
  const [preview, setPreview] = useState(false);

  const activeTemplate = templates.find(template => template.id === selectedTemplate?.id);


  useEffect(() => {
    if (templates.length === 0) return;
    const json = JSON.stringify(templates);
    if (json === lastSavedJsonRef.current) return;
    const isSaved = saveSandboxToStorage(templates);
    if (isSaved) {
      lastSavedJsonRef.current = json;
      // This state reflects whether the latest sandbox has actually reached localStorage.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setHasSavedSandbox(true);
    }
  }, [templates]);

  return (
    <DragDropProvider>

      <Header setToast={setToast} openPrompt={setPromptConfig}  templates={templates}
        setTemplates={setTemplates} setPreview={setPreview} hasSavedSandbox={hasSavedSandbox}
        setHasSavedSandbox={setHasSavedSandbox} />
      <Menu />
      <Sandbox templates={templates} selectedTemplate={selectedTemplate} setTemplates={setTemplates} setSelectedTemplate={setSelectedTemplate} />
      <Settings activeTemplate={activeTemplate} setTemplates={setTemplates} />

      {toast && <Toast {...toast} setToast={setToast} />}
      {activeTemplate && selectedTemplate && (
        <Toolbar
          {...selectedTemplate}
          activeTemplate={activeTemplate}
          templates={templates}
          setTemplates={setTemplates}
          openPrompt={setPromptConfig}
          setToast={setToast}
        />
      )}
      {promptConfig &&
        <PromptModal
          mode={promptConfig.mode}
          title={promptConfig.title}
          content={promptConfig.content}
          onCancel={() => {
            promptConfig.onCancel?.();
            setPromptConfig(null);
          }}
          onConfirm={(value: string) => {
            promptConfig.onConfirm?.(value);
            setPromptConfig(null);
          }}
        />
      }
      {preview && <Preview setPreview={setPreview} templates={templates} />}

    </DragDropProvider>
  );
};
