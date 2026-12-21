
"use client";

import { useState, useRef, useEffect } from "react";
import ReactMarkdown from "react-markdown";
import {
  MessageCircle,
  X,
  Send,
  LoaderCircle,
  ExternalLink,
  ArrowRight,
  Flag,
  Lightbulb,
  Globe,
  BookOpen,
  Users,
  RotateCcw,
  Compass,
  ChevronRight,
  Scale,
} from "lucide-react";

type Message = {
  role: "user" | "assistant";
  content: string;
};

type Source = {
  title: string;
  url: string;
};

const topics = [
  {
    title: "Discover ANM",
    description: "Our mission, principles and leadership",
    icon: Flag,
    question:
      "What is the Aga'azian National Movement, and what are its mission and principles?",
  },
  {
    title: "The Dictatorship in Eritrea",
    description:
      "Political repression, human rights and the struggle for democracy",
    icon: Scale,
    question:
      "Explain Eritrea's political system and the history of authoritarian rule since independence in 1993. Discuss the absence of national elections, restrictions on political parties, freedom of expression, independent media and civil liberties, arbitrary detention, and indefinite national service. Explain ANM's position and its proposed peaceful transition to democratic governance. Distinguish documented facts, independent assessments and ANM's political positions.",
  },
  {
    title: "Explore Eritrea 2040",
    description: "Our vision for Eritrea's future",
    icon: Lightbulb,
    question:
      "Explain ANM's Eritrea 2040 vision and its main national development goals.",
  },
  {
    title: "Foreign Policy",
    description: "Our international partnerships",
    icon: Globe,
    question:
      "What is ANM's foreign policy and what international partnerships does it propose?",
  },
  {
    title: "Our Policies",
    description: "National transformation and development",
    icon: BookOpen,
    question:
      "What are ANM's main policies and proposed programmes for national transformation?",
  },
  {
    title: "Participation",
    description: "Membership and ways to get involved",
    icon: Users,
    question:
      "How can someone learn about participating in or supporting the Aga'azian National Movement?",
  },
];

const welcomeMessage =
  "Welcome to the Aga'azian National Movement. I am your ANM Assistant. I can help you understand Eritrea's political reality, explore the challenges facing its people, learn about ANM's mission and policies, discover the Eritrea 2040 vision, and find out how you can get involved. What would you like to explore?";

