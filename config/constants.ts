/**
 * API Configuration Constants
 * @author Lucas Developer
 * @description Central configuration file for API-related constants and endpoints
 */

/**
 * API Base URL
 * @author Lucas Developer
 * @description Base URL for the API, configurable via environment variables
 */
export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080/api/v1';

/**
 * API Request Timeout
 * @author Lucas Developer
 * @description Default timeout for API requests in milliseconds
 */
export const API_TIMEOUT = 10000;

/**
 * API Endpoints
 * @author Lucas Developer
 * @description Object containing all API endpoint paths
 */
export const API_ENDPOINTS = {
    ADSPOTS: '/adspots',
    HEALTH: '/health',
} as const;

/**
 * HTTP Status Codes
 * @author Lucas Developer
 * @description Common HTTP status codes used in the application
 */
export const HTTP_STATUS = {
    OK: 200,
    CREATED: 201,
    BAD_REQUEST: 400,
    UNAUTHORIZED: 401,
    FORBIDDEN: 403,
    NOT_FOUND: 404,
    INTERNAL_SERVER_ERROR: 500,
} as const;