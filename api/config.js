import { readFileSync } from 'node:fs'

// A secret comes from NAME_FILE (a file written by Vault Agent) or from NAME.
export function readSecret(name) {
  const file = process.env[`${name}_FILE`]
  const value = file ? readFileSync(file, 'utf8').trim() : process.env[name]
  if (!value) throw new Error(`Missing required secret: ${name}`)
  return value
}
