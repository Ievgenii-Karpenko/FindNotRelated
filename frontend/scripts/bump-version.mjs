import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const scriptDirectory = path.dirname(fileURLToPath(import.meta.url))
const packagePath = path.join(scriptDirectory, '..', 'package.json')
const packageJson = JSON.parse(fs.readFileSync(packagePath, 'utf8'))
const versionParts = packageJson.version.split('.').map(Number)

if (versionParts.length !== 3 || versionParts.some(Number.isNaN)) {
  throw new Error(`Invalid package version: ${packageJson.version}`)
}

versionParts[2] += 1
packageJson.version = versionParts.join('.')
fs.writeFileSync(packagePath, `${JSON.stringify(packageJson, null, 2)}\n`)
console.log(`Version bumped to ${packageJson.version}`)
