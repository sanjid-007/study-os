import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getConceptsByTrack, getNavigationTree } from "@/lib/content";
import {
  ConceptsGlossary,
  type ConceptGlossaryCard,
} from "@/components/ConceptsGlossary";

interface TrackConceptsPageProps {
  params: Promise<{
    track: string;
  }>;
}

export function generateStaticParams() {
  const tracks = getNavigationTree();
  return tracks
    .filter((track) => track.conceptCount > 0)
    .map((track) => ({ track: track.slug }));
}

export async function generateMetadata({
  params,
}: TrackConceptsPageProps): Promise<Metadata> {
  const { track } = await params;
  const concepts = getConceptsByTrack(track);
  if (concepts.length === 0) {
    return { title: "Concepts Not Found" };
  }

  return {
    title: `Concepts & Story Glossary \u2014 ${concepts[0].trackLabel}`,
  };
}

export default async function TrackConceptsPage({
  params,
}: TrackConceptsPageProps) {
  const { track } = await params;
  const concepts = getConceptsByTrack(track);

  if (concepts.length === 0) {
    notFound();
  }

  const trackLabel = concepts[0].trackLabel;
  const cards: ConceptGlossaryCard[] = concepts.map((item) => ({
    id: item.id,
    title: item.title,
    topic: item.topic,
    quickSummary: item.quickSummary,
    memoryHook: item.memoryHook,
    tags: item.tags,
    href: `/${item.track}/concepts/${item.id}`,
  }));

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-8">
      <header className="flex flex-col gap-3 border-b border-[var(--hairline)] pb-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <span className="font-mono text-[11px] leading-[14px] font-medium tracking-[0.08em] text-[var(--ink-muted)] uppercase">
            {trackLabel} &middot; STORY-FIRST CONCEPT GLOSSARY
          </span>
          <span className="font-mono text-[11px] leading-[14px] font-medium tracking-[0.08em] text-[var(--ink-muted)] uppercase tabular-nums">
            {String(cards.length).padStart(2, "0")}{" "}
            {cards.length === 1 ? "CONCEPT" : "CONCEPTS"}
          </span>
        </div>

        <h1 className="font-serif text-3xl leading-[1.12] font-normal tracking-[-0.015em] text-[var(--ink)] sm:text-[42px]">
          {trackLabel} Concepts
        </h1>

        <p className="max-w-prose text-sm leading-[22px] text-[var(--ink-muted)]">
          Skip dry textbook definitions. Rapidly skim tricky exam terminology
          through 2-line real-life stories built for last-minute revision.
        </p>
      </header>

      <ConceptsGlossary concepts={cards} />
    </div>
  );
}
