import { Suspense, type ReactNode } from 'react';

/**
 * Hydration boundary. Prerendered sections wrapped in Chunk are hydrated by
 * React as separate, interruptible tasks instead of one long task, which keeps
 * the page responsive while JavaScript starts up. It renders nothing extra.
 */
export function Chunk({ children }: { children: ReactNode }) {
  return <Suspense fallback={null}>{children}</Suspense>;
}
