import {writeFileSync} from 'node:fs'
import {template} from './model.js'
writeFileSync('studio/examples/mytank.json',JSON.stringify(template('mytank'),null,2))
