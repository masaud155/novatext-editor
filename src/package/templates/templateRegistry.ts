import { defaultTemplates } from "./defaultTemplates";
import type { NovaTemplate, NovaTemplateCategory } from "./templateTypes";

export function getTemplates(category?: NovaTemplateCategory) {
  return category ? defaultTemplates.filter((template) => template.category === category) : defaultTemplates;
}

export function findTemplate(id: string, templates: NovaTemplate[] = defaultTemplates) {
  return templates.find((template) => template.id === id);
}

export function searchTemplates(query: string, templates: NovaTemplate[] = defaultTemplates) {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return templates;
  return templates.filter((template) => `${template.title} ${template.description} ${template.tags.join(" ")} ${template.category}`.toLowerCase().includes(normalized));
}
