import { setupServer } from 'msw/node'
import { handlers } from './handlers'

type MswServer = ReturnType<typeof setupServer>

const g = globalThis as typeof globalThis & { __mswServer?: MswServer }

if (!g.__mswServer) {
  g.__mswServer = setupServer(...handlers)
}

export const server = g.__mswServer
