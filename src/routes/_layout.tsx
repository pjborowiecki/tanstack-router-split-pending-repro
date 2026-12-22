import { Link, Outlet, createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_layout')({
  component: Layout,
  pendingComponent: () => <p>Layout pending</p>,
})

function Layout() {
  return (
    <>
      <header>
        Header <Link to="/">Home</Link> <Link to="/posts">Posts</Link>
      </header>
      <Outlet />
    </>
  )
}
