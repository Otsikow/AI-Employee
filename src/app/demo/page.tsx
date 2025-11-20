"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
    ArrowLeft,
    Mic,
    Send,
    Phone,
    MessageSquare,
    Cpu,
    Wifi,
    Battery,
    Signal
} from "lucide-react";
import { cn } from "@/lib/utils";

type Message = {
    id: string;
    role: 'user' | 'assistant';
    content: string;
};

export default function DemoPage() {
    const [channel, setChannel] = useState<'sms' | 'voice'>('sms');
    const [isRecording, setIsRecording] = useState(false);
    const [messages, setMessages] = useState<Message[]>([]);
    const [input, setInput] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const scrollRef = useRef<HTMLDivElement>(null);
    const recognitionRef = useRef<any>(null);

    // Initialize Speech Recognition
    useEffect(() => {
        if (typeof window !== 'undefined') {
            const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
            if (SpeechRecognition) {
                const recognition = new SpeechRecognition();
                recognition.continuous = false;
                recognition.interimResults = false;
                recognition.lang = 'en-US';

                recognition.onresult = (event: any) => {
                    const transcriptText = event.results[0][0].transcript;
                    handleSend(transcriptText);
                };

                recognition.onend = () => {
                    setIsRecording(false);
                };

                recognition.onerror = (event: any) => {
                    console.error('Speech recognition error:', event.error);
                    setIsRecording(false);
                };

                recognitionRef.current = recognition;
            }
        }
    }, []);

    // Text to Speech
    const speak = (text: string) => {
        if (typeof window !== 'undefined') {
            const utterance = new SpeechSynthesisUtterance(text);
            const voices = window.speechSynthesis.getVoices();
            const preferredVoice = voices.find(v => v.name.includes("Google US English") || v.name.includes("Samantha"));
            if (preferredVoice) utterance.voice = preferredVoice;

            utterance.rate = 1.1;
            utterance.pitch = 1;
            window.speechSynthesis.speak(utterance);
        }
    };

    // Auto-scroll to bottom
    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages]);

    const handleSend = async (text?: string) => {
        const messageText = text || input;
        if (!messageText.trim()) return;

        const userMessage: Message = {
            id: Date.now().toString(),
            role: 'user',
            content: messageText
        };

        setInput("");
        setIsLoading(true);

        // Use functional update to get the latest messages
        setMessages(prevMessages => {
            const newMessages = [...prevMessages, userMessage];

            // Send request with the updated messages
            (async () => {
                try {
                    const response = await fetch('/api/chat', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({
                            messages: newMessages.map(m => ({ role: m.role, content: m.content })),
                            channel
                        })
                    });

                    if (!response.ok) {
                        const errorText = await response.text();
                        console.error('API Error:', errorText);
                        throw new Error('Failed to get response');
                    }

                    // Read the streaming response
                    const reader = response.body?.getReader();
                    const decoder = new TextDecoder();
                    let assistantMessage = '';

                    if (reader) {
                        while (true) {
                            const { done, value } = await reader.read();
                            if (done) break;
                            assistantMessage += decoder.decode(value, { stream: true });
                        }
                    }

                    console.log('AI Response:', assistantMessage);

                    const aiMessage: Message = {
                        id: (Date.now() + 1).toString(),
                        role: 'assistant',
                        content: assistantMessage
                    };

                    setMessages(prev => [...prev, aiMessage]);

                    if (channel === 'voice') {
                        speak(assistantMessage);
                    }
                } catch (error) {
                    console.error('Chat error:', error);
                    const errorMessage: Message = {
                        id: (Date.now() + 1).toString(),
                        role: 'assistant',
                        content: 'Sorry, I encountered an error. Please try again.'
                    };
                    setMessages(prev => [...prev, errorMessage]);
                } finally {
                    setIsLoading(false);
                }
            })();

            return newMessages;
        });
    };

    const toggleVoice = () => {
        if (isRecording) {
            recognitionRef.current?.stop();
            setIsRecording(false);
        } else {
            recognitionRef.current?.start();
            setIsRecording(true);
        }
    };

    return (
        <div className="min-h-screen bg-black text-white overflow-hidden selection:bg-blue-500/30 flex flex-col">
            {/* Header */}
            <header className="h-16 border-b border-white/10 bg-black/50 backdrop-blur-xl flex items-center justify-between px-6 z-50">
                <Link href="/" className="flex items-center gap-2 text-zinc-400 hover:text-white transition-colors">
                    <ArrowLeft className="w-5 h-5" />
                    <span>Back to Home</span>
                </Link>
                <div className="flex items-center gap-2 font-bold text-xl">
                    <img src="/icon.png" alt="AI Employee Logo" className="w-8 h-8 rounded-lg" />
                    <span>Employee</span>
                </div>
                <div className="w-[100px]"></div>
            </header>

            <main className="flex-1 flex flex-col md:flex-row h-[calc(100vh-64px)]">

                {/* Left Panel: Neural Engine Visualization */}
                <div className="flex-1 border-r border-white/10 bg-zinc-950/50 p-8 hidden md:flex flex-col gap-8 relative overflow-hidden">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-900/20 via-transparent to-transparent animate-pulse" />

                    <div className="z-10">
                        <h2 className="text-2xl font-bold mb-2 flex items-center gap-2">
                            <Cpu className="w-6 h-6 text-blue-500" />
                            Neural Engine
                        </h2>
                        <p className="text-zinc-400">Real-time processing of conversation context and tool execution.</p>
                    </div>

                    {/* Status Cards */}
                    <div className="grid grid-cols-2 gap-4 z-10">
                        <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                            <div className="text-zinc-400 text-sm mb-1">Status</div>
                            <div className="flex items-center gap-2 text-green-400 font-mono">
                                <span className="relative flex h-2 w-2">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                                </span>
                                ONLINE
                            </div>
                        </div>
                        <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                            <div className="text-zinc-400 text-sm mb-1">Mode</div>
                            <div className="font-mono text-blue-400 uppercase">{channel}</div>
                        </div>
                    </div>

                    {/* Live Logs */}
                    <div className="flex-1 rounded-xl bg-black border border-white/10 p-4 font-mono text-xs text-zinc-500 overflow-hidden relative z-10">
                        <div className="absolute top-0 left-0 w-full h-8 bg-gradient-to-b from-black to-transparent pointer-events-none" />
                        <div className="space-y-2 overflow-y-auto max-h-full">
                            <div className="text-green-500">[SYSTEM] Initialized AI Core v2.4.0</div>
                            <div className="text-blue-500">[CONNECT] Google Calendar Sync... OK</div>
                            <div className="text-blue-500">[CONNECT] Google Sheets Sync... OK</div>
                            {messages.map((m, i) => (
                                <div key={i} className={cn("border-l-2 pl-2", m.role === 'user' ? "border-zinc-700" : "border-blue-500")}>
                                    <span className="text-zinc-400">[{new Date().toLocaleTimeString()}]</span>{" "}
                                    <span className={m.role === 'user' ? "text-white" : "text-blue-400"}>{m.role.toUpperCase()}:</span>{" "}
                                    {m.content.slice(0, 50)}{m.content.length > 50 ? '...' : ''}
                                </div>
                            ))}
                            {isLoading && (
                                <div className="animate-pulse text-blue-500">[PROCESSING] Generating response...</div>
                            )}
                            {isRecording && (
                                <div className="animate-pulse text-red-500">[AUDIO] Listening to user input...</div>
                            )}
                        </div>
                        <div className="absolute bottom-0 left-0 w-full h-8 bg-gradient-to-t from-black to-transparent pointer-events-none" />
                    </div>
                </div>

                {/* Right Panel: Phone Simulator */}
                <div className="flex-1 flex items-center justify-center p-8 bg-zinc-900/50 relative">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-purple-900/20 via-transparent to-transparent" />

                    {/* Phone Frame */}
                    <div className="w-[380px] h-[750px] bg-black rounded-[50px] border-[8px] border-zinc-800 shadow-2xl relative overflow-hidden flex flex-col z-10 ring-1 ring-white/20">
                        {/* Dynamic Island / Notch */}
                        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-7 bg-black rounded-b-2xl z-20 flex items-center justify-center">
                            <div className="w-16 h-4 bg-black rounded-full flex items-center justify-center gap-1">
                                {isRecording && <div className="w-1 h-1 bg-orange-500 rounded-full animate-pulse" />}
                            </div>
                        </div>

                        {/* Status Bar */}
                        <div className="h-12 px-6 flex items-end justify-between pb-2 text-white text-xs font-medium z-10">
                            <span>9:41</span>
                            <div className="flex items-center gap-1.5">
                                <Signal className="w-3.5 h-3.5" />
                                <Wifi className="w-3.5 h-3.5" />
                                <Battery className="w-4 h-4" />
                            </div>
                        </div>

                        {/* App Header */}
                        <div className="px-4 py-2 flex items-center justify-between bg-zinc-900/80 backdrop-blur-md border-b border-white/5 z-10">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold text-sm">
                                    AI
                                </div>
                                <div>
                                    <div className="font-semibold text-sm">AI Assistant</div>
                                    <div className="text-[10px] text-zinc-400 flex items-center gap-1">
                                        <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
                                        Active Now
                                    </div>
                                </div>
                            </div>
                            <div className="flex bg-zinc-800 rounded-full p-1">
                                <button
                                    onClick={() => setChannel('sms')}
                                    className={cn(
                                        "p-2 rounded-full transition-all",
                                        channel === 'sms' ? "bg-white text-black shadow-sm" : "text-zinc-400 hover:text-white"
                                    )}
                                >
                                    <MessageSquare className="w-4 h-4" />
                                </button>
                                <button
                                    onClick={() => setChannel('voice')}
                                    className={cn(
                                        "p-2 rounded-full transition-all",
                                        channel === 'voice' ? "bg-white text-black shadow-sm" : "text-zinc-400 hover:text-white"
                                    )}
                                >
                                    <Phone className="w-4 h-4" />
                                </button>
                            </div>
                        </div>

                        {/* Chat Area */}
                        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-zinc-950" ref={scrollRef}>
                            {/* Welcome Message */}
                            <div className="flex justify-center my-4">
                                <span className="text-[10px] text-zinc-500 bg-zinc-900 px-3 py-1 rounded-full">
                                    Today 9:41 AM
                                </span>
                            </div>

                            {channel === 'voice' && messages.length === 0 && (
                                <div className="flex flex-col items-center justify-center h-full text-zinc-500 space-y-4 opacity-50">
                                    <div className="w-24 h-24 rounded-full border-2 border-zinc-800 flex items-center justify-center">
                                        <Mic className="w-8 h-8" />
                                    </div>
                                    <p>Tap microphone to speak</p>
                                </div>
                            )}

                            {messages.map((m) => (
                                <div
                                    key={m.id}
                                    className={cn(
                                        "flex w-max max-w-[80%] flex-col gap-2 rounded-2xl px-4 py-2.5 text-sm shadow-sm",
                                        m.role === "user"
                                            ? "ml-auto bg-blue-600 text-white rounded-br-none"
                                            : "bg-zinc-800 text-zinc-100 rounded-bl-none"
                                    )}
                                >
                                    {m.content}
                                </div>
                            ))}

                            {isLoading && (
                                <div className="flex w-max max-w-[80%] flex-col gap-2 rounded-2xl px-4 py-3 bg-zinc-800 rounded-bl-none">
                                    <div className="flex gap-1">
                                        <span className="w-1.5 h-1.5 bg-zinc-400 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                                        <span className="w-1.5 h-1.5 bg-zinc-400 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                                        <span className="w-1.5 h-1.5 bg-zinc-400 rounded-full animate-bounce"></span>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Input Area */}
                        <div className="p-4 bg-zinc-900/80 backdrop-blur-md border-t border-white/5 z-10">
                            {channel === 'voice' ? (
                                <div className="flex flex-col items-center gap-4 py-4">
                                    <button
                                        onClick={toggleVoice}
                                        className={cn(
                                            "w-20 h-20 rounded-full flex items-center justify-center transition-all duration-300",
                                            isRecording
                                                ? "bg-red-500 shadow-[0_0_30px_rgba(239,68,68,0.4)] scale-110"
                                                : "bg-white text-black hover:scale-105"
                                        )}
                                    >
                                        {isRecording ? (
                                            <div className="w-8 h-8 bg-white rounded-md" />
                                        ) : (
                                            <Mic className="w-8 h-8" />
                                        )}
                                    </button>
                                    <p className="text-xs text-zinc-500 font-medium">
                                        {isRecording ? "Listening..." : "Tap to speak"}
                                    </p>
                                </div>
                            ) : (
                                <form onSubmit={(e) => { e.preventDefault(); handleSend(); }} className="flex gap-2">
                                    <Input
                                        value={input}
                                        onChange={(e) => setInput(e.target.value)}
                                        placeholder="Type a message..."
                                        className="flex-1 bg-zinc-800 border-none text-white placeholder:text-zinc-500 rounded-full px-4 h-10 focus-visible:ring-1 focus-visible:ring-blue-500"
                                    />
                                    <Button
                                        type="submit"
                                        size="icon"
                                        className="h-10 w-10 rounded-full bg-blue-600 hover:bg-blue-700 text-white shrink-0"
                                        disabled={isLoading || !input.trim()}
                                    >
                                        <Send className="w-4 h-4" />
                                    </Button>
                                </form>
                            )}
                        </div>

                        {/* Home Indicator */}
                        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-32 h-1 bg-white/20 rounded-full z-20" />
                    </div>
                </div>
            </main>
        </div>
    );
}
