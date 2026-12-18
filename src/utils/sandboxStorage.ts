import { SANDBOX_STORAGE_KEY, STORAGE_STATE } from './constants';
import type { SandboxTemplate } from '../patterns/types';

type SandboxStorageState =
  | { status: typeof STORAGE_STATE.EMPTY; data: [] }
  | { status: typeof STORAGE_STATE.OK; data: SandboxTemplate[] }
  | { status: typeof STORAGE_STATE.CORRUPTED; data: [] };

const isRecord = (value: unknown): value is Record<string, unknown> => {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
};

const isSettingField = (value: unknown): boolean => {
  if (!isRecord(value)) return false;
  return typeof value.name === 'string'
    && typeof value.label === 'string'
    && typeof value.type === 'string'
    && ['text', 'number', 'color', 'textarea', 'select'].includes(value.type)
    && (value.options === undefined
      || (Array.isArray(value.options) && value.options.every((option) => typeof option === 'string')));
};

const isToolbarAction = (value: unknown): boolean => {
  if (!isRecord(value)) return false;
  return typeof value.action === 'string'
    && typeof value.icon === 'string'
    && typeof value.title === 'string';
};

const isSandboxTemplate = (value: unknown): value is SandboxTemplate => {
  if (!isRecord(value)) return false;
  const settingsAreValid = isRecord(value.settings)
    && Object.values(value.settings).every((setting) => (
      typeof setting === 'string' || typeof setting === 'number'
    ));

  return typeof value.id === 'string'
    && typeof value.type === 'string'
    && Array.isArray(value.fields)
    && value.fields.every(isSettingField)
    && Array.isArray(value.toolbarActions)
    && value.toolbarActions.every(isToolbarAction)
    && settingsAreValid
    && (value.mode === undefined || typeof value.mode === 'string');
};

const getSandboxStorageState = (): SandboxStorageState => {
  try {
    const raw = localStorage.getItem(SANDBOX_STORAGE_KEY);
    if (!raw || raw === '[]') {
      return { status: STORAGE_STATE.EMPTY, data: [] };
    }

    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed) || !parsed.every(isSandboxTemplate)) {
      return { status: STORAGE_STATE.CORRUPTED, data: [] };
    }

    if (parsed.length === 0) {
      return { status: STORAGE_STATE.EMPTY, data: [] };
    }

    return { status: STORAGE_STATE.OK, data: parsed };
  } catch {
    return { status: STORAGE_STATE.CORRUPTED, data: [] };
  }
};

const saveSandboxToStorage = (templates: SandboxTemplate[]) => {
  try {
    localStorage.setItem(SANDBOX_STORAGE_KEY, JSON.stringify(templates));
    return true;
  } catch {
    return false;
  }
};

const clearSandboxStorage = () => {
  try {
    localStorage.removeItem(SANDBOX_STORAGE_KEY);
    return true;
  } catch {
    return false;
  }
};


export { STORAGE_STATE, getSandboxStorageState, saveSandboxToStorage, clearSandboxStorage };
