const { describe, test } = require('node:test')
const assert = require('node:assert/strict')
const { join } = require('node:path')

const fixtures = join(__dirname, 'fixtures')

describe('CommonJS require', () => {
  test('works the way v5 did', () => {
    const dotenvDefaults = require('dotenv-defaults')
    assert.equal(typeof dotenvDefaults.config, 'function')
    assert.equal(typeof dotenvDefaults.parse, 'function')

    const processEnv = {}
    dotenvDefaults.config({
      path: join(fixtures, '.env'),
      defaults: join(fixtures, '.env.defaults'),
      processEnv
    })
    assert.deepEqual(processEnv, { TEST: 'hello', TEST2: 'whatever' })
  })

  test('supports destructuring', () => {
    const { parse } = require('dotenv-defaults')
    assert.deepEqual(parse('A=1', 'B=2'), { A: '1', B: '2' })
  })
})
