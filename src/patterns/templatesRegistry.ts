import { kinov1 } from './templates/kinov1';
import { temav1 } from './templates/temav1';
import { templatev1 } from './templates/templatev1';
import { templatev2 } from './templates/templatev2';
import type { TemplateDefinition } from './types';

export const TEMPLATES_REGISTRY: Record<string, TemplateDefinition> = {
  templatev1,
  templatev2,
  temav1,
  kinov1,
};
