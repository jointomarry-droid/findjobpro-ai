# Shadcn Components Skill

## Overview
Reusable UI component library built with Radix UI and Tailwind CSS.

## Installation
```bash
npx shadcn@latest init
npx shadcn@latest add button card dialog input select badge
```

## Component Usage
```typescript
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export function JobCard({ job }) {
  return (
    <Card className="hover-lift">
      <CardHeader>
        <CardTitle>{job.title}</CardTitle>
      </CardHeader>
      <CardContent>
        <Button>Apply Now</Button>
      </CardContent>
    </Card>
  )
}
```

## Custom Theme Integration
```typescript
// cn utility for merging classes
import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// Using with theme
<Button className={cn(
  "bg-primary text-white",
  variant === "outline" && "border-primary"
)}>
```

## Key Components
```typescript
// Button variants
<Button variant="default">Primary</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="outline">Outline</Button>
<Button variant="ghost">Ghost</Button>
<Button variant="destructive">Delete</Button>

// Card with glass effect
<Card className="glass">
  <CardHeader>
    <CardTitle className="gradient-text">Premium Feature</CardTitle>
  </CardHeader>
</Card>

// Dialog
<Dialog>
  <DialogTrigger asChild>
    <Button>Open</Button>
  </DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Title</DialogTitle>
    </DialogHeader>
  </DialogContent>
</Dialog>
```

## Animation with Framer Motion
```typescript
import { motion } from 'framer-motion'

<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.5 }}
>
  <Card>Animated content</Card>
</motion.div>
```
