const projects = [
  {
    title: "智能对话助手",
    description: "基于 Claude API 构建的对话系统，支持上下文理解和多轮对话，提供自然流畅的交互体验。",
    tags: ["Claude API", "Next.js", "TypeScript"],
    status: "运行中"
  },
  {
    title: "文档智能分析",
    description: "智能文档处理系统，能够提取关键信息、生成摘要，并回答关于文档内容的问题。",
    tags: ["AI", "Python", "RAG"],
    status: "开发中"
  },
  {
    title: "代码审查机器人",
    description: "自动化代码审查助手，分析拉取请求，提供改进建议，检查最佳实践。",
    tags: ["GitHub API", "AI", "DevOps"],
    status: "运行中"
  },
  {
    title: "AI 内容生成器",
    description: "创意写作助手，帮助生成博客文章、社交媒体内容和营销文案，保持品牌语调一致。",
    tags: ["NLP", "内容创作", "Web 应用"],
    status: "测试中"
  }
];

export default function Projects() {
  return (
    <div className="flex-1 min-h-screen pt-24 pb-20">
      <section className="max-w-4xl mx-auto px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="mb-6">
            <span className="inline-block px-4 py-1.5 rounded-full bg-[#00d9ff33] text-[#00d9ff] text-sm font-medium border border-[#00d9ff]/20">
              项目展示
            </span>
          </div>
          <h1 className="text-6xl font-semibold mb-6">
            <span className="text-[#e8eaed]">精选</span>
            <span className="text-[#00ff88]">项目</span>
          </h1>
          <p className="text-lg text-[#9aa0ac] max-w-2xl mx-auto leading-relaxed">
            探索 AI 驱动的应用和实验，涵盖自然语言处理、机器学习和智能自动化
          </p>
        </div>

        {/* Projects Grid */}
        <div className="space-y-6 mb-16">
          {projects.map((project, i) => (
            <article
              key={i}
              className="group p-8 rounded-2xl bg-[#121826] border border-[#1e2738] hover:border-[#00d9ff]/30 transition-all hover:scale-[1.01]"
            >
              <div className="flex items-start justify-between mb-4">
                <h2 className="text-2xl font-medium text-[#e8eaed] group-hover:text-[#00d9ff] transition-colors">
                  {project.title}
                </h2>
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                  project.status === '运行中'
                    ? 'bg-[#00ff88]/20 text-[#00ff88] border border-[#00ff88]/30'
                    : project.status === '测试中'
                    ? 'bg-[#00d9ff]/20 text-[#00d9ff] border border-[#00d9ff]/30'
                    : 'bg-[#9aa0ac]/20 text-[#9aa0ac] border border-[#9aa0ac]/30'
                }`}>
                  {project.status}
                </span>
              </div>
              <p className="text-[#9aa0ac] leading-relaxed mb-6 text-lg">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag, j) => (
                  <span
                    key={j}
                    className="px-3 py-1.5 rounded-lg bg-[#0a0e1a] text-[#9aa0ac] text-sm border border-[#1e2738]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center p-12 rounded-2xl bg-gradient-to-br from-[#121826] to-[#0a0e1a] border border-[#1e2738]">
          <h3 className="text-2xl font-medium text-[#e8eaed] mb-4">
            对 AI 项目感兴趣？
          </h3>
          <p className="text-lg text-[#9aa0ac] mb-8">
            欢迎交流合作，共同探索人工智能的可能性
          </p>
          <a
            href="/about"
            className="inline-block px-8 py-4 rounded-xl bg-gradient-to-r from-[#00d9ff] to-[#00ff88] text-[#0a0e1a] text-lg font-medium hover:shadow-2xl hover:shadow-[#00d9ff]/20 transition-all hover:scale-[1.02] active:scale-[0.98]"
          >
            联系我
          </a>
        </div>
      </section>
    </div>
  );
}
