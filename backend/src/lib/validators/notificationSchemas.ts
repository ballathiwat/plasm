import { z } from 'zod'

export const readNotificationsBody = z.object({
  ids: z.array(z.string().min(1)).max(300).optional(),
})
