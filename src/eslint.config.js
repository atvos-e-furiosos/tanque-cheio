import js from "@eslint/js";

export default [
  js.configs.recommended,
  {
    files: ["src/**/*.{js,jsx,mjs,cjs}"],
    rules: {
      complexity: ["warn", 5],
    },
  },
];