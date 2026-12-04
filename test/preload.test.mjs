import { describe, test } from 'node:test'
import assert from 'node:assert/strict'
import { runNode } from './helpers.mjs'

const expected = { TEST: 'hello', TEST2: 'whatever' }

describe('dotenv-defaults/config', () => {
  test('node --import dotenv-defaults/config', () => {
    assert.deepEqual(runNode(['--import', 'dotenv-defaults/config']), expected)
  })

  test('node --require dotenv-defaults/config', () => {
    assert.deepEqual(runNode(['--require', 'dotenv-defaults/config']), expected)
  })

  test('node -r dotenv-defaults/config.js', () => {
    assert.deepEqual(runNode(['-r', 'dotenv-defaults/config.js']), expected)
  })

  test('honours DOTENV_CONFIG_PATH', () => {
    const result = runNode(['--import', 'dotenv-defaults/config'], { DOTENV_CONFIG_PATH: '.env.staging' })
    assert.deepEqual(result, { TEST: 'staging', TEST2: 'whatever' })
  })

  test('honours DOTENV_CONFIG_DEFAULTS', () => {
    const result = runNode(['--require', 'dotenv-defaults/config'], { DOTENV_CONFIG_DEFAULTS: '.env.defaults2' })
    assert.deepEqual(result, { TEST: 'hello', TEST2: 'whatever2' })
  })

  test('keeps variables already set in the shell', () => {
    const result = runNode(['--import', 'dotenv-defaults/config'], { TEST: 'from-shell' })
    assert.deepEqual(result, { TEST: 'from-shell', TEST2: 'whatever' })
  })

  test('honours DOTENV_CONFIG_OVERRIDE', () => {
    const result = runNode(['--import', 'dotenv-defaults/config'], { TEST: 'from-shell', DOTENV_CONFIG_OVERRIDE: 'true' })
    assert.deepEqual(result, expected)
  })
})
