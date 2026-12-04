# dotenv-defaults

[dotenv](https://www.npmjs.com/package/dotenv), but with defaults.

[![npm](https://img.shields.io/npm/v/dotenv-defaults.svg)](https://www.npmjs.com/package/dotenv-defaults)
[![Main](https://github.com/mrsteele/dotenv-defaults/actions/workflows/main.yml/badge.svg)](https://github.com/mrsteele/dotenv-defaults/actions/workflows/main.yml)

Commit a `.env.defaults` file with safe default values, and keep a `.env` file
that is not committed for the values that are local or secret. Anything missing
from `.env` falls back to `.env.defaults`.

## Installation

```sh
npm install dotenv-defaults
```

Node.js 20 or later. Works with both `import` and `require()`, and ships its
own TypeScript types.

## Usage

```sh
# .env.defaults, safe to commit
HOST=website.com
EMAIL=test@email.com
```

```sh
# .env, DO NOT COMMIT
HOST=mrsteele.dev
```

```js
// ES modules
import 'dotenv-defaults/config'

// CommonJS
require('dotenv-defaults/config')

console.log(process.env.HOST) // mrsteele.dev
console.log(process.env.EMAIL) // test@email.com
```

Or call `config()` yourself to pass options:

```js
import { config } from 'dotenv-defaults'
// const { config } = require('dotenv-defaults')

config({
  path: '.env', // the default
  defaults: '.env.defaults' // the default
})
```

### Preloading from the command line

```sh
node --import dotenv-defaults/config app.js   # ES modules
node --require dotenv-defaults/config app.js  # CommonJS
```

Install `dotenv-defaults` in the same project as the script.

## Order of precedence

From highest to lowest:

1. Variables already set in the environment (unless `override: true`)
2. Values from `.env`
3. Values from `.env.defaults`

With `override: true`, `.env` replaces variables already in the environment,
and `.env.defaults` fills in the rest. Defaults never replace a value from
`.env`.

## Options

`config()` takes all of [dotenv's options](https://github.com/motdotla/dotenv#options)
(`path`, `encoding`, `debug`, `override`, `quiet`, `processEnv`, …), plus:

| Option     | Default           | Description                                         |
| ---------- | ----------------- | --------------------------------------------------- |
| `defaults` | `'.env.defaults'` | Path to the defaults file. Accepts a string or URL. |

`path` can be a list of files, as in dotenv.

`config()` returns `{ parsed, error }`. `parsed` holds the merged values.
`error` is set if either file could not be read. A missing file is not fatal:
the other file is still applied.

dotenv-defaults prints nothing unless you pass `debug: true` or `quiet: false`.

### Environment variables

When you preload `dotenv-defaults/config`, you can set options with environment
variables, as with dotenv:

```sh
DOTENV_CONFIG_PATH=.env.test DOTENV_CONFIG_DEFAULTS=.env.test.defaults \
  node --import dotenv-defaults/config app.js
```

Supported: `DOTENV_CONFIG_PATH`, `DOTENV_CONFIG_DEFAULTS`,
`DOTENV_CONFIG_ENCODING`, `DOTENV_CONFIG_OVERRIDE`, `DOTENV_CONFIG_DEBUG`,
`DOTENV_CONFIG_QUIET`. Options passed to `config()` take priority over these.

## Parsing without loading

```js
import { parse } from 'dotenv-defaults'

parse('HOST=mrsteele.dev', 'HOST=website.com\nEMAIL=test@email.com')
// { HOST: 'mrsteele.dev', EMAIL: 'test@email.com' }
```

## TypeScript

```ts
import { config, type ConfigOptions } from 'dotenv-defaults'

const options: ConfigOptions = { defaults: './config/.env.defaults' }
config(options)
```

Side-effect imports (`import 'dotenv-defaults/config'`) have types too, so
TypeScript 6's resolution check passes.

## Upgrading

See [MIGRATION.md](MIGRATION.md).

## License

MIT
