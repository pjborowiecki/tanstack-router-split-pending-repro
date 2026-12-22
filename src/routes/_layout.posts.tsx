import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_layout/posts')({
  loader: () => new Promise<void>((resolve) => setTimeout(resolve, 5000)),
  component: () => <p>Posts</p>,
  pendingComponent: () => <p>Posts pending</p>,
})
