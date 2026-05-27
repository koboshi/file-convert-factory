import nextPlugin from "@next/eslint-plugin-next"
import tseslint from "typescript-eslint"
import eslintPluginPrettierRecommended from "eslint-plugin-prettier/recommended"
import { globalIgnores } from "eslint/config"

export default [
  globalIgnores([
    ".next/**",
    "out/**",
    "build/**",
    ".open-next/**",
    "next-env.d.ts",
  ]),
  ...tseslint.configs.recommended,
  nextPlugin.configs.recommended,
  nextPlugin.configs["core-web-vitals"],
  {
    rules: {
      "react/react-in-jsx-scope": "off",
    },
  },
  eslintPluginPrettierRecommended,
]
