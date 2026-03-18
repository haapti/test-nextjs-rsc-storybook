const g = globalThis as typeof globalThis & { __mswStarted?: boolean }

export async function register() {
  if (process.env.NEXT_RUNTIME !== 'edge' && process.env.NODE_ENV !== 'production') {
    if (!g.__mswStarted) {
      const { server } = await import('./lib/msw/server')
      server.listen({ onUnhandledRequest: 'bypass' })
      g.__mswStarted = true
      console.log('[MSW] Server-side mocking enabled')
    }
  }
}
