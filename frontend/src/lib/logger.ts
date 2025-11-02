// src/lib/logger.ts
const styles = {
  request: 'color: #007bff; font-weight: bold;',
  response: 'color: #28a745; font-weight: bold;',
  error: 'color: #dc3545; font-weight: bold;',
};

const logRequest = (config: any) => {
  console.log(`%c[API Request] -> ${config.method?.toUpperCase()} ${config.url}`, styles.request, config);
};

const logResponse = (response: any) => {
  console.log(`%c[API Response] <- ${response.config.method?.toUpperCase()} ${response.config.url}`, styles.response, response);
};

const logError = (error: any) => {
  console.log(`%c[API Error] FAILED ${error.config.method?.toUpperCase()} ${error.config.url}`, styles.error, error);
};

export { logRequest, logResponse, logError };