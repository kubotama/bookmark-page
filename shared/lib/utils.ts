import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

import { BookmarkUrlSchema } from '../../functions/schemas/bookmark'
import { type MessageBarType } from '../components/MessageBar'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export const validateUrl = (url: string) => {
  return BookmarkUrlSchema.safeParse(url)
}

export const createErrorMessage = (text: string): MessageBarType => ({
  text,
  type: 'error',
})

export const createSuccessMessage = (text: string): MessageBarType => ({
  text,
  type: 'success',
})
