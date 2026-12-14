import Ajv from 'ajv/dist/2020.js'
import {projectSchema} from './schema.js'
// The distribution embeds the precompiled validator, so no runtime code generation is needed.
export const compiler=new Ajv({allErrors:true,strictRequired:false,ownProperties:true,code:{source:true,esm:true}})
export default compiler.compile(projectSchema)
