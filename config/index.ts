/**
 * Configuration Index
 * @author Lucas Developer
 * @description Central export point for all configuration modules
 */

export * from './api-client';
export * from './constants';

/**
 * Re-exported configuration for easier access
 * @author Lucas Developer
 * @description Convenient re-exports of configuration modules
 */
export { apiClient } from './api-client';
export { API_BASE_URL, API_TIMEOUT, API_ENDPOINTS, HTTP_STATUS } from './constants';