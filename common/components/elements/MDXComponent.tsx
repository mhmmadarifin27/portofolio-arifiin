import remarkGfm from "remark-gfm";
import ReactMarkdown from "react-markdown";
import { ReactNode } from "react";

import CodeBlock from "./CodeBlock";

interface MarkdownRendererProps {
  children: string;
}

interface TableProps {
  children?: ReactNode;
}

const Table = (props: TableProps & React.HTMLProps<HTMLTableElement>) => (
  <div className="table-container overflow-auto rounded-xl border border-neutral-300/80 dark:border-neutral-800">
    <table className="table w-full text-sm" {...props}>
      {props.children}
    </table>
  </div>
);

const MDXComponent = ({ children }: MarkdownRendererProps) => {
  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      components={{
        a: (props) => (
          <a
            className="cursor-pointer font-medium text-primary underline-offset-4 hover:underline"
            target="_blank"
            rel="noopener noreferrer"
            {...props}
          />
        ),
        p: (props) => (
          <p
            {...props}
            className="font-sans text-[15px] leading-[1.85] text-neutral-700 dark:text-neutral-300"
          />
        ),
        strong: (props) => (
          <strong
            {...props}
            className="font-semibold text-neutral-950 dark:text-neutral-100"
          />
        ),
        h2: (props) => (
          <h2
            className="mt-8 flex items-center gap-2.5 border-b border-dashed border-neutral-300/80 pb-2 font-sans text-lg font-semibold text-neutral-950 first:mt-0 dark:border-neutral-800 dark:text-neutral-100 sm:text-xl"
            {...props}
          />
        ),
        h3: (props) => (
          <h3
            className="pt-3 text-[16px] font-semibold leading-snug text-neutral-900 dark:text-neutral-200"
            {...props}
          />
        ),
        ul: (props) => (
          <ul
            className="list-disc space-y-2.5 pl-6 font-sans text-[15px] leading-[1.8] text-neutral-700 marker:text-primary dark:text-neutral-300"
            {...props}
          />
        ),
        ol: (props) => (
          <ol
            className="list-decimal space-y-2.5 pl-6 font-sans text-[15px] leading-[1.8] text-neutral-700 marker:font-semibold marker:text-primary dark:text-neutral-300"
            {...props}
          />
        ),
        code: ({ className, children, ...rest }) => {
          const text = String(children ?? "");
          const isBlock = Boolean(className?.includes("language-")) || text.includes("\n");
          if (!isBlock) {
            return (
              <code className="rounded-md border border-neutral-300/70 bg-neutral-200/75 px-1.5 py-0.5 font-mono text-[13px] font-medium text-neutral-900 dark:border-neutral-700/80 dark:bg-neutral-800/90 dark:text-primary">
                {children}
              </code>
            );
          }
          return (
            <CodeBlock className={className} inline={false} {...rest}>
              {children}
            </CodeBlock>
          );
        },
        blockquote: (props) => (
          <blockquote
            className="rounded-xl border-l-4 border-l-primary bg-neutral-200/60 py-3 pl-5 pr-4 text-sm text-neutral-800 dark:bg-neutral-800/70 dark:text-neutral-200"
            {...props}
          />
        ),
        table: (props) => <Table {...props} />,
        th: ({ children, ...rest }) => (
          <th
            className="border-b border-neutral-300 bg-neutral-200/60 px-3 py-2 text-left font-semibold text-neutral-900 dark:border-neutral-700 dark:bg-neutral-800/70 dark:text-neutral-100"
            {...rest}
          >
            {children}
          </th>
        ),
        td: ({ children, ...rest }) => (
          <td
            className="border-t border-neutral-200 px-3 py-2 dark:border-neutral-800"
            {...rest}
          >
            {children}
          </td>
        ),
      }}
    >
      {children}
    </ReactMarkdown>
  );
};

export default MDXComponent;
