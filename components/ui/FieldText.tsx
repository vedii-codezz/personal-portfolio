import type { Field } from "@/content/work";
import { Todo } from "@/components/ui/Todo";

export const isProd = process.env.NODE_ENV === "production";

/** Renders a content field: drafts get a dev-only "confirm" tag; unknown fields show a TODO in dev only. */
export function FieldText({ field }: { field: Field }) {
  if (!field) return isProd ? null : <Todo>{null}</Todo>;
  return field.draft ? <Todo label="draft from README, confirm">{field.text}</Todo> : field.text;
}
