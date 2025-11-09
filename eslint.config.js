export default [
  {
    files: ["*.js"],
    languageOptions: {
      ecmaVersion: 2024,
      sourceType: "module",
    },
    plugins: ["prettier"],
    extends: ["eslint:recommended", "plugin:prettier/recommended"],
    env: {
      node: true,
      jest: true,
    },
    rules: {
      "no-console": "warn",
      "prettier/prettier": ["error"],
    },
  },
];
