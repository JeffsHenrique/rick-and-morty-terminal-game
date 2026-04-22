# Project Structure

```
/
├── src/
│   ├── app/
│   │   ├── globals.css      # Tailwind + shadcn theme
│   │   ├── layout.tsx      # Root layout
│   │   └── page.tsx        # Main game page (SPA)
│   ├── components/
│   │   ├── Button/         # Composable Button component
│   │   ├── Card/           # Composable Card components
│   │   ├── game/           # Terminal UI components
│   │   └── ui/             # shadcn UI primitives
│   └── lib/
│       ├── ai.ts           # OpenAI API function (stub)
│       └── utils.ts        # cn() utility
├── .env.example            # Environment template
├── components.json         # shadcn config
├── package.json
└── tsconfig.json
```

## Tech Stack
- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS
- shadcn/ui pattern
- OpenAI SDK

## Key Files
- `src/lib/ai.ts` - OpenAI API function (fill in your implementation)
- `src/app/page.tsx` - Main game page with state management
- `src/components/game/Terminal.tsx` - Terminal UI container

## Commands
```bash
pnpm dev      # Start dev server
pnpm build    # Build for production
pnpm lint     # Run ESLint
```
