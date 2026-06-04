import dotenv from "dotenv";
dotenv.config();
import { format } from "date-fns";

const fileName = format(new Date(), "yyyy-MM-dd-HH-mm");
process.env.JEST_HTML_REPORTER_FILE_NAME = `${fileName}.html`;

import type { Config } from "jest";

const config: Config = {
  moduleDirectories: ["node_modules", "src"],
  testEnvironment: "node",
  transform: {
    "^.+\\.tsx?$": ["ts-jest", {}],
  },
  moduleNameMapper: {
    "^@/(.*)$": "<rootDir>/src/$1", // Optional: Alias configuration (if using path mappings)
  },
  transformIgnorePatterns: ["<rootDir>/node_modules/"],
  testTimeout: 1000 * 60 * 5, // 5 minutes
  reporters: [
    "default",
    [
      "./node_modules/jest-html-reporters",
      {
        pageTitle: "Test Report",
        publicPath: `./reports`,
        filename: `${fileName}.html`,
        includeConsoleLog: true,
        inlineSource: true,
      },
    ],
  ],
  globalTeardown: './src/utils/globalTeardown.ts',
};

export default config;
