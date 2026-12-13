import {readFileSync} from 'node:fs'

const read = path => readFileSync(new URL(path, import.meta.url), 'utf8').trimEnd()
export const projectNotice = [read('NOTICE'), read('LICENSE')].join('\n\n')
const dependencies = ['three', 'lucide', 'assemblyscript']
export const notices = [
  projectNotice,
  'Third-party notices',
  ...dependencies.map(name => name + '\n' + read('node_modules/' + name + '/LICENSE'))
].join('\n\n')

if (notices.includes('-->') || notices.includes('*/')) {
  throw new Error('License text cannot be safely embedded in HTML or JS comments')
}
