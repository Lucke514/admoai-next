export type AdSpotPlacement = "home_screen" | "ride_summary" | "map_view";
export type AdSpotStatus = "active" | "inactive";

export interface AdSpot {
    id: string;
    title: string;
    imageUrl: string;
    placement: AdSpotPlacement;
    status: AdSpotStatus;
    createdAt: string;
    deactivatedAt?: string;
    ttlMinutes?: number;
}

export interface CreateAdSpotRequest {
    title: string;
    imageUrl: string;
    placement: AdSpotPlacement;
    ttlMinutes?: number;
}

export interface AdSpotFilters {
    placement?: AdSpotPlacement | 'all';
    status?: AdSpotStatus | 'all';
    search?: string;
}

export interface ApiResponse<T> {
    data?: T;
    error?: string;
    message?: string;
}

export interface AdSpotListResponse {
    adspots: AdSpot[];
    total: number;
}