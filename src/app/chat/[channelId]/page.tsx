"use client";

import React, { useState, useEffect, useRef } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { db } from "@/lib/firebase";
import { collection, addDoc, query, where, orderBy, onSnapshot, serverTimestamp } from "firebase/auth";
import { Send, Loader2, Sparkles } from "lucide-react";
// Import correct Firestore functions, above import was wrong
import { collection as firestoreCollection, addDoc as firestoreAddDoc, query as firestoreQuery, where as firestoreWhere, orderBy as firestoreOrderBy, onSnapshot as firestoreOnSnapshot, serverTimestamp as firestoreServerTimestamp } from "firebase/firestore";

interface Message {
  id: string;
  text: string;
  senderId: string;
  senderName: string;
  channelId: string;
  createdAt: any;
  aiProcessed?: boolean;
  intentType?: string;
}

export default function ChatPage({ params }: { params: { channelId: string } }) {
  const { user } = useAuth();
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState("");
  const [isSending, setIsSending] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Scroll to bottom
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Real-time listener for messages
  useEffect(() => {
    if (!params.channelId) return;

    const q = firestoreQuery(
      firestoreCollection(db, "messages"),
      firestoreWhere("channelId", "==", params.channelId),
      firestoreOrderBy("createdAt", "asc")
    );

    const unsubscribe = firestoreOnSnapshot(q, (snapshot) => {
      const msgs: Message[] = [];
      snapshot.forEach((doc) => {
        msgs.push({ id: doc.id, ...doc.data() } as Message);
      });
      setMessages(msgs);
    });

    return () => unsubscribe();
  }, [params.channelId]);

  const handleSendMessage = async () => {
    if (!newMessage.trim() || !user) return;

    setIsSending(true);
    const textToSend = newMessage;
    setNewMessage(""); // optimistic clear

    try {
      await firestoreAddDoc(firestoreCollection(db, "messages"), {
        text: textToSend,
        senderId: user.uid,
        senderName: user.displayName || user.email || "Unknown User",
        channelId: params.channelId,
        createdAt: firestoreServerTimestamp(),
        aiProcessed: false,
      });
    } catch (error) {
      console.error("Error sending message:", error);
      // Revert if failed
      setNewMessage(textToSend);
    } finally {
      setIsSending(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="flex flex-col h-full bg-slate-950">
      <header className="border-b border-slate-800/60 p-4 bg-[#0A0F1E]">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <span className="text-slate-500">#</span>
          <span className="capitalize">{params.channelId}</span>
        </h2>
      </header>
      
      <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar">
        {messages.length === 0 ? (
          <div className="text-center text-slate-500 mt-10 flex flex-col items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-indigo-400" />
            </div>
            <p>Start of the #{params.channelId} channel.</p>
            <p className="text-sm text-slate-600">Messages here will be analyzed by ActionFlow AI to extract tasks.</p>
          </div>
        ) : (
          messages.map((msg) => {
            const isMe = msg.senderId === user?.uid;
            
            return (
              <div key={msg.id} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
                <div className={`flex max-w-[70%] gap-3 ${isMe ? 'flex-row-reverse' : 'flex-row'}`}>
                  
                  {/* Avatar */}
                  <div className="w-8 h-8 rounded-full bg-indigo-600 shrink-0 flex items-center justify-center">
                    <span className="text-white text-xs font-bold">
                      {msg.senderName.charAt(0).toUpperCase()}
                    </span>
                  </div>
                  
                  {/* Message Bubble */}
                  <div className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}>
                    <span className="text-xs text-slate-400 mb-1 px-1">{msg.senderName}</span>
                    <div className={`px-4 py-3 rounded-2xl ${
                      isMe 
                        ? 'bg-indigo-600 text-white rounded-tr-sm' 
                        : 'bg-slate-800 text-slate-200 rounded-tl-sm'
                    }`}>
                      <p className="whitespace-pre-wrap">{msg.text}</p>
                    </div>
                    
                    {/* AI Processed Indicator */}
                    {msg.aiProcessed && msg.intentType && msg.intentType !== 'general' && (
                      <span className="text-[10px] text-indigo-400 mt-1 flex items-center gap-1 font-medium bg-indigo-500/10 px-2 py-0.5 rounded-full">
                        <Sparkles className="w-3 h-3" />
                        AI detected: {msg.intentType}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            );
          })
        )}
        <div ref={messagesEndRef} />
      </div>
      
      <div className="p-4 border-t border-slate-800/60 bg-[#0A0F1E]">
        <div className="relative flex items-center group">
          <input 
            type="text" 
            placeholder="Type a message or task... (Press Enter to send)" 
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            onKeyDown={handleKeyDown}
            disabled={isSending}
            className="w-full bg-slate-900 border border-slate-700 rounded-xl pl-4 pr-12 py-3.5 text-white focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all disabled:opacity-50"
          />
          <button 
            onClick={handleSendMessage}
            disabled={!newMessage.trim() || isSending}
            className="absolute right-2 p-2 rounded-lg text-slate-400 hover:text-indigo-400 hover:bg-slate-800 transition-colors disabled:opacity-50 disabled:hover:bg-transparent disabled:hover:text-slate-400"
          >
            {isSending ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <Send className="w-5 h-5" />
            )}
          </button>
        </div>
        <p className="text-center text-[10px] text-slate-500 mt-2">
          ActionFlow AI automatically analyzes messages to create tasks on your Task Board.
        </p>
      </div>
    </div>
  );
}
