import { BLOCKS_REGISTRY } from '../patterns/blocksRegistry';
import { TEMPLATES_REGISTRY } from '../patterns/templatesRegistry';
import { DND_TYPES, MENU_DRAG_KIND, TEMPLATE_MODE_DARK } from './constants';
import type { SandboxTemplate } from '../patterns/types';

export { DND_TYPES, MENU_DRAG_KIND };

type MenuDragData = {
  type: string;
  pattern?: string | null;
};

const isMenuDragData = (value: unknown): value is MenuDragData => {
  return typeof value === 'object'
    && value !== null
    && 'type' in value
    && typeof value.type === 'string'
    && (!('pattern' in value) || typeof value.pattern === 'string' || value.pattern === null);
};

const uuid = () =>
  crypto.randomUUID?.() ??
  `${Date.now()}-${Math.random().toString(36).slice(2, 11)}`;

/**
 * Определяет, что перетащили из меню, и возвращает массив записей для вставки в песочницу.
 * Блок — из BLOCKS_REGISTRY; шаблон — массив блоков из TEMPLATES_REGISTRY[type].blocks.
 */
export const getMenuDragInsertItems = (sourceData: unknown): SandboxTemplate[] | null => {
  if (!isMenuDragData(sourceData)) return null;

  const { type, pattern } = sourceData;

  if (pattern === MENU_DRAG_KIND.TEMPLATE) {
    const tpl = TEMPLATES_REGISTRY[type];
    if (!tpl?.blocks?.length) return null;
    return tpl.blocks.map((block) => {
      const { render: _render, ...rest } = block;
      const blockType = block.type ?? type;
      return { ...rest, id: uuid(), type: blockType, mode: tpl.mode };
    });
  }

  if (pattern === MENU_DRAG_KIND.BLOCK || pattern == null) {
    const def = BLOCKS_REGISTRY[type];
    if (!def) return null;
    const { render: _render, ...rest } = def;
    return [{ ...rest, id: uuid(), type, mode: 'light' }];
  }

  return null;
};

export const reorderTemplates = (
  templates: SandboxTemplate[],
  fromId: string | undefined,
  toId: string | undefined,
): SandboxTemplate[] => {
  if (!fromId || !toId || fromId === toId) return templates;

  const fromIndex = templates.findIndex((t) => t.id === fromId);
  const toIndex = templates.findIndex((t) => t.id === toId);
  if (fromIndex === -1 || toIndex === -1) return templates;

  const next = [...templates];
  const [moved] = next.splice(fromIndex, 1);
  next.splice(toIndex, 0, moved);
  return next;
};

export const hasDarkTemplates = (templates: SandboxTemplate[]) =>
  templates.some((t) => t.mode === TEMPLATE_MODE_DARK);

/**
 * Вставка из меню по данным source.data ({ type, template }).
 */
export const insertTemplateFromMenu = (
  templates: SandboxTemplate[],
  sourceData: unknown,
  insertIndex?: number,
): SandboxTemplate[] => {
  const items = getMenuDragInsertItems(sourceData);
  if (!items?.length) return templates;

  const index = insertIndex ?? templates.length;
  const next = [...templates];
  next.splice(index, 0, ...items);
  return next;
};
