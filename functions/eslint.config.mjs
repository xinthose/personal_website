import js from "@eslint/js";
import {defineConfig} from "eslint/config";
import prettier from "eslint-config-prettier/flat";
import tseslint from "typescript-eslint";

export default defineConfig(
  {ignores: ["lib/**"]},
  {
    files: ["src/**/*.ts"],
    extends: [js.configs.recommended, tseslint.configs.recommended, prettier],
    rules: {
      "object-curly-spacing": ["error", "never"],
    },
  },
);
