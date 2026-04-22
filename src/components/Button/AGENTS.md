# Button Component

Composable Button component following shadcn/ui pattern.

## Structure
```
src/components/Button/
├── Button.tsx           # Root - composes variants
├── ButtonVariants.tsx  # Variants using cva
└── index.ts            # Barrel export
```

## Usage
```tsx
import { Button } from "@/components/Button"

<Button>Default</Button>
<Button variant="destructive">Delete</Button>
<Button variant="outline">Cancel</Button>
<Button variant="secondary">Submit</Button>
<Button variant="ghost">Ghost</Button>
<Button variant="link">Link</Button>
```

## Props
- `variant`: default | destructive | outline | secondary | ghost | link
- `size`: default | sm | lg | icon
- `asChild`: boolean (uses Radix Slot)
- Standard button HTML props

## Pattern
- Uses `class-variance-authority` for variant styling
- Radix Slot for composition (asChild prop)
- Tailwind classes via `cn()` utility
