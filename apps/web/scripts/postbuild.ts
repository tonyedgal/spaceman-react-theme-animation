import { copyFileSync, existsSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const client = join(
  dirname(fileURLToPath(import.meta.url)),
  '..',
  'dist',
  'client',
)

const notFound = join(client, '404', 'index.html')

if (!existsSync(notFound)) {
  throw new Error('postbuild: the prerendered 404 page is missing')
}

if (!existsSync(join(client, 'index.html'))) {
  throw new Error('postbuild: the prerendered home page is missing')
}

copyFileSync(notFound, join(client, '404.html'))

process.stdout.write('postbuild: wrote 404.html\n')
