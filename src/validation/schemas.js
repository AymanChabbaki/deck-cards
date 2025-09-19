import { z } from 'zod';

// Login form validation schema
export const loginSchema = z.object({
  email: z.string()
    .min(1, 'Email is required')
    .email('Invalid email address'),
  password: z.string()
    .min(6, 'Password must be at least 6 characters long')
});

// Register form validation schema
export const registerSchema = z.object({
  firstName: z.string()
    .min(1, 'First name is required')
    .min(2, 'First name must be at least 2 characters long'),
  lastName: z.string()
    .min(1, 'Last name is required')
    .min(2, 'Last name must be at least 2 characters long'),
  email: z.string()
    .min(1, 'Email is required')
    .email('Invalid email address'),
  password: z.string()
    .min(6, 'Password must be at least 6 characters long')
    .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/, 'Password must contain at least one lowercase letter, one uppercase letter, and one number'),
  confirmPassword: z.string()
    .min(1, 'Please confirm your password')
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"]
});

// Deck creation validation schema
export const deckSchema = z.object({
  title: z.string()
    .min(1, 'Deck title is required')
    .min(3, 'Deck title must be at least 3 characters long')
    .max(100, 'Deck title must be less than 100 characters'),
  description: z.string()
    .max(500, 'Description must be less than 500 characters')
    .optional()
});

// Card creation validation schema
export const cardSchema = z.object({
  question: z.string()
    .min(1, 'Question is required')
    .min(5, 'Question must be at least 5 characters long')
    .max(500, 'Question must be less than 500 characters'),
  answer: z.string()
    .min(1, 'Answer is required')
    .min(2, 'Answer must be at least 2 characters long')
    .max(500, 'Answer must be less than 500 characters'),
  deckId: z.string()
    .min(1, 'Deck ID is required')
});

// Search validation schema
export const searchSchema = z.object({
  query: z.string()
    .max(100, 'Search query must be less than 100 characters')
    .optional()
});

// Note: For TypeScript projects, you can export types using:
// export type LoginForm = z.infer<typeof loginSchema>;