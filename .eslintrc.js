module.exports = {
  root: true,
  env: {
    es6: true,
    node: true,
  },
  extends: [
    "eslint:recommended",
    "plugin:import/errors",
    "plugin:import/warnings",
    "plugin:import/typescript",
    "plugin:@typescript-eslint/recommended"
  ],
  parser: "@typescript-eslint/parser",
  parserOptions: {
    project: ["tsconfig.json", "tsconfig.dev.json"],
    sourceType: "module",
    extraFileExtensions: ['twig']
  },
  ignorePatterns: [
    "/lib/**/*", // Ignore built files.
    "src/templates/**/*",
    "src/assets/**/*"

  ],
  plugins: [
    "@typescript-eslint",
    "import",
  ],
  rules: {
    quotes: ["off"],
    "no-async-promise-executor": ["warn"],
    "no-irregular-whitespace": ["warn"],
    "@typescript-eslint/no-inferrable-types" : ["warn"],
    "@typescript-eslint/no-var-requires": ["warn"],
    "no-prototype-builtins": ["warn"],
    "@typescript-eslint/no-empty-interface": ["warn"]
  },
};
