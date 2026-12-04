import { describe, test, beforeEach, afterEach } from 'node:test'
import assert from 'node:assert/strict'
import { join } from 'node:path'
import dotenvDefaults, { config, parse } from 'dotenv-defaults'
import { fixtures } from './helpers.mjs'

const env = join(fixtures, '.env')
const defaults = join(fixtures, '.env.defaults')

describe('ESM import', () => {
  test('has named and default exports', () => {
    assert.equal(typeof config, 'function')
    assert.equal(typeof parse, 'function')
    assert.equal(dotenvDefaults.config, config)
    assert.equal(dotenvDefaults.parse, parse)
  })
})

describe('parse', () => {
  test('reads variables', () => {
    assert.deepEqual(parse('TEST=hello'), { TEST: 'hello' })
  })

  test('fills in defaults', () => {
    assert.deepEqual(parse('TEST=hello', 'TEST2=goodbye'), { TEST: 'hello', TEST2: 'goodbye' })
  })

  test('does not let defaults win', () => {
    assert.deepEqual(parse('TEST=hello', 'TEST=goodbye'), { TEST: 'hello' })
  })

  test('accepts buffers', () => {
    assert.deepEqual(parse(Buffer.from('TEST=hello'), Buffer.from('TEST2=x')), { TEST: 'hello', TEST2: 'x' })
  })
})

describe('config', () => {
  let cwd
  beforeEach(() => {
    cwd = process.cwd()
  })
  afterEach(() => {
    process.chdir(cwd)
    delete process.env.TEST
    delete process.env.TEST2
  })

  test('reads .env and .env.defaults from the working directory', () => {
    process.chdir(fixtures)
    assert.deepEqual(config(), { parsed: { TEST: 'hello', TEST2: 'whatever' } })
    assert.equal(process.env.TEST, 'hello')
    assert.equal(process.env.TEST2, 'whatever')
  })

  test('supports another defaults file', () => {
    const result = config({ path: env, defaults: join(fixtures, '.env.defaults2') })
    assert.deepEqual(result, { parsed: { TEST: 'hello', TEST2: 'whatever2' } })
  })

  test('keeps variables already in the environment', () => {
    const processEnv = { TEST: 'from-shell' }
    config({ path: env, defaults, processEnv })
    assert.deepEqual(processEnv, { TEST: 'from-shell', TEST2: 'whatever' })
  })

  test('override lets .env win over the environment, and defaults never beat .env', () => {
    const processEnv = { TEST: 'from-shell', TEST2: 'from-shell' }
    config({ path: env, defaults, processEnv, override: true })
    assert.deepEqual(processEnv, { TEST: 'hello', TEST2: 'whatever' })
  })

  test('writes to processEnv instead of process.env when given', () => {
    const processEnv = {}
    config({ path: env, defaults, processEnv })
    assert.deepEqual(processEnv, { TEST: 'hello', TEST2: 'whatever' })
    assert.equal(process.env.TEST, undefined)
  })

  test('supports several env files', () => {
    const processEnv = {}
    config({ path: [join(fixtures, '.env.staging'), env], defaults, processEnv })
    assert.equal(processEnv.TEST, 'staging')
  })

  test('still applies defaults when .env is missing, and reports the error', () => {
    const processEnv = {}
    const result = config({ path: join(fixtures, 'missing.env'), defaults, processEnv })
    assert.deepEqual(processEnv, { TEST: 'first', TEST2: 'whatever' })
    assert.equal(result.error.code, 'ENOENT')
  })

  test('prints nothing by default', (t) => {
    const log = t.mock.method(console, 'log', () => {})
    const error = t.mock.method(console, 'error', () => {})
    config({ path: env, defaults, processEnv: {} })
    assert.equal(log.mock.callCount() + error.mock.callCount(), 0)
  })

  test('prints one line when quiet is false', (t) => {
    const error = t.mock.method(console, 'error', () => {})
    config({ path: env, defaults, processEnv: {}, quiet: false })
    assert.equal(error.mock.callCount(), 1)
  })
})
