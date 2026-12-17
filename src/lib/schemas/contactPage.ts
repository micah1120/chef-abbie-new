import { z } from 'zod'

export const contactPageSchema = z.object({
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  email: z.email({ message: 'Enter a valid email' }),
  phone: z.string().optional(),
  message: z.string().min(10, 'Message must be at least 10 characters'),
})

export type ContactPageValues = z.infer<typeof contactPageSchema>