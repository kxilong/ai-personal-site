'use client';

import { useState } from 'react';

type Message = {
  role: 'user' | 'assistant';
  content: string;
};

export default function Chat() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: '你好！我是 AI 助手，有什么可以帮你的吗？'
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMessage, history: messages })
      });

      if (!response.ok) throw new Error('Failed to get response');

      const data = await response.json();
      setMessages(prev => [...prev, { role: 'assistant', content: data.message }]);
    } catch (error) {
      setMessages(prev => [
        ...prev,
        {
          role: 'assistant',
          content: '抱歉，遇到了错误。请确保 API 已正确配置。'
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex-1 flex flex-col min-h-screen pt-16">
      <section className="max-w-4xl mx-auto px-8 py-16 flex-1 flex flex-col w-full">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="mb-6">
            <span className="inline-block px-4 py-1.5 rounded-full bg-[#00d9ff33] text-[#00d9ff] text-sm font-medium border border-[#00d9ff]/20">
              AI 对话演示
            </span>
          </div>
          <h1 className="text-5xl font-semibold mb-4">
            <span className="text-[#e8eaed]">与 </span>
            <span className="text-[#00ff88]">AI</span>
            <span className="text-[#e8eaed]"> 对话</span>
          </h1>
          <p className="text-lg text-[#9aa0ac] leading-relaxed">
            基于 Claude 的自然语言对话体验
          </p>
        </div>

        {/* Chat Container */}
        <div className="flex-1 bg-[#121826] rounded-2xl border border-[#1e2738] shadow-2xl flex flex-col overflow-hidden">
          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {messages.map((message, i) => (
              <div
                key={i}
                className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[75%] rounded-2xl px-6 py-4 ${
                    message.role === 'user'
                      ? 'bg-gradient-to-r from-[#00d9ff] to-[#00ff88] text-[#0a0e1a]'
                      : 'bg-[#0a0e1a] text-[#e8eaed] border border-[#1e2738]'
                  }`}
                >
                  <p className="text-base leading-relaxed whitespace-pre-wrap">
                    {message.content}
                  </p>
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-[#0a0e1a] text-[#e8eaed] border border-[#1e2738] rounded-2xl px-6 py-4">
                  <div className="flex gap-2">
                    <div className="w-2 h-2 rounded-full bg-[#00d9ff] animate-bounce" style={{ animationDelay: '0ms' }}></div>
                    <div className="w-2 h-2 rounded-full bg-[#00d9ff] animate-bounce" style={{ animationDelay: '150ms' }}></div>
                    <div className="w-2 h-2 rounded-full bg-[#00d9ff] animate-bounce" style={{ animationDelay: '300ms' }}></div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Input Form */}
          <div className="border-t border-[#1e2738] p-6 bg-[#0a0e1a]">
            <form onSubmit={handleSubmit} className="flex gap-3">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="输入消息..."
                disabled={isLoading}
                className="flex-1 px-6 py-4 rounded-xl border border-[#1e2738] focus:outline-none focus:border-[#00d9ff] bg-[#121826] text-[#e8eaed] placeholder:text-[#6b7280] disabled:opacity-50 text-base"
              />
              <button
                type="submit"
                disabled={isLoading || !input.trim()}
                className="px-8 py-4 rounded-xl bg-gradient-to-r from-[#00d9ff] to-[#00ff88] text-[#0a0e1a] font-medium text-base hover:shadow-2xl hover:shadow-[#00d9ff]/20 transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:shadow-none"
              >
                发送
              </button>
            </form>
          </div>
        </div>

        {/* Info Notice */}
        <div className="mt-8 text-center text-sm text-[#6b7280]">
          💡 配置 Claude API 密钥以启用真实对话功能
        </div>
      </section>
    </div>
  );
}
