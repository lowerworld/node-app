import type { OxlintConfig } from "oxlint";

export default {
  options: { typeAware: true, typeCheck: true },
  plugins: ["eslint", "typescript", "unicorn", "oxc", "import", "node"],
  rules: {
    eqeqeq: "warn",
    "no-else-return": "warn",
    "no-restricted-imports": [
      "warn",
      { patterns: [{ group: ["./**", "../**"] }] },
    ],
    "object-shorthand": "warn",
    "sort-imports": ["warn", { ignoreDeclarationSort: true }],
    "typescript/consistent-indexed-object-style": "warn",
    "typescript/consistent-type-imports": "warn",
    "typescript/no-unnecessary-condition": "warn",
    "typescript/promise-function-async": [
      "warn",
      { checkArrowFunctions: false },
    ],
    "unicorn/no-useless-undefined": "warn",
    "unicorn/prefer-node-protocol": "warn",
    "import/consistent-type-specifier-style": "warn",
  },
} satisfies OxlintConfig;
