"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useLocale } from "next-intl";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import {
  HiOutlinePaperAirplane as SendIcon,
  HiOutlinePlusCircle as NewChatIcon,
  HiOutlineX as CloseIcon,
} from "react-icons/hi";
import BatmanMascot from "./BatmanMascot";

const SESSION_TOKEN_LIMIT = 8000;
const AUTO_PEEK_KEY = "chat-auto-peek-shown";

interface TokenUsage {
  promptTokens: number;
  completionTokens: number;
  totalTokens: number;
}

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
  tokens?: number;
}

const QUICK_PROMPTS_ID = [
  "Proyek apa saja yang pernah dibuat?",
  "Apa tech stack utamanya?",
  "Bagaimana cara menghubungi Arifin?",
];

const QUICK_PROMPTS_EN = [
  "What projects has Arifin built?",
  "What is Arifin's main tech stack?",
  "How can I contact or hire Arifin?",
];

const ChatWidget = () => {
  const locale = useLocale();
  const isId = locale === "id";

  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [tokenStats, setTokenStats] = useState({
    prompt: 0,
    completion: 0,
    total: 0,
  });
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const autoCloseTimerRef = useRef<number | null>(null);
  const userInteractedRef = useRef(false);

  const cancelAutoClose = () => {
    userInteractedRef.current = true;
    if (autoCloseTimerRef.current !== null) {
      window.clearTimeout(autoCloseTimerRef.current);
      autoCloseTimerRef.current = null;
    }
  };

  // Auto-open once on desktop (xl) for 6 seconds unless the visitor interacts
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.innerWidth < 1280) return;

    try {
      if (window.sessionStorage.getItem(AUTO_PEEK_KEY) === "true") return;
      window.sessionStorage.setItem(AUTO_PEEK_KEY, "true");
    } catch {
      return;
    }

    const openTimer = window.setTimeout(() => {
      if (userInteractedRef.current) return;
      setIsOpen(true);
      autoCloseTimerRef.current = window.setTimeout(() => {
        if (!userInteractedRef.current) {
          setIsOpen(false);
        }
      }, 6000);
    }, 1200);

    return () => {
      window.clearTimeout(openTimer);
      if (autoCloseTimerRef.current !== null) {
        window.clearTimeout(autoCloseTimerRef.current);
        autoCloseTimerRef.current = null;
      }
    };
  }, []);

  const greeting = isId
    ? "Halo! Ada yang ingin ditanyakan seputar proyek, keahlian, pengalaman, atau cara menghubungi Muhammad Arifin?"
    : "Hi! Feel free to ask anything about Muhammad Arifin's projects, tech stack, experience, or how to get in touch.";

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  const handleNewChat = () => {
    if (isLoading) return;
    setMessages([]);
    setTokenStats({ prompt: 0, completion: 0, total: 0 });
    setInput("");
  };

  const sendMessage = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || isLoading) return;

    const nextMessages: ChatMessage[] = [
      ...messages,
      { role: "user", content: trimmed },
    ];
    setMessages(nextMessages);
    setInput("");
    setIsLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: nextMessages.map(({ role, content }) => ({ role, content })),
          locale,
        }),
      });

      const data = (await res.json()) as {
        reply?: string;
        usage?: TokenUsage;
        error?: string;
      };
      if (res.ok && data.reply) {
        const promptTok = data.usage?.promptTokens ?? 0;
        const compTok = data.usage?.completionTokens ?? 0;
        const used = data.usage?.totalTokens ?? 0;
        if (used > 0) {
          setTokenStats((prev) => ({
            prompt: prev.prompt + promptTok,
            completion: prev.completion + compTok,
            total: prev.total + used,
          }));
        }
        setMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            content: data.reply as string,
            tokens: used > 0 ? used : undefined,
          },
        ]);
      } else {
        setMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            content: isId
              ? "Maaf, sedang ada gangguan koneksi ke AI. Silakan coba lagi sebentar."
              : "Sorry, there was an issue connecting to the AI. Please try again shortly.",
          },
        ]);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: isId
            ? "Gagal terhubung ke server. Coba periksa koneksi internet Anda."
            : "Failed to reach the server. Please check your internet connection.",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const quickPrompts = isId ? QUICK_PROMPTS_ID : QUICK_PROMPTS_EN;
  const usageRatio = Math.min(1, tokenStats.total / SESSION_TOKEN_LIMIT);
  const usagePct = Math.min(100, Math.round(usageRatio * 100));
  const ringCircumference = 2 * Math.PI * 7;
  const ringOffset = ringCircumference * (1 - usageRatio);
  const usageTone =
    usagePct >= 90
      ? "text-red-500"
      : usagePct >= 70
        ? "text-amber-500"
        : "text-emerald-500 dark:text-primary";

  return (
    <>
      {/* Desktop: Batman Mascot itself acts as the AI launcher */}
      <BatmanMascot
        isChatOpen={isOpen}
        onToggleChat={() => {
          cancelAutoClose();
          setIsOpen((prev) => !prev);
        }}
      />

      {/* Chat Dialog + Mobile/Tablet Mini Batman FAB */}
      <div className="pointer-events-none fixed bottom-[88px] right-4 z-[70] flex flex-col items-end lg:bottom-6 lg:right-6 xl:bottom-[215px] xl:left-2 xl:right-auto xl:items-start">
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.96 }}
              transition={{ duration: 0.18 }}
              onMouseEnter={cancelAutoClose}
              onPointerDown={cancelAutoClose}
              onFocus={cancelAutoClose}
              className="pointer-events-auto relative mb-3 w-[calc(100vw-2rem)] max-w-[350px]"
              role="dialog"
              aria-label="Chat"
            >
            <div className="relative flex h-[430px] max-h-[72vh] w-full flex-col overflow-hidden rounded-2xl border border-neutral-300/90 bg-light/95 shadow-2xl backdrop-blur-xl dark:border-neutral-800 dark:bg-neutral-950/95">
            {/* Header */}
            <div className="flex items-center justify-between border-b border-neutral-200 px-3.5 py-2.5 dark:border-neutral-800">
              <div>
                <h3 className="text-sm font-bold leading-tight text-neutral-900 dark:text-neutral-50">
                  Chat
                </h3>
                <p className="text-[10px] text-neutral-500 dark:text-neutral-400">
                  {isId ? "Info Portofolio" : "Portfolio Info"}
                </p>
              </div>

              <div className="flex items-center gap-1">
                <div
                  title={
                    isId
                      ? `Penggunaan token sesi: ${usagePct}%`
                      : `Session token usage: ${usagePct}%`
                  }
                  aria-label={
                    isId ? "Status batas token" : "Token limit status"
                  }
                  className="inline-flex items-center gap-1.5 rounded-lg border border-neutral-200 px-2 py-1 text-[11px] font-semibold text-neutral-700 dark:border-neutral-800 dark:text-neutral-200"
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 18 18"
                    className="-rotate-90"
                    aria-hidden="true"
                  >
                    <circle
                      cx="9"
                      cy="9"
                      r="7"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      className="text-neutral-300 dark:text-neutral-700"
                    />
                    <circle
                      cx="9"
                      cy="9"
                      r="7"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeDasharray={ringCircumference}
                      strokeDashoffset={ringOffset}
                      className={`transition-all duration-300 ${usageTone}`}
                    />
                  </svg>
                  <span>{usagePct}%</span>
                </div>
                <button
                  type="button"
                  onClick={handleNewChat}
                  disabled={isLoading || messages.length === 0}
                  title={isId ? "Percakapan Baru" : "New Chat"}
                  className="inline-flex items-center gap-1 rounded-lg border border-neutral-200 px-2 py-1 text-[11px] font-medium text-neutral-600 transition-colors hover:border-primary hover:text-neutral-900 disabled:opacity-40 dark:border-neutral-800 dark:text-neutral-300 dark:hover:border-primary dark:hover:text-primary"
                >
                  <NewChatIcon size={14} />
                  <span>{isId ? "Baru" : "New"}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  title={isId ? "Tutup" : "Close"}
                  aria-label={isId ? "Tutup" : "Close"}
                  className="rounded-lg p-1.5 text-neutral-500 transition-colors hover:bg-neutral-200/70 hover:text-neutral-900 dark:text-neutral-400 dark:hover:bg-neutral-800 dark:hover:text-neutral-100"
                >
                  <CloseIcon size={17} />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div
              ref={scrollRef}
              className="flex-1 space-y-3 overflow-y-auto px-4 py-3 text-xs leading-relaxed"
            >
              <div className="max-w-[88%] rounded-2xl rounded-tl-sm bg-neutral-200/80 px-3.5 py-2.5 text-neutral-800 dark:bg-neutral-800/90 dark:text-neutral-100">
                {greeting}
              </div>

              {messages.length === 0 && (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {quickPrompts.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => sendMessage(prompt)}
                      className="rounded-full border border-neutral-300 bg-light px-3 py-1 text-left text-[11px] font-medium text-neutral-700 transition-colors hover:border-primary hover:text-neutral-950 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-300 dark:hover:border-primary dark:hover:text-primary"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              )}

              {messages.map((msg, idx) => (
                <div
                  key={idx}
                  className={
                    msg.role === "user"
                      ? "ml-auto max-w-[85%] rounded-2xl rounded-tr-sm bg-primary px-3.5 py-2.5 font-medium text-neutral-950 whitespace-pre-wrap"
                      : "max-w-[88%] space-y-1"
                  }
                >
                  {msg.role === "assistant" ? (
                    <>
                      <div className="rounded-2xl rounded-tl-sm bg-neutral-200/80 px-3.5 py-2.5 text-neutral-800 dark:bg-neutral-800/90 dark:text-neutral-100 [&_a]:font-medium [&_a]:text-amber-700 [&_a]:underline dark:[&_a]:text-primary [&_code]:rounded [&_code]:bg-black/10 [&_code]:px-1 [&_code]:py-0.5 [&_code]:text-[11px] dark:[&_code]:bg-white/10 [&_li]:my-0.5 [&_ol]:my-1.5 [&_ol]:list-decimal [&_ol]:pl-4 [&_p+p]:mt-2 [&_strong]:font-bold [&_strong]:text-neutral-950 dark:[&_strong]:text-white [&_ul]:my-1.5 [&_ul]:list-disc [&_ul]:pl-4">
                        <ReactMarkdown
                          remarkPlugins={[remarkGfm]}
                          components={{
                            a: ({ ...props }) => (
                              <a
                                {...props}
                                target="_blank"
                                rel="noopener noreferrer"
                              />
                            ),
                          }}
                        >
                          {msg.content}
                        </ReactMarkdown>
                      </div>
                      {msg.tokens ? (
                        <span className="block pl-1 text-[10px] text-neutral-400 dark:text-neutral-500">
                          ⚡ {msg.tokens.toLocaleString()} tokens
                        </span>
                      ) : null}
                    </>
                  ) : (
                    msg.content
                  )}
                </div>
              ))}

              {isLoading && (
                <div className="w-fit rounded-2xl rounded-tl-sm bg-neutral-200/80 px-3.5 py-2 text-neutral-500 dark:bg-neutral-800/90 dark:text-neutral-400">
                  {isId ? "Mengetik..." : "Thinking..."}
                </div>
              )}
            </div>

            {/* Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendMessage(input);
              }}
              className="flex items-center gap-2 border-t border-neutral-200 p-3 dark:border-neutral-800"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={
                  isId ? "Tanya tentang Arifin..." : "Ask about Arifin..."
                }
                disabled={isLoading}
                className="flex-1 rounded-xl border border-neutral-300 bg-light px-3 py-2 text-base text-neutral-900 outline-none focus:border-primary dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-100 sm:text-xs"
              />
              <button
                type="submit"
                disabled={isLoading || !input.trim()}
                aria-label={isId ? "Kirim pesan" : "Send message"}
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-primary text-neutral-950 transition-transform hover:brightness-105 active:scale-95 disabled:opacity-50"
              >
                <SendIcon size={15} className="rotate-45" />
              </button>
            </form>
            </div>
            {/* Speech-bubble tail pointing down toward Batman */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-2 right-[19px] h-4 w-4 rotate-45 border-b border-r border-neutral-300/90 bg-light/95 dark:border-neutral-800 dark:bg-neutral-950/95 xl:left-[88px] xl:right-auto"
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile & Tablet (< xl): Mini Chibi Batman Floating Button */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={
          isOpen
            ? isId
              ? "Tutup obrolan"
              : "Close chat"
            : isId
              ? "Buka obrolan"
              : "Open chat"
        }
        className="pointer-events-auto relative flex h-[54px] w-[54px] items-center justify-center rounded-full border-2 border-primary bg-neutral-900 text-white shadow-xl transition-transform duration-200 hover:scale-105 active:scale-95 xl:hidden"
      >
        {isOpen ? (
          <CloseIcon size={22} className="text-primary" />
        ) : (
          <svg
            width="30"
            height="30"
            viewBox="0 0 64 64"
            fill="none"
            aria-hidden="true"
          >
            {/* Mini Chibi Batman Head */}
            <path
              d="M16 26L14 8L24 18H40L50 8L48 26C51 30 52 35 50 42C47 50 40 54 32 54C24 54 17 50 14 42C12 35 13 30 16 26Z"
              fill="#1f2937"
              stroke="#fbe400"
              strokeWidth="2.5"
            />
            {/* Mask Jaw Cutout */}
            <path
              d="M21 39C23 47 27 51 32 51C37 51 41 47 43 39L37 42H27L21 39Z"
              fill="#fde68a"
            />
            {/* White Glowing Eyes */}
            <path d="M21 31L28 33L22 35Z" fill="#ffffff" />
            <path d="M43 31L36 33L42 35Z" fill="#ffffff" />
          </svg>
        )}
      </button>
    </div>
    </>
  );
};

export default ChatWidget;
