import { networkInterfaces } from 'node:os'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

function ipDaRede(): string | null {
  if (process.env.MIMICASA_IP) return process.env.MIMICASA_IP
  for (const enderecos of Object.values(networkInterfaces())) {
    for (const e of enderecos ?? []) {
      if (e.family === 'IPv4' && !e.internal && !e.address.startsWith('169.254.')) return e.address
    }
  }
  return null
}

export default defineConfig(({ command }) => ({
  plugins: [react()],
  server: { host: true },
  define: {
    __IP_DA_REDE__: JSON.stringify(command === 'serve' ? ipDaRede() : null),
  },
  test: { environment: 'node' },
}))
