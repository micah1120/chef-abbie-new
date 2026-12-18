import { AdminSectionTitle } from '@/components/admin/AdminSectionTitle'
import { AdminShellCard } from '@/components/admin/AdminShellCard'
import { useAdminFormsOutlet } from '@/hooks/useAdminFormsOutlet'
import { formatAdminDate } from '@/lib/adminFormat'

export function AdminContactsPage() {
  const { contacts } = useAdminFormsOutlet()

  return (
    <div>
      <AdminSectionTitle
        title="Contact"
        description={`${contacts.length} contact message${contacts.length === 1 ? '' : 's'}`}
      />

      {contacts.length === 0 ? (
        <AdminShellCard>
          <p className="text-sm text-neutral-500">No contact messages yet.</p>
        </AdminShellCard>
      ) : (
        <ul className="space-y-4">
          {contacts.map((row) => (
            <li key={row.id}>
              <AdminShellCard>
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <h2 className="font-medium text-neutral-900">{row.name}</h2>
                  <time
                    className="text-xs text-neutral-400"
                    dateTime={row.created_at}
                  >
                    {formatAdminDate(row.created_at)}
                  </time>
                </div>

                <dl className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
                  <div>
                    <dt className="text-neutral-400">Email</dt>
                    <dd>
                      <a
                        href={`mailto:${row.email}`}
                        className="text-neutral-800 underline-offset-2 hover:underline"
                      >
                        {row.email}
                      </a>
                    </dd>
                  </div>
                  {row.phone ? (
                    <div>
                      <dt className="text-neutral-400">Phone</dt>
                      <dd>
                        <a
                          href={`tel:${row.phone.replace(/\D/g, '')}`}
                          className="text-neutral-800 underline-offset-2 hover:underline"
                        >
                          {row.phone}
                        </a>
                      </dd>
                    </div>
                  ) : null}
                </dl>

                <p className="mt-4 whitespace-pre-wrap border-t border-neutral-100 pt-4 text-sm leading-relaxed text-neutral-600">
                  {row.message}
                </p>
              </AdminShellCard>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}