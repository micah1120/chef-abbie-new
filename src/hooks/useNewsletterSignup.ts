import { useState } from 'react'

import type { FormSubmissionVariant } from '@/components/bon/FormSubmissionDialog'
import { siteConfig } from '@/config/site'
import { ApiSubmitError } from '@/lib/submitContact'
import { deliverNewsletterSignup } from '@/lib/submitNewsletter'

export type NewsletterFeedback = {
  variant: FormSubmissionVariant
  title: string
  description: string
}

export function useNewsletterSignup(onSuccess?: () => void) {
  const [email, setEmail] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [feedback, setFeedback] = useState<NewsletterFeedback | null>(null)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const value = email.trim()
    if (!value) return

    setSubmitting(true)
    try {
      const result = await deliverNewsletterSignup(value)
      if (result.demo) {
        setFeedback({
          variant: 'success',
          title: 'Subscribed (demo)',
          description: `Saved locally. Signups go to ${siteConfig.formsInboxEmail} once the API is connected.`,
        })
      } else {
        setFeedback({
          variant: 'success',
          title: "You're on the list",
          description:
            'Thanks for joining the newsletter — we’ll keep you in the loop.',
        })
      }
      setEmail('')
      onSuccess?.()
    } catch (error) {
      const message =
        error instanceof ApiSubmitError
          ? error.message
          : 'Could not subscribe.'
      setFeedback({
        variant: 'error',
        title: 'Something went wrong',
        description: message,
      })
    } finally {
      setSubmitting(false)
    }
  }

  function reset() {
    setEmail('')
    setFeedback(null)
    setSubmitting(false)
  }

  return {
    email,
    setEmail,
    submitting,
    feedback,
    setFeedback,
    handleSubmit,
    reset,
  }
}