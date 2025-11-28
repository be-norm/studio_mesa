"use client";

import { useState, useRef, useEffect } from "react";
import { MessageCircle, X, Send, Minimize2 } from "lucide-react";
import { cn } from "@/lib/utils";
import Link from "next/link";

type Message = {
    id: string;
    text: React.ReactNode;
    sender: "user" | "bot";
    timestamp: Date;
};

const INITIAL_MESSAGE: Message = {
    id: "init",
    text: "Hi there! I'm the Studio Mesa assistant. I can help with pricing, timelines, services, or setting up a meeting. How can I help you today?",
    sender: "bot",
    timestamp: new Date(),
};

export function Chatbot() {
    const [isOpen, setIsOpen] = useState(false);
    const [isMinimized, setIsMinimized] = useState(false);
    const [input, setInput] = useState("");
    const [messages, setMessages] = useState<Message[]>([INITIAL_MESSAGE]);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isOpen]);

    const handleSend = () => {
        if (!input.trim()) return;

        const userMessage: Message = {
            id: Date.now().toString(),
            text: input,
            sender: "user",
            timestamp: new Date(),
        };

        setMessages((prev) => [...prev, userMessage]);
        setInput("");

        // Simulate bot thinking
        setTimeout(() => {
            const botResponse = getBotResponse(input);
            setMessages((prev) => [
                ...prev,
                {
                    id: (Date.now() + 1).toString(),
                    text: botResponse,
                    sender: "bot",
                    timestamp: new Date(),
                },
            ]);
        }, 600);
    };

    const getBotResponse = (query: string): React.ReactNode => {
        const lowerQuery = query.toLowerCase();

        if (lowerQuery.includes("price") || lowerQuery.includes("cost") || lowerQuery.includes("budget") || lowerQuery.includes("fee")) {
            return (
                <span>
                    We tailor our fees to each project's scope. For full-service projects, we typically work with a design fee + purchasing commission.
                    <br /><br />
                    Budgets usually start at $50k for furnishings and go up from there.
                    <Link href="/contact" className="underline text-charcoal font-bold ml-1">Inquire for a quote.</Link>
                </span>
            );
        }

        if (lowerQuery.includes("time") || lowerQuery.includes("long") || lowerQuery.includes("duration")) {
            return "Timelines vary! A single room might take 3-4 months, while a full renovation or new build can take 12-24 months. We'll give you a detailed schedule during our discovery phase.";
        }

        if (lowerQuery.includes("service") || lowerQuery.includes("do") || lowerQuery.includes("offer")) {
            return (
                <span>
                    We offer Full Service Design (renovations, new builds) and Furnishing & Styling.
                    <Link href="/services" className="underline text-charcoal font-bold ml-1">View our services.</Link>
                </span>
            );
        }

        if (lowerQuery.includes("meet") || lowerQuery.includes("consult") || lowerQuery.includes("book") || lowerQuery.includes("contact")) {
            return (
                <span>
                    We'd love to chat! You can
                    <Link href="/contact" className="underline text-charcoal font-bold ml-1">book a consultation here</Link>.
                </span>
            );
        }

        if (lowerQuery.includes("hello") || lowerQuery.includes("hi") || lowerQuery.includes("hey")) {
            return "Hello! Feel free to ask me about our design process, pricing, or how to get started.";
        }

        return (
            <span>
                I'm not sure about that specific detail, but I'd love to connect you with our team.
                <Link href="/contact" className="underline text-charcoal font-bold ml-1">Send us a message</Link> and we'll get back to you ASAP!
            </span>
        );
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === "Enter") {
            handleSend();
        }
    };

    return (
        <>
            {/* Toggle Button */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className={cn(
                    "fixed bottom-6 right-6 z-50 bg-charcoal text-cream p-4 rounded-full shadow-lg hover:bg-dark-green transition-all duration-300 hover:scale-105",
                    isOpen ? "hidden" : "flex"
                )}
                aria-label="Open chat"
            >
                <MessageCircle size={28} />
            </button>

            {/* Chat Window */}
            <div
                className={cn(
                    "fixed bottom-6 right-6 z-50 bg-white w-[350px] md:w-[400px] rounded-2xl shadow-2xl border border-beige flex flex-col transition-all duration-300 origin-bottom-right overflow-hidden",
                    isOpen ? "scale-100 opacity-100" : "scale-0 opacity-0 pointer-events-none",
                    isMinimized ? "h-[60px]" : "h-[500px]"
                )}
            >
                {/* Header */}
                <div className="bg-charcoal text-cream p-4 flex items-center justify-between cursor-pointer" onClick={() => setIsMinimized(!isMinimized)}>
                    <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                        <span className="font-serif font-bold tracking-wide">Studio Mesa Assistant</span>
                    </div>
                    <div className="flex items-center space-x-2">
                        <button
                            onClick={(e) => { e.stopPropagation(); setIsMinimized(!isMinimized); }}
                            className="hover:text-taupe transition-colors"
                        >
                            <Minimize2 size={18} />
                        </button>
                        <button
                            onClick={(e) => { e.stopPropagation(); setIsOpen(false); }}
                            className="hover:text-taupe transition-colors"
                        >
                            <X size={18} />
                        </button>
                    </div>
                </div>

                {/* Messages Area */}
                {!isMinimized && (
                    <>
                        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-cream/30">
                            {messages.map((msg) => (
                                <div
                                    key={msg.id}
                                    className={cn(
                                        "flex w-full",
                                        msg.sender === "user" ? "justify-end" : "justify-start"
                                    )}
                                >
                                    <div
                                        className={cn(
                                            "max-w-[80%] p-3 rounded-2xl text-sm leading-relaxed",
                                            msg.sender === "user"
                                                ? "bg-charcoal text-cream rounded-br-none"
                                                : "bg-beige text-charcoal rounded-bl-none"
                                        )}
                                    >
                                        {msg.text}
                                    </div>
                                </div>
                            ))}
                            <div ref={messagesEndRef} />
                        </div>

                        {/* Input Area */}
                        <div className="p-4 bg-white border-t border-beige">
                            <div className="flex items-center space-x-2">
                                <input
                                    type="text"
                                    value={input}
                                    onChange={(e) => setInput(e.target.value)}
                                    onKeyDown={handleKeyDown}
                                    placeholder="Ask about pricing, services..."
                                    className="flex-1 bg-cream border border-beige rounded-full px-4 py-2 text-sm focus:outline-none focus:border-charcoal transition-colors text-charcoal"
                                />
                                <button
                                    onClick={handleSend}
                                    disabled={!input.trim()}
                                    className="bg-charcoal text-cream p-2 rounded-full hover:bg-dark-green transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    <Send size={18} />
                                </button>
                            </div>
                        </div>
                    </>
                )}
            </div>
        </>
    );
}
