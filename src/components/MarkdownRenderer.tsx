import ReactMarkdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";

interface MarkdownRendererProps {
  content: string;
}

const markdownComponents: Components = {
  table: ({ children }) => (
    <div className="my-6 overflow-x-auto rounded-lg border border-[#E7E5E4] dark:border-slate-700">
      <table className="m-0 w-full border-collapse text-left text-sm">
        {children}
      </table>
    </div>
  ),
  thead: ({ children }) => (
    <thead className="bg-[#F5F5F4] text-[#1C1917] dark:bg-slate-800/90 dark:text-slate-100">
      {children}
    </thead>
  ),
  th: ({ children }) => (
    <th className="border-b border-[#E7E5E4] px-4 py-2.5 font-semibold dark:border-slate-700">
      {children}
    </th>
  ),
  td: ({ children }) => (
    <td className="border-b border-[#E7E5E4]/80 px-4 py-2.5 align-top text-[#44403C] dark:border-slate-800 dark:text-slate-300">
      {children}
    </td>
  ),
  blockquote: ({ children }) => (
    <blockquote className="my-5 border-l-3 border-[#0F766E] bg-[#0F766E]/5 px-4 py-3 text-[#292524] not-italic dark:border-teal-400 dark:bg-teal-400/10 dark:text-slate-200">
      {children}
    </blockquote>
  ),
  code: ({ className, children, ...props }) => {
    const isBlock =
      Boolean(className?.includes("language-")) ||
      String(children).includes("\n");
    if (isBlock) {
      return (
        <code className={`${className ?? ""} font-mono text-[0.875em]`} {...props}>
          {children}
        </code>
      );
    }

    return (
      <code
        className="rounded bg-[#F5F5F4] px-1.5 py-0.5 font-mono text-[0.85em] font-medium text-[#0F766E] before:content-none after:content-none dark:bg-slate-800 dark:text-teal-300"
        {...props}
      >
        {children}
      </code>
    );
  },
  pre: ({ children }) => (
    <pre className="my-5 overflow-x-auto rounded-lg border border-[#E7E5E4] bg-[#1C1917] p-4 text-sm text-[#FAFAF8] dark:border-slate-700 dark:bg-slate-950 [&_code]:bg-transparent [&_code]:p-0 [&_code]:text-inherit [&_code]:font-normal [&_code]:text-[0.875em]">
      {children}
    </pre>
  ),
};

export function MarkdownRenderer({ content }: MarkdownRendererProps) {
  return (
    <div className="prose prose-stone max-w-none dark:prose-invert prose-headings:scroll-mt-20 prose-headings:font-semibold prose-headings:tracking-tight prose-h2:mt-8 prose-h2:mb-3 prose-h2:border-b prose-h2:border-[#E7E5E4] prose-h2:pb-2 prose-h2:text-lg dark:prose-h2:border-slate-800 prose-p:leading-7 prose-li:leading-7 prose-strong:text-[#1C1917] dark:prose-strong:text-slate-100">
      <ReactMarkdown
        remarkPlugins={[remarkGfm, remarkMath]}
        rehypePlugins={[rehypeKatex]}
        components={markdownComponents}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
