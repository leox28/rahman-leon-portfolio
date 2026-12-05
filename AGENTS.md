<!-- openui:start -->
# OpenUI Agent Guide - Rahman Leon Portfolio

This portfolio uses OpenUI Cloud to generate interactive, beautiful UI responses about Rahman Leon's background, projects, and contact information.

## 📋 Project Overview

This is a Next.js-based chatbot portfolio that uses **OpenUI Gateway** to generate dynamic UIs using OpenUI Lang.

### Key Files

| File | Purpose |
|------|---------|
| `src/app/page.tsx` | Main entry point - renders the chat interface |
| `src/lib/library.ts` | Exports the OpenUI library and custom prompt options |
| `src/lib/custom-prompt-options.ts` | Portfolio-specific rules for Rahman Leon's content |
| `src/lib/starters.tsx` | Quick-start examples for visitors |
| `src/components/cloud-chat.tsx` | The chat UI component with portfolio footer |
| `src/agent.ts` | LangGraph agent that processes user messages |

### Rahman Leon's Profile Data

All profile information is defined in `src/lib/custom-prompt-options.ts`:

- **Name**: Rahman Leon
- **Role**: Student | Aspiring Software Developer
- **GitHub**: https://github.com/rahamanleon
- **Tech Stack**: JavaScript, Java, HTML, CSS, React, Node.js, Express.js, MongoDB, Git, GitHub, VS Code
- **Projects**: Developer Portfolio, Student Task Tracker, Java Algorithm Visualizer

## 🧠 Prompt Strategy

The agent is guided by additional rules that:
1. Render Rahman's info using Table, Card, Grid, Row, Badge, Button components
2. Never fabricate information - always use the exact profile data
3. Use `@ToAssistant` actions for interactive elements
4. Format contact info with Icon badges and a Form for direct messaging

## 🎨 Component Library

Uses `@openuidev/intelligent-ui-library` which provides:

**Layout**: Col, Row, Grid, Card, Box, Stack, Divider, Spacer
**Text**: Title, Text, Caption, Badge, Link, Quote, Code
**Inputs**: Button, Input, TextArea, Form, Select
**Media**: Image, Icon, Table, Chart

## 🚀 Development

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run typecheck  # Type checking
```

## 🔧 Customizations

To change the portfolio content, edit `src/lib/custom-prompt-options.ts`:
- Update `RAHMAN_LEON_PROFILE` for personal info
- Modify `promptOptions.additionalRules` for behavior
- Add/change `promptOptions.examples` for UI patterns
- Update `STARTERS` in `src/lib/starters.tsx` for quick actions

## ⚠️ Important Notes

- The `THESYS_API_KEY` is required for the agent to work
- Without an API key, the app shows a loading/error state
- The agent uses LangGraph with `cloudModel()` pointing to OpenUI Gateway
- Conversation history is persisted via `useOpenuiCloudStorage`

<!-- openui:end -->

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
