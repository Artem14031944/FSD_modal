import { z } from 'zod';

export const createUserSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  email: z.string().min(1, 'Email is required').email('Invalid email'),
  age: z.number().int().min(18, 'Age must be at least 18').max(120),
});

export type CreateUserFormValues = z.infer<typeof createUserSchema>;
