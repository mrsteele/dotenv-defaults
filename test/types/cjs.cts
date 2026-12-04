// Type-checked by `npm run typecheck`, never run.
import 'dotenv-defaults/config'
import dotenvDefaults = require('dotenv-defaults')

const { config, parse } = dotenvDefaults
const result = config({ defaults: '.env.defaults' })
const value: string | undefined = result.parsed.TEST
const parsed: Record<string, string> = parse('A=1')

export { value, parsed }
