import { useDocumentTitle } from '@/hooks/useDocumentTitle'

export default function AdminInventoryPage() {
  useDocumentTitle('Manage Inventory - Admin')

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="font-serif text-3xl">Manage Stock & Inventory</h1>
      <p className="mt-2 text-sm text-muted">
        Admin route logic initialized. UI pending implementation.
      </p>
    </div>
  )
}

