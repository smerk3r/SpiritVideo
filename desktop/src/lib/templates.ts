export type TemplateCategory = "Reels" | "Gaming" | "Anime" | "Phonk";

export interface EditTemplate {
  id: string;
  name: string;
  category: TemplateCategory;
  ratio: "9:16" | "16:9" | "1:1";
  recommendedSeconds: number;
  tags: string[];
}

export const EDIT_TEMPLATES: readonly EditTemplate[] = [
  { id: "reels-fast", name: "Reels Fast Cut", category: "Reels", ratio: "9:16", recommendedSeconds: 60, tags: ["vertical", "fast", "social"] },
  { id: "gaming-montage", name: "Gaming Montage", category: "Gaming", ratio: "16:9", recommendedSeconds: 120, tags: ["gaming", "montage"] },
  { id: "anime-velocity", name: "Anime Velocity", category: "Anime", ratio: "9:16", recommendedSeconds: 90, tags: ["anime", "velocity"] },
  { id: "phonk-beat", name: "Phonk Beat", category: "Phonk", ratio: "9:16", recommendedSeconds: 75, tags: ["phonk", "beat"] },
];

export function searchTemplates(query: string): EditTemplate[] {
  const normalized = query.trim().toLocaleLowerCase();
  if (!normalized) return [...EDIT_TEMPLATES];
  return EDIT_TEMPLATES.filter((template) =>
    [template.name, template.category, ...template.tags]
      .some((value) => value.toLocaleLowerCase().includes(normalized)),
  );
}