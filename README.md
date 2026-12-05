# Rahman Leon - Developer Portfolio

A modern, AI-powered personal developer portfolio built with **OpenUI** and **Next.js**. This portfolio showcases Rahman Leon's skills, projects, and provides an interactive way for visitors to learn about his background and get in touch.

## 🌟 Features

- **AI-Powered Chat Interface**: Ask questions about Rahman's projects, tech stack, or contact information
- **Dynamic Content Generation**: OpenUI generates beautiful portfolio layouts based on natural language queries
- **Dark/Light Theme**: Seamless theme switching with persistent preference
- **Responsive Design**: Works perfectly on mobile, tablet, and desktop
- **SEO Optimized**: Proper metadata and Open Graph tags
- **Interactive Elements**: Clickable project cards, contact forms, and tech stack badges

## 🚀 Technology Stack

- **Framework**: Next.js 16 (App Router)
- **Styling**: Tailwind CSS
- **AI/Generative UI**: OpenUI Cloud (Gateway)
- **UI Components**: @openuidev/react-ui, @openuidev/intelligent-ui-library
- **State Management**: Zustand
- **Animations**: Framer Motion (built into OpenUI components)
- **Icons**: Lucide React

## 📋 Sections

The portfolio includes these interactive sections:

### 1. Hero Section
- Welcome message: "Hi, I'm Rahman Leon"
- Professional title: Student | Aspiring Software Developer
- Quick action buttons for viewing projects and getting in touch

### 2. About Me
- Personal introduction as a passionate student developer
- Education background and learning journey
- Philosophy and approach to software development

### 3. Tech Stack
- Interactive table showing:
  - Languages: JavaScript, Java, HTML, CSS
  - Frontend: React
  - Backend: Node.js, Express.js
  - Database: MongoDB
  - Tools: Git, GitHub, VS Code

### 4. Projects
- **Developer Portfolio**: Next.js/React portfolio site with Tailwind CSS and Framer Motion
- **Student Task Tracker**: Full-stack productivity app with Node.js/Express/MongoDB
- **Java Algorithm Visualizer**: Interactive algorithm visualization tool

### 5. Contact
- Email, GitHub, and LinkedIn links
- Interactive contact form with validation
- Direct messaging capability via AI assistant

## 🏃 Getting Started

### Prerequisites

- Node.js 18+ or 20+
- npm, yarn, or pnpm
- **OpenUI API Key** (required for local development)

### Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/rahamanleon/portfolio.git
   cd portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Add OpenUI API Key**
   
   The application requires an OpenUI API key to run the AI assistant:
   
   ```bash
   npx @openuidev/cli@latest generate-api-key
   ```
   
   This will open a browser to authenticate and create your key, which will be saved to `.env`.

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
npm run start
```

## 🎯 Usage

### Chat Mode

When you visit the portfolio, you'll see a chat interface. Try asking:

- "Show me Rahman's projects"
- "What tech does Rahman know?"
- "Get in touch with Rahman"
- "Tell me about Rahman's background"
- "Show my tech stack in a table"

### Starters

The interface provides starter quick-actions:
- 🚀 Show Rahman's Projects & Tech Stack
- 💻 What is Rahman's Background & Skills?
- 📬 Contact Rahman (Send a Message)
- 📊 Compare Tech Stack Categories

## 📦 Project Structure

```
rahman-leon-portfolio/
├── public/              # Static assets
│   ├── openui-logo.svg
│   └── logos/          # Provider logos
├── src/
│   ├── app/            # Next.js App Router pages
│   │   ├── api/        # API routes
│   │   ├── layout.tsx  # Root layout
│   │   └── page.tsx    # Main page
│   ├── components/     # React components
│   │   └── cloud-chat.tsx
│   ├── lib/            # Libraries and configuration
│   │   ├── library.ts              # OpenUI library
│   │   ├── custom-prompt-options.ts # Portfolio-specific prompt rules
│   │   ├── models.tsx               # Model configuration
│   │   └── starters.tsx             # Chat starter examples
│   └── agent.ts       # LangGraph agent configuration
├── .env                 # Environment variables (API key)
├── AGENTS.md           # OpenUI agent guide
└── README.md
```

## 🔧 Configuration

### Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `THESYS_API_KEY` | OpenUI API key for Gateway authentication | Yes |

### Models

The default model is `google/gemini-3.6-flash-free`, but you can switch between:
- Free models: Gemini 3.1 Pro/Flash Lite/Flash/Flash-free
- Paid models: GPT-5.x, Claude Sonnet/Opus

## 🚀 Deployment

Deploy to Vercel or any Node.js compatible platform:

```bash
# Vercel
vercel

# Or use OpenUI CLI
npx @openuidev/cli@latest deploy
```

When deploying, ensure `THESYS_API_KEY` is set in your environment.

## 📄 License

This portfolio project is open source and available under the MIT license.

## 🤝 Connect

- **GitHub**: [github.com/rahamanleon](https://github.com/rahamanleon)
- **LinkedIn**: [linkedin.com/in/rahamanleon](https://linkedin.com/in/rahamanleon)
- **Email**: rhaman.leon@example.com

---

Designed and built by Rahman Leon - a passionate student software developer.