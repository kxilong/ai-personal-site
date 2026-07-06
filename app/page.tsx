'use client';

import Link from "next/link";
import { useEffect, useState } from 'react';

export default function Home() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="flex-1 flex items-center justify-center min-h-screen pt-16">
      <main className="max-w-4xl mx-auto px-8 py-20">
        {/* 主标题区 */}
        <div className="mb-20">
          <div className="mb-8 flex items-center gap-3">
            <div className="h-px w-12 bg-[var(--accent)]"></div>
            <span className="text-sm font-medium text-[var(--accent)] tracking-wider uppercase">
              Developer & Creator
            </span>
          </div>
          <h1 className={`hero-title text-6xl md:text-7xl font-bold mb-6 leading-[1.1] tracking-tight ${isVisible ? 'visible' : ''}`} style={{ fontFamily: 'var(--font-display)' }}>
            <span className="text-[var(--text-primary)]">构建有趣的</span>
            <br />
            <span className="text-[var(--accent)] relative inline-block" style={{ letterSpacing: '-0.02em' }}>
              数字产品
              <span className="absolute -bottom-2 left-0 h-0.5 w-full bg-gradient-to-r from-[var(--accent)] to-transparent opacity-60"></span>
            </span>
          </h1>
          <p className="text-lg text-[var(--text-secondary)] max-w-xl leading-relaxed">
            <span className="text-[var(--text-body)]">探索技术</span>
            <span className="text-[var(--accent)] mx-2">//</span>
            <span className="text-[var(--text-body)]">记录思考</span>
            <span className="text-[var(--accent)] mx-2">//</span>
            <span className="text-[var(--text-body)]">分享创作</span>
          </p>
        </div>

        {/* 链接堆 */}
        <div className="flex flex-wrap gap-6 mb-20">
          <Link
            href="/projects"
            className="group relative px-8 py-3.5 rounded-sm bg-[var(--accent)] text-[var(--bg-base)] text-base font-medium hover:bg-[var(--accent-hover)] transition-all hover:translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[4px_4px_0px_0px_var(--accent-hover)] active:translate-x-0 active:translate-y-0 active:shadow-none"
          >
            查看项目 →
          </Link>
          <Link
            href="/about"
            className="px-8 py-3.5 rounded-sm bg-transparent text-[var(--text-body)] text-base font-medium border border-[var(--border)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-all hover:translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[4px_4px_0px_0px_var(--border)] active:translate-x-0 active:translate-y-0 active:shadow-none"
            style={{ borderColor: 'rgba(56, 249, 215, 0.3)' }}
          >
            关于我
          </Link>
        </div>

        {/* 分隔装饰线 */}
        <div className="mb-8 flex items-center gap-3">
          <div className="h-px w-12 bg-[var(--accent)] opacity-40"></div>
          <span className="text-xs font-medium text-[var(--text-secondary)] tracking-wider uppercase opacity-60">
            Overview
          </span>
        </div>

        {/* 特性网格 - 布鲁塔主义风格 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { icon: '>_', label: '开发项目', count: '10', unit: 'projects' },
            { icon: '[ ]', label: '文章笔记', count: '24', unit: 'posts' },
            { icon: '{ }', label: '实用工具', count: '08', unit: 'tools' },
          ].map((item, i) => (
            <div
              key={i}
              className="group relative p-6 bg-[var(--bg-elevated)] border-2 border-[var(--border)] hover:border-[var(--accent)] transition-all hover:translate-x-1 hover:-translate-y-1 hover:shadow-[8px_8px_0px_0px_var(--bg-subtle)]"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="text-2xl font-bold text-[var(--accent)] opacity-60">{item.icon}</div>
                <div className="text-xs font-medium text-[var(--accent)] tracking-wider uppercase opacity-60">
                  {item.unit}
                </div>
              </div>
              <div className="flex items-baseline gap-2 mb-2">
                <div className="text-4xl font-bold text-[var(--accent)] tabular-nums tracking-tighter">
                  {item.count}
                </div>
                <div className="text-2xl text-[var(--accent)] opacity-40">+</div>
              </div>
              <div className="text-sm text-[var(--text-secondary)] font-medium">{item.label}</div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
