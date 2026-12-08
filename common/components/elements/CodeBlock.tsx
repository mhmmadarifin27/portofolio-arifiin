"use client";

import dynamic from "next/dynamic";
import css from "react-syntax-highlighter/dist/cjs/languages/prism/css";
import diff from "react-syntax-highlighter/dist/cjs/languages/prism/diff";
import javascript from "react-syntax-highlighter/dist/cjs/languages/prism/javascript";
import tsx from "react-syntax-highlighter/dist/cjs/languages/prism/tsx";
import typescript from "react-syntax-highlighter/dist/cjs/languages/prism/typescript";
import { useEffect, useState } from "react";
import { PrismLight as SyntaxHighlighter } from "react-syntax-highlighter";
import { a11yDark as themeColor } from "react-syntax-highlighter/dist/cjs/styles/prism";
import {
  HiCheckCircle as CheckIcon,
  HiOutlineClipboardCopy as CopyIcon,
} from "react-icons/hi";

type CodeProps = {
  inline?: boolean;
  className?: string;
  children?: React.ReactNode;
};

const languages = {
  javascript: "javascript",
  typescript: "typescript",
  diff: "diff",
  tsx: "tsx",
  css: "css",
};

SyntaxHighlighter.registerLanguage(languages.javascript, javascript);
SyntaxHighlighter.registerLanguage(languages.typescript, typescript);
SyntaxHighlighter.registerLanguage(languages.diff, diff);
SyntaxHighlighter.registerLanguage(languages.tsx, tsx);
SyntaxHighlighter.registerLanguage(languages.css, css);

const CodeBlock = ({
  className = "",
  children,
  inline,
  ...props
}: CodeProps) => {
  const [isCopied, setIsCopied] = useState<boolean>(false);
  const match = /language-(\w+)/.exec(className || "");

  const handleCopy = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setIsCopied(true);
    } catch {
      // Clipboard API unavailable
    }
  };

  useEffect(() => {
    if (!isCopied) return;
    const timeout = setTimeout(() => setIsCopied(false), 2000);
    return () => clearTimeout(timeout);
  }, [isCopied]);

  if (inline) {
    return (
      <code className="rounded-md bg-neutral-200 px-2 py-1 text-[14px] font-light text-sky-600 dark:bg-neutral-700 dark:text-sky-300">
        {children}
      </code>
    );
  }

  return (
    <div className="relative">
      <button
        className="absolute right-3 top-3 rounded-lg border border-neutral-700 p-2 hover:bg-neutral-800"
        type="button"
        aria-label="Copy to Clipboard"
        onClick={() => handleCopy(String(children ?? ""))}
      >
        {!isCopied ? (
          <CopyIcon size={18} className="text-neutral-400" />
        ) : (
          <CheckIcon size={18} className="text-primary" />
        )}
      </button>

      <SyntaxHighlighter
        {...props}
        style={themeColor}
        customStyle={{
          padding: "20px",
          fontSize: "14px",
          borderRadius: "8px",
          paddingRight: "50px",
        }}
        PreTag="div"
        language={match ? match[1] : "javascript"}
        wrapLongLines={true}
      >
        {String(children).replace(/\n$/, "")}
      </SyntaxHighlighter>
    </div>
  );
};

const LoadingPlaceholder = () => <div className="mb-12 mt-12 h-36 w-full" />;

export default dynamic(() => Promise.resolve(CodeBlock), {
  ssr: false,
  loading: LoadingPlaceholder,
});
