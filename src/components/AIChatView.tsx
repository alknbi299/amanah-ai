/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useRef, useEffect, useState } from 'react';
import { usePortfolioStore } from '../store/portfolioStore';
import { 
  Send, Sparkles, RefreshCw, MessageSquare, ShieldCheck, 
  HelpCircle, Trash2, ArrowDownCircle, AlertCircle
} from 'lucide-react';
import { motion } from 'motion/react';

const SUGGESTED_CHIPS = [
  { text: 'Is Jaiz Bank Halal?', query: 'Is Jaiz Bank Halal?' },
  { text: 'Analyze Dangote Cement', query: 'Analyze Dangote Cement' },
  { text: 'How is Shariah compliance calculated?', query: 'How is Shariah compliance calculated?' },
  { text: 'What is my portfolio health?', query: 'portfolio' },
];

export default function AIChatView() {
  const { chatMessages, chatLoading, sendMessage, clearChat } = usePortfolioStore();
  const [inputText, setInputText] = useState('');
  
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [chatMessages, chatLoading]);

  const handleSend = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!inputText.trim() || chatLoading) return;
    
    const text = inputText;
    setInputText('');
    await sendMessage(text);
  };

  const handleChipClick = async (query: string) => {
    if (chatLoading) return;
    await sendMessage(query);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-180px)] min-h-[500px] border border-zinc-200 dark:border-zinc-800 rounded-2xl bg-white dark:bg-zinc-900 overflow-hidden relative">
      {/* Chat header */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-zinc-100 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-900/50">
        <div className="flex items-center gap-2.5">
          <div className="flex items-center justify-center w-8.5 h-8.5 rounded-xl bg-emerald-600 text-white shadow-xs">
            <Sparkles className="w-4.5 h-4.5" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-zinc-950 dark:text-white font-display">
              Amanah Islamic Wealth Assistant
            </h3>
            <span className="flex items-center gap-1 text-[10px] text-emerald-600 dark:text-emerald-400 font-medium">
              <ShieldCheck className="w-3.5 h-3.5" />
              Shariah Knowledge-Engine Sandbox Online
            </span>
          </div>
        </div>

        <button
          onClick={clearChat}
          className="p-1.5 text-zinc-400 hover:text-red-500 dark:hover:text-red-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-lg transition-all cursor-pointer flex items-center gap-1 text-xs font-semibold"
          title="Clear Chat History"
        >
          <Trash2 className="w-4 h-4" />
          <span className="hidden sm:inline">Reset</span>
        </button>
      </div>

      {/* Suggested prompts on start */}
      {chatMessages.length === 1 && (
        <div className="px-6 pt-4 space-y-2">
          <span className="text-[10px] text-zinc-400 dark:text-zinc-500 font-semibold tracking-wider uppercase block">
            Suggested Shariah & Equity Inquiries:
          </span>
          <div className="flex flex-wrap gap-2">
            {SUGGESTED_CHIPS.map((chip, idx) => (
              <button
                key={idx}
                onClick={() => handleChipClick(chip.query)}
                disabled={chatLoading}
                className="px-3 py-1.5 text-[11px] bg-zinc-50 dark:bg-zinc-800 hover:bg-emerald-50 dark:hover:bg-emerald-950/30 text-zinc-650 dark:text-zinc-300 hover:text-emerald-700 dark:hover:text-emerald-400 border border-zinc-200 dark:border-zinc-700 hover:border-emerald-200 dark:hover:border-emerald-900/40 rounded-xl transition-all cursor-pointer"
              >
                {chip.text}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Messages Timeline */}
      <div className="flex-1 overflow-y-auto px-6 py-4 space-y-5">
        {chatMessages.map((msg) => {
          const isUser = msg.sender === 'user';
          return (
            <div 
              key={msg.id}
              className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`flex items-start gap-3 max-w-[85%] ${isUser ? 'flex-row-reverse' : ''}`}>
                {/* Profile Avatars */}
                <div className={`flex items-center justify-center w-7.5 h-7.5 rounded-lg text-xs font-bold shrink-0 font-display ${
                  isUser 
                    ? 'bg-zinc-150 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300' 
                    : 'bg-emerald-600 text-white'
                }`}>
                  {isUser ? 'ME' : 'AM'}
                </div>

                {/* Message Box */}
                <div className={`p-4 rounded-2xl text-xs leading-relaxed space-y-2 ${
                  isUser 
                    ? 'bg-zinc-100 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-150 rounded-tr-none' 
                    : 'bg-white dark:bg-zinc-900 border border-zinc-150 dark:border-zinc-800 text-zinc-850 dark:text-zinc-200 rounded-tl-none shadow-xs'
                }`}>
                  {/* Process markdown or lines */}
                  <div className="whitespace-pre-line prose prose-sm dark:prose-invert max-w-none">
                    {msg.content}
                  </div>
                  <span className="text-[9px] text-zinc-400 block text-right font-mono mt-1">
                    {msg.timestamp}
                  </span>
                </div>
              </div>
            </div>
          );
        })}

        {/* Typing Loader Indicator */}
        {chatLoading && (
          <div className="flex justify-start">
            <div className="flex items-start gap-3 max-w-[85%]">
              <div className="flex items-center justify-center w-7.5 h-7.5 rounded-lg bg-emerald-600 text-white font-display text-xs font-bold animate-pulse">
                AM
              </div>
              <div className="p-4 bg-white dark:bg-zinc-900 border border-zinc-150 dark:border-zinc-800 rounded-2xl rounded-tl-none shadow-xs space-y-1.5">
                <div className="flex items-center gap-1 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                  Amanah core executing audit analysis...
                </div>
                {/* Animated Dots */}
                <div className="flex gap-1 py-1 px-1 justify-center w-12 bg-zinc-50 dark:bg-zinc-800 rounded-full">
                  <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                  <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                  <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Form */}
      <form onSubmit={handleSend} className="p-4 border-t border-zinc-100 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-900/50">
        <div className="relative flex items-center bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl focus-within:ring-2 focus-within:ring-emerald-500/20 focus-within:border-emerald-500 transition-all shadow-xs">
          <input
            type="text"
            disabled={chatLoading}
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Query Shariah criteria (e.g. 'Is Jaiz Bank Halal?')"
            className="w-full pl-4 pr-14 py-3 bg-transparent outline-hidden text-xs dark:text-white placeholder-zinc-400"
          />
          <button
            type="submit"
            disabled={!inputText.trim() || chatLoading}
            className={`absolute right-2 p-1.5 rounded-lg transition-all cursor-pointer ${
              inputText.trim() && !chatLoading
                ? 'bg-emerald-600 text-white hover:bg-emerald-700 shadow-xs'
                : 'text-zinc-300 dark:text-zinc-700 cursor-not-allowed'
            }`}
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
        <div className="flex justify-between items-center text-[10px] text-zinc-400 font-sans mt-2 px-1">
          <span className="flex items-center gap-1">
            <HelpCircle className="w-3.5 h-3.5 text-zinc-400" />
            Supports natural language Islamic audit checks
          </span>
          <span>Amanah AI Sandbox Core</span>
        </div>
      </form>
    </div>
  );
}
