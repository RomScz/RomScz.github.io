/**
 * Runs Vitest from the project folder's real path.
 * VS Code opens Windows terminals in "c:\..." rather than "C:\...". Vitest then
 * loads itself twice, once per spelling, and every test file fails to start.
 */
import { spawnSync } from 'node:child_process'
import { realpathSync } from 'node:fs'

const args = process.argv.length > 2 ? process.argv.slice(2) : ['run']
const { status } = spawnSync(process.execPath, ['node_modules/vitest/vitest.mjs', ...args], {
  cwd: realpathSync.native('.'),
  stdio: 'inherit',
})
process.exit(status ?? 1)
