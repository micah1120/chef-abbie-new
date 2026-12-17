import { z } from 'zod'

export const bookingRequestSchema = z.object({
  partySize: z.enum(['couple', 'intimate', 'small']),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Choose a date'),
  time: z.string().min(1, 'Choose a time'),
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  email: z.email({ message: 'Enter a valid email' }),
  phone: z.string().min(7, 'Phone is required'),
  notes: z.string().optional(),
})

export type BookingRequestValues = z.infer<typeof bookingRequestSchema>