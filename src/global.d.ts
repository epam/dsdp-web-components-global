// Global type declarations

interface EnvironmentVariables {
  apiUrl?: string;
}

// eslint-disable-next-line
declare var ENVIRONMENT_VARIABLES: EnvironmentVariables;

// Assets
declare module '*.woff2';
declare module '*.ttf';
declare module '*.png';
