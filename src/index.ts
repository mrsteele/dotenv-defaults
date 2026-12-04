import dotenv from 'dotenv'
import type {
  DotenvConfigOptions,
  DotenvParseOutput,
  DotenvPopulateInput
} from 'dotenv'

/**
 * Options accepted by {@link config}. Every option dotenv's `config()`
 * understands is passed through, plus `defaults`.
 */
export interface ConfigOptions extends DotenvConfigOptions {
  /**
   * Path to the defaults file. Can also be set with the
   * `DOTENV_CONFIG_DEFAULTS` environment variable.
   * @default '.env.defaults'
   */
  defaults?: string | URL
}

/**
 * The result of {@link config}.
 */
export interface ConfigOutput {
  /** The merged values: `.env` values win over `.env.defaults` values. */
  parsed: DotenvParseOutput
  /** Set when the env file (or the defaults file) could not be read. */
  error?: Error
}

const FALSY = ['false', '0', 'no', 'off', '']

const toBoolean = (value: unknown): boolean =>
  typeof value === 'string' ? !FALSY.includes(value.toLowerCase()) : Boolean(value)

/**
 * Reads a `DOTENV_<NAME>` or `DOTENV_CONFIG_<NAME>` environment variable,
 * matching the names dotenv itself honours.
 */
const fromEnv = (name: string): string | undefined =>
  process.env[`DOTENV_${name}`] ?? process.env[`DOTENV_CONFIG_${name}`]

/**
 * Parses an env file's contents, filling in anything missing from the
 * defaults file's contents.
 * @param src - The contents of the env file.
 * @param defaultSrc - The contents of the defaults file.
 * @returns The merged values.
 */
export function parse (
  src: string | Buffer,
  defaultSrc: string | Buffer = ''
): DotenvParseOutput {
  return { ...dotenv.parse(defaultSrc), ...dotenv.parse(src) }
}

/**
 * Loads `.env` and `.env.defaults`, merges them (`.env` wins) and writes the
 * result to `process.env` (or `options.processEnv`).
 *
 * Variables already set in the environment are kept unless `override` is set.
 * @param options - dotenv's config options, plus `defaults`.
 * @returns The merged values, and any error reading the files.
 */
export function config (options: ConfigOptions = {}): ConfigOutput {
  const { defaults, processEnv, ...rest } = options

  // Read both files without touching the real environment, and without
  // dotenv's own log lines: the files are applied once, below.
  const load = (overrides: DotenvConfigOptions): ReturnType<typeof dotenv.config> =>
    dotenv.config({ ...rest, ...overrides, processEnv: {}, quiet: true })

  const env = load({})
  const defaultsPath = defaults ?? fromEnv('DEFAULTS') ?? '.env.defaults'
  const fallback = load({ path: defaultsPath })

  const parsed: DotenvParseOutput = { ...fallback.parsed, ...env.parsed }
  const target: DotenvPopulateInput = processEnv ?? process.env

  const override = toBoolean(options.override ?? fromEnv('OVERRIDE'))
  const debug = toBoolean(options.debug ?? fromEnv('DEBUG'))
  const injected = dotenv.populate(target, parsed, { override, debug })

  const quiet = options.quiet ?? fromEnv('QUIET')
  if (debug || (quiet !== undefined && !toBoolean(quiet))) {
    console.error(`◇ dotenv-defaults injected env (${Object.keys(injected).length})`)
  }

  const error = env.error ?? fallback.error
  return error ? { parsed, error } : { parsed }
}

const dotenvDefaults: { parse: typeof parse, config: typeof config } = { parse, config }

export default dotenvDefaults
