export const environment = {
  production: false,
  enableLogging: true
};

export function log(...args: any[]) {
  if (environment.enableLogging) {
    console.log(...args);
  }
}