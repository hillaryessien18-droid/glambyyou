import nextEslintConfig from "eslint-config-next";

const eslintConfig = [
  ...nextEslintConfig,
  {
    rules: {
      // Newer React hooks rule. Existing pages load data with setState inside
      // effects; keep it visible as a warning while they are refactored.
      "react-hooks/set-state-in-effect": "warn",
    },
  },
];

export default eslintConfig;
