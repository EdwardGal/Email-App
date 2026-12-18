export type SettingValue = string | number;

export type BlockSettings = Record<string, SettingValue>;

export type SettingField = {
  name: string;
  type: 'text' | 'number' | 'color' | 'textarea' | 'select';
  label: string;
  options?: string[];
};

export type ToolbarAction = {
  action: string;
  icon: string;
  title: string;
};

export type BlockDefinition = {
  toolbarActions: ToolbarAction[];
  settings: BlockSettings;
  fields: SettingField[];
  render: (settings: BlockSettings, mode?: string) => string;
};

export type SandboxTemplate = Omit<BlockDefinition, 'render'> & {
  id: string;
  type: string;
  mode?: string;
  render?: BlockDefinition['render'];
};

export type TemplateDefinition = {
  mode?: string;
  blocks: (BlockDefinition & { type: string })[];
};

export type SelectedTemplate = {
  id: string;
  toolbarActions: ToolbarAction[];
  toolbarRect: {
    top: number;
    left: number;
  };
};
