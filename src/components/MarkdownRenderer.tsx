import { isValidElement, type ReactNode } from "react";
import ReactMarkdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import {
  DiagramImage,
  MermaidDiagram,
  SvgDiagram,
} from "@/components/DiagramViewer";

interface MarkdownRendererProps {
  content: string;
}

interface HastNode {
  type: string;
  tagName?: string;
  value?: string;
  properties?: Record<string, unknown>;
  children?: HastNode[];
}

const BR_ONLY_RE = /^<br\s*\/?>$/i;
const BR_SPLIT_RE = /(<br\s*\/?>)/gi;

/**
 * Safe, zero-XSS rehype plugin that converts ONLY `<br>` / `<br/>` markers
 * (both raw HTML nodes and literal text occurrences inside table cells)
 * into actual `<br />` elements — without enabling arbitrary raw HTML.
 */
function rehypeSafeBr() {
  const walk = (node: HastNode) => {
    if (
      !Array.isArray(node.children) ||
      node.tagName === "code" ||
      node.tagName === "pre"
    ) {
      return;
    }

    const nextChildren: HastNode[] = [];

    for (const child of node.children) {
      if (
        child.type === "raw" &&
        typeof child.value === "string" &&
        BR_ONLY_RE.test(child.value.trim())
      ) {
        nextChildren.push({
          type: "element",
          tagName: "br",
          properties: {},
          children: [],
        });
        continue;
      }

      if (
        child.type === "text" &&
        typeof child.value === "string" &&
        BR_SPLIT_RE.test(child.value)
      ) {
        BR_SPLIT_RE.lastIndex = 0;
        const parts = child.value.split(BR_SPLIT_RE);
        for (const part of parts) {
          if (!part) continue;
          if (BR_ONLY_RE.test(part)) {
            nextChildren.push({
              type: "element",
              tagName: "br",
              properties: {},
              children: [],
            });
          } else {
            nextChildren.push({ type: "text", value: part });
          }
        }
        continue;
      }

      walk(child);
      nextChildren.push(child);
    }

    node.children = nextChildren;
  };

  return (tree: HastNode) => {
    walk(tree);
  };
}

function extractFencedCodeBlock(children: ReactNode): {
  language: string | null;
  code: string;
} | null {
  if (!isValidElement<{ className?: string; children?: ReactNode }>(children)) {
    return null;
  }
  const className = children.props.className ?? "";
  const langMatch = className.match(/language-([a-z0-9_-]+)/i);
  const language = langMatch ? langMatch[1].toLowerCase() : null;
  const raw = Array.isArray(children.props.children)
    ? children.props.children.join("")
    : String(children.props.children ?? "");

  return {
    language,
    code: raw.replace(/\n$/, ""),
  };
}

