import axios, { AxiosInstance, InternalAxiosRequestConfig, AxiosResponse } from 'axios';
import { API_BASE_URL, API_TIMEOUT } from './constants';

/**
 * API Client configuration and instance
 * @author Lucas Developer
 * @description Configures and exports a centralized Axios instance for API communication
 * with proper interceptors for request/response handling and error management
 */

/**
 * Creates and configures the main API client instance
 * @author Lucas Developer
 * @description Creates an Axios instance with base configuration, timeout, and headers
 * @returns {AxiosInstance} Configured Axios instance
 */
const createApiClient = (): AxiosInstance => {
    const client = axios.create({
        baseURL: API_BASE_URL,
        timeout: API_TIMEOUT,
        headers: {
            'Content-Type': 'application/json',
        },
    });

    // Add request interceptor for debugging and request processing
    client.interceptors.request.use(
        (config: InternalAxiosRequestConfig) => {
            console.log('API Request:', config.method?.toUpperCase(), config.url);
            return config;
        },
        (error) => {
            console.error('API Request Error:', error);
            return Promise.reject(error);
        }
    );

    // Add response interceptor for error handling and response processing
    client.interceptors.response.use(
        (response: AxiosResponse) => {
            return response;
        },
        (error) => {
            console.error('API Response Error:', error.response?.data || error.message);
            return Promise.reject(error);
        }
    );

    return client;
};

/**
 * Main API client instance
 * @author Lucas Developer
 * @description Centralized Axios instance for all API communications
 */
export const apiClient = createApiClient();

/**
 * API base URL constant
 * @author Lucas Developer
 * @description Base URL for all API endpoints
 */
export { API_BASE_URL };

export default apiClient;