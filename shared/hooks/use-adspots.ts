import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { adSpotsService } from '@/shared/services';
import { AdSpot, CreateAdSpotRequest, AdSpotFilters } from '@/shared/types/adspot';
import { toast } from 'sonner';

export const QUERY_KEYS = {
    adspots: ['adspots'] as const,
    adspot: (id: string) => ['adspots', id] as const,
    adspotsWithFilters: (filters: AdSpotFilters) => [
        'adspots',
        'filtered',
        {
            placement: (filters.placement as string) || 'all',
            status: (filters.status as string) || 'all',
            search: filters.search || null,
        }
    ] as const,
};

/**
 * Hook for fetching AdSpots with optional filtering
 * @author Lucas Gonzalez
 */
export function useAdSpots(filters: AdSpotFilters = {}) {
    return useQuery({
        queryKey: QUERY_KEYS.adspotsWithFilters(filters),
        queryFn: () => {
            console.log('Making API request with filters:', filters);
            return adSpotsService.listAdSpots(filters);
        },
        staleTime: 0,
        refetchOnWindowFocus: false,
        initialData: [],
    });
}

/**
 * Hook for fetching a single AdSpot by ID
 * @author Lucas Gonzalez
 */
export function useAdSpot(id: string) {
    return useQuery({
        queryKey: QUERY_KEYS.adspot(id),
        queryFn: () => adSpotsService.getAdSpot(id),
        enabled: !!id,
        staleTime: 60000,
        refetchOnWindowFocus: false,
    });
}

/**
 * Hook for creating a new AdSpot
 * @author Lucas Gonzalez
 */
export function useCreateAdSpot() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (data: CreateAdSpotRequest) => adSpotsService.createAdSpot(data),
        onSuccess: (newAdSpot: AdSpot) => {
            queryClient.invalidateQueries({ queryKey: QUERY_KEYS.adspots });
            toast.success('Ad spot created successfully!', {
                description: `"${newAdSpot.title}" has been created and is now active.`,
            });
        },
        onError: (error: unknown) => {
            const message = (error as { response?: { data?: { error?: string } }; message?: string })?.response?.data?.error || 
                           (error as { message?: string })?.message || 
                           'Failed to create ad spot';
            toast.error('Failed to create ad spot', {
                description: message,
            });
        },
    });
}

/**
 * Hook for deactivating an AdSpot with optimistic updates
 * @author Lucas Gonzalez
 */
export function useDeactivateAdSpot() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (id: string) => adSpotsService.deactivateAdSpot(id),
        onMutate: async (id) => {
            await queryClient.cancelQueries({ queryKey: QUERY_KEYS.adspots });

            const previousAdSpots = queryClient.getQueriesData({ queryKey: QUERY_KEYS.adspots });

            queryClient.setQueriesData(
                { queryKey: QUERY_KEYS.adspots },
                (old: AdSpot[] | undefined) => {
                    if (!old) return old;
                    return old.map((adspot) =>
                        adspot.id === id
                            ? { ...adspot, status: 'inactive' as const, deactivatedAt: new Date().toISOString() }
                            : adspot
                    );
                }
            );

            return { previousAdSpots };
        },
        onError: (error: unknown, id, context) => {
            if (context?.previousAdSpots) {
                context.previousAdSpots.forEach(([queryKey, data]) => {
                    queryClient.setQueryData(queryKey, data);
                });
            }

            const message = (error as { response?: { data?: { error?: string } }; message?: string })?.response?.data?.error || 
                           (error as { message?: string })?.message || 
                           'Failed to deactivate ad spot';
            toast.error('Failed to deactivate ad spot', {
                description: message,
            });
        },
        onSuccess: (deactivatedAdSpot: AdSpot) => {
            toast.success('Ad spot deactivated', {
                description: `"${deactivatedAdSpot.title}" has been deactivated.`,
            });
        },
        onSettled: () => {
            queryClient.invalidateQueries({ queryKey: QUERY_KEYS.adspots });
        },
    });
}