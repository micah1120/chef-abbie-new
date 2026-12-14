import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { toast } from 'sonner'

import { Button } from '@/components/ui/button'
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import {
  type ContactFormValues,
  contactSchema,
} from '@/lib/schemas/contact'
import { ApiSubmitError, deliverContact } from '@/lib/submitContact'

export function ContactForm() {
  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: '', email: '', message: '' },
  })

  const onSubmit = form.handleSubmit(async (values) => {
    try {
      const result = await deliverContact(values)
      if (result.demo) {
        toast.success('Message saved (demo)', {
          description: `Thanks, ${values.name}. Add Supabase keys and run npm run dev:api to persist submissions.`,
        })
      } else {
        toast.success('Message sent', {
          description: `Thanks, ${values.name}. We'll be in touch.`,
        })
      }
      form.reset()
    } catch (error) {
      const message =
        error instanceof ApiSubmitError
          ? error.message
          : 'Could not send message.'
      toast.error('Something went wrong', { description: message })
    }
  })

  return (
    <form onSubmit={onSubmit}>
      <FieldGroup>
        <Field data-invalid={!!form.formState.errors.name}>
          <FieldLabel htmlFor="contact-name">Name</FieldLabel>
          <Input
            id="contact-name"
            autoComplete="name"
            {...form.register('name')}
          />
          <FieldError errors={[form.formState.errors.name]} />
        </Field>

        <Field data-invalid={!!form.formState.errors.email}>
          <FieldLabel htmlFor="contact-email">Email</FieldLabel>
          <Input
            id="contact-email"
            type="email"
            autoComplete="email"
            {...form.register('email')}
          />
          <FieldError errors={[form.formState.errors.email]} />
        </Field>

        <Field data-invalid={!!form.formState.errors.message}>
          <FieldLabel htmlFor="contact-message">Message</FieldLabel>
          <textarea
            id="contact-message"
            rows={4}
            className="flex min-h-24 w-full rounded-lg border border-input bg-transparent px-2.5 py-2 text-sm shadow-xs outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50"
            {...form.register('message')}
          />
          <FieldError errors={[form.formState.errors.message]} />
        </Field>

        <Button type="submit" disabled={form.formState.isSubmitting}>
          {form.formState.isSubmitting ? 'Sending…' : 'Send message'}
        </Button>
      </FieldGroup>
    </form>
  )
}