import js from "@eslint/js";

export default [
  {
    ignores: ["apps/**", "packages/**", "node_modules/**", ".turbo/**"],
  },
  js.configs.recommended,
];
