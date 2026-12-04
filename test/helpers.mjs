import { execFileSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'

export const fixtures = fileURLToPath(new URL('./fixtures/', import.meta.url))

/**
 * Runs print-env.cjs in the fixtures folder with the given node flags and
 * environment, and returns what it printed.
 */
export function runNode (args, env = {}) {
  const clean = Object.fromEntries(
    Object.entries(process.env).filter(([key]) => !key.startsWith('DOTENV_') && !key.startsWith('TEST'))
  )
  const out = execFileSync(process.execPath, [...args, 'print-env.cjs'], {
    cwd: fixtures,
    env: { ...clean, ...env },
    encoding: 'utf8'
  })
  return JSON.parse(out)
}
