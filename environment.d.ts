declare global {
    namespace NodeJS {
      interface ProcessEnv {
        BASE_URL: string;
        // Add other environment variables as needed
        [key: string]: string | undefined;
      }
    }
  }
  
  // This export is necessary to make this a module
  export {};