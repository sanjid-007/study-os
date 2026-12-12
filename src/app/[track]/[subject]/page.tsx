import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AlertTriangle } from "lucide-react";
import { getItemsBySubject, getNavigationTree } from "@/lib/content";

interface SubjectPageProps {
  params: Promise<{
    track: string;
    subject: string;
  }>;
}

export function generateStaticParams() {
  const tracks = getNavigationTree();
  return tracks.flatMap((track) =>
    track.subjects.map((subject) => ({
      track: track.slug,
      subject: subject.slug,
    }))
  );
}

export async function generateMetadata({
  params,
}: SubjectPageProps): Promise<Metadata> {
  const { track, subject } = await params;
  const items = getItemsBySubject(track, subject);
  if (items.length === 0) {
    return { title: "Subject Not Found" };
  }

  return {
    title: `${items[0].subjectLabel} \u2014 ${items[0].trackLabel}`,
  };
}

export default async function SubjectPage({ params }: SubjectPageProps) {
  const { track, subject } = await params;
  const items = getItemsBySubject(track, subject);

  if (items.length === 0) {
    notFound();
  }

  const { trackLabel, subjectLabel } = items[0];

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-8">
      <header className="flex flex-col gap-3 border-b border-[var(--hairline)] pb-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <span className="font-mono text-[11px] leading-[14px] font-medium tracking-[0.08em] text-[var(--ink-muted)] uppercase">
            {trackLabel}
          </span>
          <span className="font-mono text-[11px] leading-[14px] font-medium tracking-[0.08em] text-[var(--ink-muted)] uppercase tabular-nums">
            {String(items.length).padStart(2, "0")}{" "}
            {items.length === 1 ? "STUDY CARD" : "STUDY CARDS"}
          </span>
        </div>

        <h1 className="font-serif text-3xl leading-[1.12] font-normal tracking-[-0.015em] text-[var(--ink)] sm:text-[42px]">
          {subjectLabel}
        </h1>
      </header>

      <div className="w-full overflow-x-auto border border-[var(--hairline)] bg-[var(--surface)]">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="border-b border-[var(--hairline)] bg-[var(--surface-elevated)]">
              <th
                scope="col"
                className="px-4 py-2.5 font-mono text-[11px] leading-[14px] font-medium tracking-[0.08em] whitespace-nowrap text-[var(--ink-muted)] uppercase"
              >
                ID
              </th>
              <th
                scope="col"
                className="px-4 py-2.5 font-mono text-[11px] leading-[14px] font-medium tracking-[0.08em] text-[var(--ink-muted)] uppercase"
              >
                TITLE &amp; MEMORY HOOK
              </th>
              <th
                scope="col"
                className="px-4 py-2.5 font-mono text-[11px] leading-[14px] font-medium tracking-[0.08em] whitespace-nowrap text-[var(--ink-muted)] uppercase"
              >
                TYPE
              </th>
              <th
                scope="col"
                className="px-4 py-2.5 text-right font-mono text-[11px] leading-[14px] font-medium tracking-[0.08em] whitespace-nowrap text-[var(--ink-muted)] uppercase"
              >
                STATUS
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--hairline)]">
            {items.map((item) => {
              const href = `/${track}/${subject}/${item.id}`;
              return (
                <tr
                  key={item.id}
                  className="group transition-colors duration-100 ease-out hover:bg-[var(--surface-hover)]"
                >
                  <td className="px-4 py-4 align-top whitespace-nowrap">
                    <Link
                      href={href}
                      className="font-mono text-[12px] leading-[16px] font-medium tracking-[0.06em] text-[var(--ink)] uppercase tabular-nums"
                    >
                      {item.id}
                    </Link>
                  </td>
                  <td className="px-4 py-4 align-top">
                    <Link href={href} className="block space-y-1.5">
                      <span className="block text-[15px] leading-[22px] font-medium text-[var(--ink)]">
                        {item.title}
                      </span>
                      <span className="block text-[13px] leading-[20px] text-[var(--ink-muted)]">
                        {item.memoryHook}
                      </span>
                    </Link>
                  </td>
                  <td className="px-4 py-4 align-top whitespace-nowrap">
                    <span className="inline-flex items-center rounded-sm border border-[var(--hairline)] bg-[var(--surface-elevated)] px-2 py-0.5 font-mono text-[11px] leading-[14px] font-medium tracking-[0.08em] text-[var(--ink)] uppercase">
                      {item.itemType}
                    </span>
                  </td>
                  <td className="px-4 py-4 text-right align-top whitespace-nowrap">
                    {item.hasErrata ? (
                      <span className="inline-flex items-center gap-1 rounded-sm bg-[var(--errata)] px-2 py-0.5 font-mono text-[11px] leading-[14px] font-medium tracking-[0.08em] text-[var(--errata-fg)] uppercase">
                        <AlertTriangle
                          className="h-3 w-3 shrink-0"
                          aria-hidden="true"
                        />
                        <span>BOOK ERRATA</span>
                      </span>
                    ) : (
                      <span className="font-mono text-[11px] leading-[14px] font-medium tracking-[0.08em] text-[var(--ink-muted)] uppercase">
                        VERIFIED
                      </span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
