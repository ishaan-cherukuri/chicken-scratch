import js from '@eslint/js'
import ts from 'typescript-eslint'

export default ts.config({ ignores: ['dist', 'tools'] }, js.configs.recommended, ts.configs.strict, {
  rules: { '@typescript-eslint/no-non-null-assertion': 'off' },
})
