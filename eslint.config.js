import js from '@eslint/js';
import globals from 'globals';
import react from 'eslint-plugin-react';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import eslintConfigPrettier from 'eslint-config-prettier';

export default [
  // 1. 무시할 파일 설정 (globalIgnores 대신 객체로 설정)
  { ignores: ['dist'] },

  // 2. JS 기본 권장 설정 적용
  js.configs.recommended,

  // 3. React 및 기타 설정
  {
    files: ['**/*.{js,jsx}'],
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
      parserOptions: {
        ecmaVersion: 'latest',
        ecmaFeatures: { jsx: true },
        sourceType: 'module',
      },
    },
    // 4. 플러그인 등록 (문자열이 아닌 '객체'로 등록해야 오류가 사라짐)
    plugins: {
      react,
      'react-hooks': reactHooks,
      'react-refresh': reactRefresh,
    },
    // 5. 규칙 설정 (extends 대신 규칙을 직접 spread 연산자로 가져옴)
    rules: {
      ...react.configs.recommended.rules, // React 권장 규칙
      ...reactHooks.configs.recommended.rules, // Hooks 권장 규칙

      // React Refresh 규칙 (Vite용)
      'react-refresh/only-export-components': [
        'warn',
        { allowConstantExport: true },
      ],

      // 사용자 정의 규칙
      'no-unused-vars': ['error', { varsIgnorePattern: '^[A-Z_]' }],
      'react/react-in-jsx-scope': 'off',
      'react/self-closing-comp': 'warn',
      'react/prop-types': 'off',
    },
    // 6. React 버전 자동 감지 설정 (필수)
    settings: {
      react: {
        version: 'detect',
      },
    },
  },

  // 7. Prettier 설정 (맨 마지막에 두어 충돌 방지)
  eslintConfigPrettier,
];