const markdownComponents: Components = {
  h1: ({ children }) => (
    <h1 className="mt-7 mb-3 font-serif text-2xl leading-[1.2] font-normal tracking-[-0.015em] text-[var(--ink)] first:mt-0">
      {children}
    </h1>
  ),
  h2: ({ children }) => (
    <h2 className="mt-9 mb-4 border-b border-[var(--hairline)] pb-2 font-mono text-[12px] leading-[16px] font-medium tracking-[0.08em] text-[var(--ink-muted)] uppercase first:mt-0">
      {children}
    </h2>
  ),
  h3: ({ children }) => (
    <h3 className="mt-6 mb-2.5 font-sans text-base leading-[24px] font-medium tracking-[-0.01em] text-[var(--ink)] first:mt-0">
      {children}
    </h3>
  ),
  h4: ({ children }) => (
    <h4 className="mt-5 mb-2 font-mono text-[12px] leading-[18px] font-medium tracking-[0.06em] text-[var(--ink)] uppercase first:mt-0">
      {children}
    </h4>
  ),
  hr: () => <hr className="my-6 border-0 border-t border-[var(--hairline)]" />,
  p: ({ children }) => (
    <p className="my-4 text-[15px] leading-7 text-[var(--ink)]">{children}</p>
  ),
  ul: ({ children }) => (
    <ul className="my-4 list-disc space-y-2 pl-5 text-[15px] leading-7 text-[var(--ink)] marker:text-[var(--ink-subtle)]">
      {children}
    </ul>
  ),
  ol: ({ children }) => (
    <ol className="my-4 list-decimal space-y-2 pl-5 text-[15px] leading-7 text-[var(--ink)] marker:font-mono marker:text-xs marker:text-[var(--ink-muted)]">
      {children}
    </ol>
  ),
  li: ({ children }) => <li className="leading-7">{children}</li>,
  strong: ({ children }) => (
    <strong className="font-semibold text-[var(--ink)]">{children}</strong>
  ),
  img: ({ src, alt }) => (
    <DiagramImage
      src={typeof src === "string" ? src : undefined}
      alt={typeof alt === "string" ? alt : undefined}
    />
  ),
  table: ({ children }) => (
    <div className="my-6 w-full overflow-x-auto rounded-none border border-[var(--hairline)] bg-[var(--surface)]">
      <table className="m-0 w-full border-collapse text-left text-sm">
        {children}
      </table>
    </div>
  ),
  thead: ({ children }) => (
    <thead className="border-b border-[var(--hairline)] bg-[var(--surface-elevated)]">
      {children}
    </thead>
  ),
  tbody: ({ children }) => (
    <tbody className="divide-y divide-[var(--hairline)]">{children}</tbody>
  ),
  th: ({ children }) => (
    <th className="px-4 py-2.5 font-mono text-[11px] leading-[14px] font-medium tracking-[0.08em] text-[var(--ink-muted)] uppercase">
      {children}
    </th>
  ),
  td: ({ children }) => (
    <td className="px-4 py-3 align-top text-[13px] leading-[22px] text-[var(--ink)] [&_br]:my-1 [&_br]:block [&_br]:content-['']">
      {children}
    </td>
  ),
  blockquote: ({ children }) => (
    <blockquote className="my-5 rounded-none border-l-2 border-[var(--hairline-strong)] bg-[var(--surface)] px-4 py-3 text-[15px] leading-7 text-[var(--ink-muted)] not-italic">
      {children}
    </blockquote>
  ),
  code: ({ className, children, ...props }) => {
    const isBlock =
      Boolean(className?.includes("language-")) ||
      String(children).includes("\n");
    if (isBlock) {
      return (
        <code
          className={`${className ?? ""} font-mono text-[13px] leading-[22px]`}
          {...props}
        >
          {children}
        </code>
      );
    }

    return (
      <code
        className="rounded-sm border border-[var(--hairline)] bg-[var(--surface-elevated)] px-1.5 py-0.5 font-mono text-[0.85em] font-normal text-[var(--ink)] before:content-none after:content-none"
        {...props}
      >
        {children}
      </code>
    );
  },
  pre: ({ children }) => {
    const fenced = extractFencedCodeBlock(children);
    if (fenced?.language === "mermaid") {
      return <MermaidDiagram code={fenced.code} />;
    }
    if (fenced?.language === "svg") {
      return <SvgDiagram svg={fenced.code} />;
    }

    return (
      <pre className="my-5 overflow-x-auto rounded-none border border-[var(--hairline)] bg-[var(--surface-elevated)] p-4 font-mono text-[13px] leading-[22px] text-[var(--ink)] [&_code]:border-0 [&_code]:bg-transparent [&_code]:p-0 [&_code]:text-inherit [&_code]:font-normal [&_code]:text-[0.875em]">
        {children}
      </pre>
    );
  },
};

export function MarkdownRenderer({ content }: MarkdownRendererProps) {
  return (
    <div className="max-w-none text-[var(--ink)]">
      <ReactMarkdown
        remarkPlugins={[remarkGfm, remarkMath]}
        rehypePlugins={[rehypeSafeBr, rehypeKatex]}
        components={markdownComponents}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