function cleanMarkdown(content: string) {
  return content
    .replace(/\\([*_~`#[\]()])/g, "$1")
    .replace(/\\(?=&(?:#\d+|#x[\da-f]+|[a-z]+);)/gi, "");
}

export default function ANMAssistant() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [showWelcome, setShowWelcome] = useState(true);
  const [showGreeting, setShowGreeting] = useState(false);

  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: welcomeMessage,
    },
  ]);

  const [sources, setSources] = useState<Source[]>([]);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Show the welcome greeting shortly after the page loads.
  // Automatically hide it after a few seconds.
  useEffect(() => {
    const showTimer = window.setTimeout(() => {
      setShowGreeting(true);
    }, 1200);

    const hideTimer = window.setTimeout(() => {
      setShowGreeting(false);
    }, 10000);

    return () => {
      window.clearTimeout(showTimer);
      window.clearTimeout(hideTimer);
    };
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, loading, open]);

  async function sendQuestion(question: string) {
    const trimmedQuestion = question.trim();

    if (!trimmedQuestion || loading) return;

    setShowWelcome(false);
    setShowGreeting(false);

    const updatedMessages: Message[] = [
      ...messages,
      { role: "user", content: trimmedQuestion },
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
          message: trimmedQuestion,
          history: updatedMessages.slice(-7, -1),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error || "Something went wrong. Please try again."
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

  async function sendMessage(event: React.FormEvent) {
    event.preventDefault();
    await sendQuestion(input);
  }

  function resetConversation() {
    if (loading) return;

    setMessages([
      {
        role: "assistant",
        content: welcomeMessage,
      },
    ]);
    setSources([]);
    setInput("");
    setShowWelcome(true);
  }

  function focusQuestionInput() {
    inputRef.current?.focus();
  }

  function openAssistant() {
    setOpen(true);
    setShowGreeting(false);
  }

  function dismissGreeting() {
    setShowGreeting(false);
  }

  return (
    <div className="fixed bottom-5 right-5 z-[100] flex flex-col items-end">

      {/* Waving hand animation */}
      <style jsx>{`
        @keyframes anmWave {
          0% {
            transform: rotate(0deg);
          }
          15% {
            transform: rotate(18deg);
          }
          30% {
            transform: rotate(-12deg);
          }
          45% {
            transform: rotate(18deg);
          }
          60% {
            transform: rotate(-8deg);
          }
          75% {
            transform: rotate(12deg);
          }
          100% {
            transform: rotate(0deg);
          }
        }

        .anm-wave {
          display: inline-block;
          transform-origin: 70% 70%;
          animation: anmWave 1.8s ease-in-out 3;
        }

        @media (prefers-reduced-motion: reduce) {
          .anm-wave {
            animation: none;
          }
        }
      `}</style>

      {open && (
        <section
          className="mb-4 flex h-[min(720px,85vh)] w-[min(430px,calc(100vw-28px))] flex-col overflow-hidden rounded-[24px] border border-[#c9a45c]/50 bg-[#f8f5ed] shadow-[0_20px_70px_rgba(0,0,0,0.24)]"
          aria-label="ANM Assistant"
        >
          {/* Header */}
          <header className="relative overflow-hidden bg-[#142b45] px-5 pb-5 pt-5 text-white">
            <div className="pointer-events-none absolute -right-12 -top-16 h-44 w-44 rounded-full border border-[#c9a45c]/20" />
            <div className="pointer-events-none absolute -right-5 -top-9 h-28 w-28 rounded-full border border-[#c9a45c]/20" />

            <div className="relative flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#c9a45c]/50 bg-white/10">
                  <Compass size={24} className="text-[#c9a45c]" />
                </div>

                <div>
                  <h2 className="font-semibold tracking-wide">
                    ANM Assistant
                  </h2>
                  <p className="mt-1 text-[11px] text-white/65">
                    Aga'azian National Movement
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={resetConversation}
                  disabled={loading}
                  aria-label="Start a new conversation"
                  className="rounded-full p-2 text-white/80 transition hover:bg-white/10 disabled:opacity-40"
                >
                  <RotateCcw size={17} />
                </button>

                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close ANM Assistant"
                  className="rounded-full p-2 text-white/80 transition hover:bg-white/10"
                >
                  <X size={20} />
                </button>
              </div>
            </div>

            <div className="relative mt-4 flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#c9a45c]" />
              <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-white/65">
                Explore · Understand · Participate
              </p>
            </div>
          </header>

          {/* Conversation */}
          <div
            className="flex-1 space-y-4 overflow-y-auto px-4 py-5"
            aria-live="polite"
          >
            {/* Welcome screen */}
            {showWelcome && messages.length === 1 && (
              <div className="space-y-5">
                <div className="pt-1">
                  <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#a17c36]">
                    Welcome
                  </p>

                  <h3 className="text-[25px] font-bold leading-tight tracking-tight text-[#142b45]">
                    Welcome! How can we help you?
                    <span className="mt-1 block text-[#a17c36]">
                      Discover. Explore. Participate.
                    </span>
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#536174]">
                    Understand Eritrea's political reality, explore the
                    challenges facing its people, discover ANM's policies
                    and vision for change, and learn how you can get involved.
                  </p>
                </div>

                <div className="rounded-xl border border-[#c9a45c]/40 bg-white p-3">
                  <div className="flex items-start gap-2">
                    <Compass
                      size={18}
                      className="mt-0.5 shrink-0 text-[#a17c36]"
                    />
                    <p className="text-xs leading-relaxed text-[#536174]">
                      Your guide to understanding the movement, exploring
                      its proposals, and learning about Eritrea's political
                      and national future.
                    </p>
                  </div>
                </div>

                <div>
                  <h4 className="mb-3 text-xs font-bold uppercase tracking-[0.14em] text-[#142b45]">
                    What would you like to explore?
                  </h4>

                  <div className="space-y-2">
                    {topics.map((topic) => {
                      const Icon = topic.icon;

                      return (
                        <button
                          key={topic.title}
                          type="button"
                          onClick={() => sendQuestion(topic.question)}
                          disabled={loading}
                          className="group flex w-full items-center gap-3 rounded-xl border border-[#e5dfd2] bg-white p-3 text-left transition hover:border-[#c9a45c] hover:shadow-sm disabled:opacity-50"
                        >
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#142b45] text-[#c9a45c] transition group-hover:bg-[#203e60]">
                            <Icon size={19} />
                          </div>

                          <div className="min-w-0 flex-1">
                            <p className="text-sm font-semibold text-[#142b45]">
                              {topic.title}
                            </p>
                            <p className="mt-0.5 text-[11px] text-gray-500">
                              {topic.description}
                            </p>
                          </div>

                          <ChevronRight
                            size={17}
                            className="shrink-0 text-[#a17c36] transition group-hover:translate-x-1"
                          />
                        </button>
                      );
                    })}

                    {/* Ask your own question */}
                    <button
                      type="button"
                      onClick={focusQuestionInput}
                      className="group flex w-full items-center gap-3 rounded-xl border border-dashed border-[#c9a45c] bg-white p-3 text-left transition hover:border-[#a17c36] hover:bg-[#c9a45c]/10"
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#c9a45c]/15 text-[#142b45]">
                        <MessageCircle size={19} />
                      </div>

                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-semibold text-[#142b45]">
                          I have a question
                        </p>
                        <p className="mt-0.5 text-[11px] text-gray-500">
                          Ask us anything about ANM
                        </p>
                      </div>

                      <ChevronRight
                        size={17}
                        className="shrink-0 text-[#a17c36] transition group-hover:translate-x-1"
                      />
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Messages */}
            {messages.map((message, index) => {
              if (showWelcome && index === 0) return null;

              return (
                <div
                  key={index}
                  className={`flex ${
                    message.role === "user"
                      ? "justify-end"
                      : "justify-start"
                  }`}
                >
                  <div
                    className={`max-w-[92%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                      message.role === "user"
                        ? "whitespace-pre-wrap rounded-br-sm bg-[#142b45] text-white"
                        : "rounded-bl-sm border border-[#e5dfd2] bg-white text-[#142b45]"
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
              );
            })}

            {loading && (
              <div className="flex items-center gap-2 rounded-xl border border-[#e5dfd2] bg-white px-4 py-3 text-xs text-[#536174]">
                <LoaderCircle
                  className="animate-spin text-[#a17c36]"
                  size={17}
                />
                Exploring ANM information...
              </div>
            )}

            {/* Sources */}
            {sources.length > 0 && (
              <div className="rounded-xl border border-[#c9a45c]/40 bg-white p-3">
                <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.14em] text-[#142b45]">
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

          {/* Input */}
          <form
            onSubmit={sendMessage}
            className="border-t border-[#e5dfd2] bg-white p-3"
          >
            <div className="flex items-center gap-2 rounded-xl border border-[#d9d4c9] bg-[#faf9f6] px-2 py-1 focus-within:border-[#c9a45c]">
              <input
                ref={inputRef}
                value={input}
                onChange={(event) => setInput(event.target.value)}
                placeholder="Ask ANM a question..."
                maxLength={2000}
                disabled={loading}
                className="min-w-0 flex-1 bg-transparent px-2 py-3 text-sm text-gray-900 outline-none placeholder:text-gray-400"
              />

              <button
                type="submit"
                disabled={!input.trim() || loading}
                aria-label="Send question"
                className="rounded-lg bg-[#142b45] p-3 text-white transition hover:bg-[#203e60] disabled:opacity-40"
              >
                {loading ? (
                  <LoaderCircle
                    size={18}
                    className="animate-spin"
                  />
                ) : (
                  <Send size={18} />
                )}
              </button>
            </div>

            <p className="mt-2 text-center text-[10px] text-gray-400">
              AI-generated responses based on available ANM information.
            </p>
          </form>
        </section>
      )}

      {/* Welcome greeting bubble */}
      {!open && showGreeting && (
        <div className="mb-3 flex max-w-[min(320px,calc(100vw-40px))] items-start gap-2 rounded-2xl border border-[#c9a45c]/60 bg-white p-3 shadow-lg">
          <button
            type="button"
            onClick={openAssistant}
            className="flex flex-1 items-start gap-2 text-left"
          >
            <span className="anm-wave text-2xl" role="img" aria-label="Waving hand">
              👋
            </span>
            <span>
              <span className="block text-sm font-bold text-[#142b45]">
                Hello there!
              </span>
              <span className="mt-1 block text-xs leading-relaxed text-[#536174]">
                I'm here if you have any questions about ANM. How can I help?
              </span>
              <span className="mt-2 block text-[10px] font-semibold text-[#a17c36]">
                Click to start a conversation →
              </span>
            </span>
          </button>

          <button
            type="button"
            onClick={dismissGreeting}
            aria-label="Dismiss welcome greeting"
            className="rounded-full p-1 text-gray-400 transition hover:bg-gray-100 hover:text-gray-700"
          >
            <X size={15} />
          </button>
        </div>
      )}

      {/* Floating launcher */}
      <button
        type="button"
        onClick={() => {
          if (open) {
            setOpen(false);
          } else {
            openAssistant();
          }
        }}
        aria-label={
          open ? "Close ANM Assistant" : "Open ANM Assistant"
        }
        className="group flex items-center gap-3 rounded-full border-2 border-[#c9a45c] bg-[#142b45] py-3 pl-4 pr-4 text-white shadow-xl transition hover:-translate-y-1 hover:bg-[#203e60]"
      >
        {open ? (
          <X size={23} />
        ) : (
          <>
            <div className="relative flex h-9 w-9 items-center justify-center rounded-full bg-white/10">
              <MessageCircle size={21} className="text-[#c9a45c]" />
              <span className="absolute right-0 top-0 h-2.5 w-2.5 rounded-full border-2 border-[#142b45] bg-green-400" />
              <span
                className="anm-wave absolute -right-2 -top-4 text-xl"
                aria-hidden="true"
              >
                👋
              </span>
            </div>

            <span className="text-left">
              <span className="block text-xs font-bold">
                ANM Assistant
              </span>
              <span className="block text-[10px] text-white/65">
                Explore and learn
              </span>
            </span>

            <ArrowRight
              size={16}
              className="text-[#c9a45c] transition group-hover:translate-x-1"
            />
          </>
        )}
      </button>
    </div>
  );
}
