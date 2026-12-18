import { AdminSectionTitle } from '@/components/admin/AdminSectionTitle'
import { AdminShellCard } from '@/components/admin/AdminShellCard'
import { useAdminFormsOutlet } from '@/hooks/useAdminFormsOutlet'
import { formatAdminDate } from '@/lib/adminFormat'

export function AdminSignupsPage() {
  const { signups } = useAdminFormsOutlet()

  return (
    <div>
      <AdminSectionTitle
        title="Sign ups"
        description={`${signups.length} newsletter signup${signups.length === 1 ? '' : 's'}`}
      />

      {signups.length === 0 ? (
        <AdminShellCard>
          <p className="text-sm text-neutral-500">No signups yet.</p>
        </AdminShellCard>
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {signups.map((row) => (
            <li key={row.id}>
              <AdminShellCard className="h-full">
                <p className="font-medium text-neutral-900 [overflow-wrap:anywhere]">
                  {row.email}
                </p>
                <time
                  className="mt-2 block text-xs text-neutral-400"
                  dateTime={row.created_at}
                >
                  {formatAdminDate(row.created_at)}
                </time>
              </AdminShellCard>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}