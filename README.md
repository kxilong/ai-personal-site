# AI Personal Site

A modern, elegant personal portfolio website showcasing AI projects and capabilities. Built with Next.js 14, TypeScript, and Tailwind CSS.

## Features

- 🎨 Beautiful, warm design with editorial typography
- 🤖 AI-powered chat interface (Claude API integration)
- 📱 Fully responsive layout
- 🚀 Optimized for Vercel deployment
- ⚡ Fast page loads with Next.js App Router
- 🎯 Project showcase gallery
- 📝 About page with skills and contact info

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **AI**: Claude API (Anthropic)
- **Deployment**: Vercel

## Getting Started

### Installation

```bash
npm install
```

### Environment Setup (Optional)

To enable the AI chat feature, create a `.env.local` file:

```bash
cp .env.local.example .env.local
```

Then add your Anthropic API key:

```
ANTHROPIC_API_KEY=sk-ant-xxx
```

Get your API key from [Anthropic Console](https://console.anthropic.com/).

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build

```bash
npm run build
```

## Project Structure

```
app/
├── page.tsx              # Home page
├── projects/page.tsx     # Projects showcase
├── chat/page.tsx         # AI chat interface
├── about/page.tsx        # About & contact
├── components/           # Reusable components
│   └── Navigation.tsx
├── api/
│   └── chat/route.ts     # Chat API endpoint
└── globals.css           # Global styles
```

## Customization

### Personal Information

Update the following files with your information:

- `app/about/page.tsx` - Your bio, skills, and contact links
- `app/projects/page.tsx` - Your project portfolio
- `app/page.tsx` - Hero section content

### Styling

The site uses a warm, earthy color palette defined in `app/globals.css`:

- Cream background: `#F7F4EF`
- Terracotta accent: `#C4612F`
- Typography: Fraunces (serif) + Inter (sans-serif)

## Deploy to Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/ai-personal-site)

1. Push your code to GitHub
2. Import your repository in Vercel
3. Add `ANTHROPIC_API_KEY` in Environment Variables (optional)
4. Deploy!

## License

MIT

