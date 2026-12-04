// Type-checked by `npm run typecheck`, never run.
import 'dotenv-defaults/config'
import 'dotenv-defaults/config.js'
import dotenvDefaults, { config, parse, type ConfigOptions, type ConfigOutput } from 'dotenv-defaults'

const options: ConfigOptions = {
  path: ['.env.local', '.env'],
  defaults: new URL('file:///app/.env.defaults'),
  encoding: 'utf8',
  override: true,
  quiet: false,
  processEnv: {}
}
const result: ConfigOutput = config(options)
const value: string | undefined = result.parsed.TEST
const parsed: Record<string, string> = parse('A=1', Buffer.from('B=2'))
dotenvDefaults.config()
dotenvDefaults.parse('A=1')

// @ts-expect-error defaults must be a path
config({ defaults: 42 })

export { value, parsed }
