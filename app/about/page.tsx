export default function About() {
  return (
    <div className="flex-1 min-h-screen pt-24 pb-20">
      <section className="max-w-4xl mx-auto px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="mb-6">
            <span className="inline-block px-4 py-1.5 rounded-full bg-[#00d9ff33] text-[#00d9ff] text-sm font-medium border border-[#00d9ff]/20">
              关于我
            </span>
          </div>
          <h1 className="text-6xl font-semibold mb-6">
            <span className="text-[#e8eaed]">你好，我是 </span>
            <span className="text-[#00ff88]">AI 工程师</span>
          </h1>
        </div>

        {/* Profile Section */}
        <div className="bg-[#121826] rounded-2xl border border-[#1e2738] p-12 mb-12">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-medium text-[#e8eaed] mb-8">
              热衷于 AI 与创新
            </h2>
            <div className="space-y-6 text-lg text-[#9aa0ac] leading-relaxed">
              <p>
                我是一名专注于人工智能的开发者，对 AI 改变技术交互方式的潜力充满热情。
                专注于自然语言处理和机器学习，致力于构建让 AI 变得可访问且实用的应用。
              </p>
              <p>
                我的工作涵盖对话式 AI 界面到智能自动化系统，始终强调用户体验和实际应用价值。
              </p>
              <p>
                在不编码的时候，我会探索最新的 AI 研究论文，尝试新模型，或与开发者社区分享知识。
              </p>
            </div>
          </div>
        </div>

        {/* Skills */}
        <div className="mb-12">
          <h2 className="text-3xl font-medium text-[#e8eaed] mb-8 text-center">
            技能与<span className="text-[#00d9ff]">技术栈</span>
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                category: "AI 与机器学习",
                skills: ["Claude API", "OpenAI", "LangChain", "向量数据库", "提示工程"]
              },
              {
                category: "开发技术",
                skills: ["Next.js", "React", "TypeScript", "Python", "Node.js"]
              },
              {
                category: "工具与平台",
                skills: ["Vercel", "GitHub", "Docker", "AWS", "Git"]
              },
              {
                category: "设计与用户体验",
                skills: ["Tailwind CSS", "响应式设计", "UI/UX 原则", "无障碍设计"]
              }
            ].map((section, i) => (
              <div key={i} className="bg-[#121826] rounded-xl p-8 border border-[#1e2738] hover:border-[#00d9ff]/30 transition-all">
                <h3 className="text-xl font-medium text-[#e8eaed] mb-6">
                  {section.category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {section.skills.map((skill, j) => (
                    <span
                      key={j}
                      className="px-4 py-2 rounded-lg bg-[#0a0e1a] text-[#9aa0ac] text-base border border-[#1e2738]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Contact */}
        <div className="bg-gradient-to-br from-[#121826] to-[#0a0e1a] rounded-2xl p-16 text-center border border-[#1e2738]">
          <h2 className="text-4xl font-medium text-[#e8eaed] mb-6">
            让我们<span className="text-[#00ff88]">联系</span>
          </h2>
          <p className="text-lg text-[#9aa0ac] mb-10 max-w-2xl mx-auto leading-relaxed">
            对合作感兴趣，有项目想法，或只是想聊聊 AI？
            很乐意与你交流。
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <a
              href="mailto:your.email@example.com"
              className="px-8 py-4 rounded-xl bg-gradient-to-r from-[#00d9ff] to-[#00ff88] text-[#0a0e1a] text-lg font-medium hover:shadow-2xl hover:shadow-[#00d9ff]/20 transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              发送邮件
            </a>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 rounded-xl bg-transparent text-[#e8eaed] text-lg font-medium border border-[#1e2738] hover:border-[#00d9ff]/50 hover:bg-[#121826] transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              GitHub
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 rounded-xl bg-transparent text-[#e8eaed] text-lg font-medium border border-[#1e2738] hover:border-[#00d9ff]/50 hover:bg-[#121826] transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              Twitter
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
