import { apiClient } from '@/config/api-client';
import { API_ENDPOINTS } from '@/config/constants';
import { AdSpot, CreateAdSpotRequest, AdSpotFilters } from '@/shared/types/adspot';

/**
 * Creates a new AdSpot
 * @author Lucas Gonzalez
 */
export const createAdSpot = async (data: CreateAdSpotRequest): Promise<AdSpot> => {
    const response = await apiClient.post<AdSpot>(API_ENDPOINTS.ADSPOTS, data);
    return response.data;
};

/**
 * Retrieves a specific AdSpot by ID
 * @author Lucas Gonzalez
 */
export const getAdSpot = async (id: string): Promise<AdSpot> => {
    const response = await apiClient.get<AdSpot>(`${API_ENDPOINTS.ADSPOTS}/${id}`);
    return response.data;
};

/**
 * Retrieves AdSpots with optional filtering
 * @author Lucas Gonzalez
 */
export const listAdSpots = async (filters: AdSpotFilters = {}): Promise<AdSpot[]> => {
    const params = new URLSearchParams();
    
    const placement = (filters.placement as string) || 'all';
    params.append('placement', placement);

    const status = (filters.status as string) || 'all';
    params.append('status', status);

    const url = `${API_ENDPOINTS.ADSPOTS}?${params.toString()}`;
    console.log('API Request URL:', `${apiClient.defaults.baseURL}${url}`);
    console.log('Filters being sent:', filters);
    
    const response = await apiClient.get<AdSpot[]>(url);
    return Array.isArray(response.data) ? response.data : [];
};

/**
 * Deactivates an AdSpot
 * @author Lucas Gonzalez
 */
export const deactivateAdSpot = async (id: string): Promise<AdSpot> => {
    const response = await apiClient.post<AdSpot>(`${API_ENDPOINTS.ADSPOTS}/${id}/deactivate`);
    return response.data;
};

/**
 * Checks API health status
 * @author Lucas Gonzalez
 */
export const healthCheck = async (): Promise<{ status: string }> => {
    const response = await apiClient.get(API_ENDPOINTS.HEALTH);
    return response.data;
};

export const adSpotsService = {
    createAdSpot,
    getAdSpot,
    listAdSpots,
    deactivateAdSpot,
    healthCheck,
};