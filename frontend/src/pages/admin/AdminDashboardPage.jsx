import { useDocumentTitle } from '@/hooks/useDocumentTitle'

export default function AdminDashboardPage() {
  useDocumentTitle('Admin Dashboard')

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="font-serif text-3xl">Admin Dashboard</h1>
      <p className="mt-2 text-sm text-muted">
        Admin route logic initialized. UI pending implementation.
      </p>
    </div>
  )
}

