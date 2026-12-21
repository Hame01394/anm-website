
"use client";

import { useState, useRef, useEffect } from "react";
import ReactMarkdown from "react-markdown";
import {
  MessageCircle,
  X,
  Send,
  LoaderCircle,
  ExternalLink,
} from "lucide-react";

type Message = {
  role: "user" | "assistant";
  content: string;
};

type Source = {
  title: string;
  url: string;
};

function cleanMarkdown(content: string) {
  return content
    .replace(/\\([*_~`#[\]()])/g, "$1")
    .replace(/\\(?=&(?:#\d+|#x[\da-f]+|[a-z]+);)/gi, "");
}

export default function ANMAssistant() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content:
        "Welcome to the Aga'azian National Movement. I am the ANM Digital Assistant. How can I help you today?",
    },
  ]);

  const [sources, setSources] = useState<Source[]>([]);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, loading, open]);

  async function sendMessage(event: React.FormEvent) {
    event.preventDefault();

    const question = input.trim();

    if (!question || loading) return;

    const updatedMessages: Message[] = [
      ...messages,
      { role: "user", content: question },
    ];

    setMessages(updatedMessages);
    setInput("");
    setLoading(true);
    setSources([]);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: question,
          history: updatedMessages.slice(-7, -1),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error || "Something went wrong. Please try again.",
        );
      }

      setMessages((current) => [
        ...current,
        {
          role: "assistant",
          content: data.answer,
        },
      ]);

      setSources(data.sources || []);
    } catch (error) {
      setMessages((current) => [
        ...current,
        {
          role: "assistant",
          content:
            error instanceof Error
              ? error.message
              : "Sorry, I could not connect. Please try again.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed bottom-5 right-5 z-[100]">
      {open && (
        <section className="mb-4 flex h-[min(620px,75vh)] w-[min(410px,calc(100vw-32px))] flex-col overflow-hidden rounded-2xl border border-[#c9a45c]/40 bg-white shadow-2xl">
          <header className="flex items-center justify-between bg-[#142b45] px-5 py-4 text-white">
            <div>
              <h2 className="font-semibold">
                ANM Digital Assistant
              </h2>
              <p className="mt-1 text-xs text-white/75">
                Aga'azian National Movement
              </p>
            </div>

            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close assistant"
              className="rounded-full p-2 transition hover:bg-white/10"
            >
              <X size={20} />
            </button>
          </header>

          <div
            className="flex-1 space-y-4 overflow-y-auto bg-[#f8f5ed] p-4"
            aria-live="polite"
          >
            {messages.map((message, index) => (
              <div
                key={index}
                className={`flex ${
                  message.role === "user"
                    ? "justify-end"
                    : "justify-start"
                }`}
              >
                <div
                  className={`max-w-[90%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                    message.role === "user"
                      ? "whitespace-pre-wrap rounded-br-sm bg-[#142b45] text-white"
                      : "rounded-bl-sm border border-gray-200 bg-white text-[#142b45]"
                  }`}
                >
                  {message.role === "assistant" ? (
                    <div className="anm-assistant-markdown">
                      <ReactMarkdown
                        components={{
                          h1: ({ children }) => (
                            <h1 className="mb-2 mt-3 text-base font-bold">
                              {children}
                            </h1>
                          ),
                          h2: ({ children }) => (
                            <h2 className="mb-2 mt-3 font-bold">
                              {children}
                            </h2>
                          ),
                          h3: ({ children }) => (
                            <h3 className="mb-2 mt-3 font-semibold">
                              {children}
                            </h3>
                          ),
                          p: ({ children }) => (
                            <p className="mb-2 last:mb-0">
                              {children}
                            </p>
                          ),
                          strong: ({ children }) => (
                            <strong className="font-bold">
                              {children}
                            </strong>
                          ),
                          ul: ({ children }) => (
                            <ul className="mb-3 ml-5 list-disc space-y-1">
                              {children}
                            </ul>
                          ),
                          ol: ({ children }) => (
                            <ol className="mb-3 ml-5 list-decimal space-y-1">
                              {children}
                            </ol>
                          ),
                          li: ({ children }) => (
                            <li className="pl-1">{children}</li>
                          ),
                          a: ({ children, href }) => (
                            <a
                              href={href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="font-medium text-blue-700 underline"
                            >
                              {children}
                            </a>
                          ),
                          blockquote: ({ children }) => (
                            <blockquote className="my-2 border-l-2 border-[#c9a45c] pl-3 italic">
                              {children}
                            </blockquote>
                          ),
                          hr: () => (
                            <hr className="my-3 border-gray-200" />
                          ),
                        }}
                      >
                        {cleanMarkdown(message.content)}
                      </ReactMarkdown>
                    </div>
                  ) : (
                    message.content
                  )}
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex items-center gap-2 text-sm text-[#142b45]/70">
                <LoaderCircle
                  className="animate-spin"
                  size={17}
                />
                ANM Assistant is thinking...
              </div>
            )}

            {sources.length > 0 && (
              <div className="rounded-xl border border-[#c9a45c]/40 bg-white p-3">
                <p className="mb-3 text-xs font-semibold text-[#142b45]">
                  Official ANM website sources
                </p>

                <div className="space-y-2">
                  {sources.map((source) => (
                    <a
                      key={source.url}
                      href={source.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-start gap-2 text-xs text-blue-700 hover:underline"
                    >
                      <ExternalLink
                        size={13}
                        className="mt-0.5 shrink-0"
                      />
                      <span>{source.title}</span>
                    </a>
                  ))}
                </div>
              </div>
            )}

            <div ref={bottomRef} />
          </div>

          <form
            onSubmit={sendMessage}
            className="flex items-center gap-2 border-t border-gray-200 bg-white p-3"
          >
            <input
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Ask ANM a question..."
              maxLength={2000}
              disabled={loading}
              className="min-w-0 flex-1 rounded-xl border border-gray-300 px-3 py-3 text-sm text-gray-900 outline-none focus:border-[#c9a45c]"
            />

            <button
              type="submit"
              disabled={!input.trim() || loading}
              aria-label="Send message"
              className="rounded-xl bg-[#142b45] p-3 text-white transition hover:bg-[#203e60] disabled:opacity-40"
            >
              <Send size={18} />
            </button>
          </form>

          <div className="bg-white pb-2 text-center text-[10px] text-gray-500">
            AI-generated answers based on public ANM information.
          </div>
        </section>
      )}

      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-label={
          open ? "Close ANM assistant" : "Open ANM assistant"
        }
        className="ml-auto flex h-14 w-14 items-center justify-center rounded-full border-2 border-[#c9a45c] bg-[#142b45] text-white shadow-xl transition hover:scale-105 hover:bg-[#203e60]"
      >
        {open ? <X size={25} /> : <MessageCircle size={26} />}
      </button>
    </div>
  );
}
