import { greet, VERSION } from '@norn/core'

const args = process.argv.slice(2)
const name = args[0] || 'World'

console.log(`@norn/cli v${VERSION}`)
console.log(greet(name))
