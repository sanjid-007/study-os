import { z } from "zod";

export const CARD_ID_REGEX = /^[a-z0-9][a-z0-9-]{0,119}$/;

export const CustomExplanationSchema = z.object({
  markdown: z.string().min(1).max(60000),
  updatedAt: z.string().min(1),
});

export const CustomConceptNoteSchema = z.object({
  id: z.string().min(1).max(80),
  title: z.string().min(1).max(160),
  markdown: z.string().min(1).max(60000),
  createdAt: z.string().min(1),
  updatedAt: z.string().min(1),
});

export const CardCustomNotesSchema = z.object({
  cardId: z.string().regex(CARD_ID_REGEX),
  explanation: CustomExplanationSchema.nullable(),
  concepts: z.array(CustomConceptNoteSchema).max(50),
  updatedAt: z.string().nullable(),
});

export type CustomExplanation = z.infer<typeof CustomExplanationSchema>;
export type CustomConceptNote = z.infer<typeof CustomConceptNoteSchema>;
export type CardCustomNotes = z.infer<typeof CardCustomNotesSchema>;

export function emptyCardCustomNotes(cardId: string): CardCustomNotes {
  return {
    cardId,
    explanation: null,
    concepts: [],
    updatedAt: null,
  };
}
