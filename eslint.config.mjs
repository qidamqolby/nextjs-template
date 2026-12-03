import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTypeScript from "eslint-config-next/typescript";
import prettier from "eslint-config-prettier/flat";

export default defineConfig([
  ...nextVitals,
  ...nextTypeScript,
  prettier,
  {
    rules: {
      "no-restricted-imports": [
        "error",
        {
          paths: [
            {
              name: "@mui/material",
              message:
                "Import components from their @mui/material/<Component> path.",
            },
            {
              name: "@mui/icons-material",
              message:
                "Import icons from their @mui/icons-material/<Icon> path.",
            },
            {
              name: "@mui/x-date-pickers",
              message:
                "Import pickers from their @mui/x-date-pickers/<Component> path.",
            },
            {
              name: "@mui/x-charts",
              message:
                "Import charts from their @mui/x-charts/<Component> path.",
            },
          ],
        },
      ],
    },
  },
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts"]),
]);
