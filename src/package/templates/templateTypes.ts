export type NovaTemplateCategory = "writing" | "business" | "developer" | "marketing" | "education" | "team";

export interface NovaTemplate {
  id: string;
  title: string;
  description: string;
  category: NovaTemplateCategory;
  useCase: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  estimatedMinutes: number;
  icon: string;
  tags: string[];
  content: string;
}
