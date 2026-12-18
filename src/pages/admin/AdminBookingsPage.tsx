import { DownloadIcon, FileSignatureIcon } from 'lucide-react'
import { toast } from 'sonner'

import { AdminSectionTitle } from '@/components/admin/AdminSectionTitle'
import { AdminShellCard } from '@/components/admin/AdminShellCard'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/contexts/AuthContext'
import { useAdminFormsOutlet } from '@/hooks/useAdminFormsOutlet'
import {
  formatAdminDate,
  formatEventDate,
  formatPartySize,
} from '@/lib/adminFormat'
import { fetchAdminAgreementPdf } from '@/lib/adminAgreementPdf'
import { sendAgreementForBooking } from '@/lib/bookingAgreementLink'
import { agreementForBooking } from '@/lib/matchBookingAgreement'

export function AdminBookingsPage() {
  const { session } = useAuth()
  const { bookings, signedAgreements } = useAdminFormsOutlet()

  return (
    <div>
      <AdminSectionTitle
        title="Bookings"
        description={`${bookings.length} booking request${bookings.length === 1 ? '' : 's'}`}
      />

      {bookings.length === 0 ? (
        <AdminShellCard>
          <p className="text-sm text-neutral-500">No booking requests yet.</p>
        </AdminShellCard>
      ) : (
        <ul className="space-y-4">
          {bookings.map((row) => {
            const signed = agreementForBooking(row, signedAgreements)
            return (
            <li key={row.id}>
              <AdminShellCard>
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <h2 className="font-medium text-neutral-900">
                    {row.first_name} {row.last_name}
                  </h2>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-neutral-100 px-2.5 py-0.5 text-xs font-medium capitalize text-neutral-600">
                      {row.status}
                    </span>
                    {signed ? (
                      <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-800">
                        Agreement signed
                      </span>
                    ) : null}
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      className="gap-1.5 rounded-full"
                      onClick={async () => {
                        const token = session?.access_token
                        if (!token) {
                          toast.error('Sign in again to send email.')
                          return
                        }
                        const result = await sendAgreementForBooking(row, token)
                        if (!result.ok) {
                          toast.error(result.reason)
                          return
                        }
                        if (result.mode === 'email') {
                          toast.success(`Agreement emailed to ${result.clientEmail}`)
                        } else {
                          toast.message('Resend not set up — opened your mail app', {
                            description: `Draft to ${result.clientEmail}`,
                          })
                        }
                      }}
                    >
                      <FileSignatureIcon className="size-3.5" aria-hidden />
                      Send agreement
                    </Button>
                  </div>
                </div>
                <p className="mt-1 text-sm text-neutral-500">
                  Received {formatAdminDate(row.created_at)}
                </p>

                <dl className="mt-4 grid gap-2 text-sm sm:grid-cols-2">
                  <div>
                    <dt className="text-neutral-400">When</dt>
                    <dd className="text-neutral-800">
                      {formatEventDate(row.event_date, row.event_time)}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-neutral-400">Party size</dt>
                    <dd className="text-neutral-800">
                      {formatPartySize(row.party_size)}
                    </dd>
                  </div>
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
                </dl>

                {signed ? (
                  <div className="mt-4 rounded-xl bg-neutral-50 p-4 shadow-inner">
                    <p className="text-xs font-medium text-neutral-700">
                      Signed agreement · {formatAdminDate(signed.signed_at)}
                    </p>
                    <p className="mt-1 text-sm text-neutral-500">
                      {signed.signer_name} · Deposit{' '}
                      {new Intl.NumberFormat('en-US', {
                        style: 'currency',
                        currency: 'USD',
                        maximumFractionDigits: 0,
                      }).format(signed.deposit_usd)}
                    </p>
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      className="mt-3 gap-1.5 rounded-full"
                      onClick={async () => {
                        const token = session?.access_token
                        if (!token) {
                          toast.error('Sign in again to download.')
                          return
                        }
                        try {
                          const blob = await fetchAdminAgreementPdf(signed.id, token)
                          const url = URL.createObjectURL(blob)
                          const anchor = document.createElement('a')
                          anchor.href = url
                          anchor.download = `service-agreement-${signed.signer_name.replace(/\s+/g, '-').toLowerCase()}.pdf`
                          anchor.click()
                          URL.revokeObjectURL(url)
                        } catch (err) {
                          toast.error((err as Error).message)
                        }
                      }}
                    >
                      <DownloadIcon className="size-3.5" aria-hidden />
                      Download PDF
                    </Button>
                  </div>
                ) : null}

                {row.notes ? (
                  <p className="mt-4 whitespace-pre-wrap border-t border-neutral-100 pt-4 text-sm leading-relaxed text-neutral-600">
                    {row.notes}
                  </p>
                ) : null}
              </AdminShellCard>
            </li>
          )})}
        </ul>
      )}
    </div>
  )
}