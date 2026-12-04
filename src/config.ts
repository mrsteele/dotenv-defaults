// Loads .env and .env.defaults as soon as it is imported or required:
//   import 'dotenv-defaults/config'
//   require('dotenv-defaults/config')
//   node --import dotenv-defaults/config app.js
//   node --require dotenv-defaults/config app.js
// Options can be set with DOTENV_CONFIG_* environment variables,
// for example DOTENV_CONFIG_PATH and DOTENV_CONFIG_DEFAULTS.
import { config } from './index.ts'

config()
