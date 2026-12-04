# Migration guide

## v7

v7 brings `require()` back: the package ships both CommonJS and ES module
builds. If you skipped v6 and are coming from v5 or earlier, most code works
unchanged.

### Requirements

- **Node.js 20 or later.** v5 supported Node 12, v6 supported Node 18.

### Breaking changes

**`override: true` no longer lets defaults win.** In v6 and earlier,
`.env.defaults` was applied after `.env` with the same options, so with
`override: true` a default could replace a value from `.env`. Now `.env` always
wins over `.env.defaults`:

```sh
# .env               .env.defaults
TEST=hello           TEST=first
```

```js
config({ override: true })
process.env.TEST // v6: 'first'   v7: 'hello'
```

**`config()` can return an `error`.** When `.env` or `.env.defaults` can't be
read (most often because it doesn't exist), the result includes the `error`
dotenv reported. The values from the other file are still applied, as before.

**dotenv 18.** dotenv-defaults now uses dotenv 18 to read files. If you relied
on parsing behaviour specific to dotenv 14 or 16, check
[dotenv's changelog](https://github.com/motdotla/dotenv/blob/master/CHANGELOG.md).

**Package layout.** Code is now in `dist/`. Import from `dotenv-defaults` and
`dotenv-defaults/config`, not from paths inside the package such as
`dotenv-defaults/src/index.js`.

### Fixes and additions

- `require('dotenv-defaults')`, `require('dotenv-defaults/config')` and
  `node -r dotenv-defaults/config` work again.
- `DOTENV_CONFIG_PATH` and the other `DOTENV_CONFIG_*` environment variables are
  honoured, plus a new `DOTENV_CONFIG_DEFAULTS`.
  ([#76](https://github.com/mrsteele/dotenv-defaults/issues/76))
- TypeScript resolves `dotenv-defaults/config` and `dotenv-defaults/config.js`,
  including TypeScript 6's check of side-effect imports.
  ([#75](https://github.com/mrsteele/dotenv-defaults/issues/75),
  [#79](https://github.com/mrsteele/dotenv-defaults/pull/79))
- All of dotenv's options pass through: `path` can be a list of files, and
  `quiet`, `processEnv` and `fast` work.
- No log lines by default. dotenv 17+ prints a line each time it loads a file;
  dotenv-defaults keeps that quiet unless you pass `debug: true` or
  `quiet: false`.

### Upgrading from v6

- ESM code keeps working as is.
- Replace `node --loader dotenv-defaults/config` with
  `node --import dotenv-defaults/config`.
- `ConfigOptions` now also includes dotenv's own option types, and `config()`
  returns `ConfigOutput` (`parsed` is always set).

### Upgrading from v5 or earlier

- `require()` code keeps working as is.
- Check the `override` change above.
- Check your Node.js version.

## v6

v6 moved to ES modules only and required Node.js 18. v7 replaces it; there's no
reason to stay on v6.

## Compatibility

| Version | Node.js | `require()` | `import` | TypeScript types |
| ------- | ------- | ----------- | -------- | ---------------- |
| 5.x     | ≥12     | ✅          | ✅ (via CommonJS interop) | ❌ |
| 6.x     | ≥18     | ❌          | ✅       | ✅ (partial)     |
| 7.x     | ≥20     | ✅          | ✅       | ✅               |
