import { testEnv } from "./test-env";

export const waitForTime = (timeout: number = testEnv.TIMEOUT) => {
  return new Promise((resolve) => setTimeout(resolve, timeout));
};
