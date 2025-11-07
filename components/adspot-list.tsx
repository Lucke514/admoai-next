"use client";

import { useState, useEffect } from "react";
import { formatDistanceToNow } from "date-fns";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { useAdSpots, useDeactivateAdSpot } from "@/shared/hooks/use-adspots";
import { AdSpot, AdSpotFilters, AdSpotPlacement, AdSpotStatus } from "@/shared/types/adspot";
import { ExternalLink, Loader2, Pause, Play, Search, X } from "lucide-react";
import { cn } from "@/shared/lib/utils";

/**
 * Human-readable labels for placement types
 * @author Lucas Gonzalez
 */
const PLACEMENT_LABELS: Record<AdSpotPlacement, string> = {
    home_screen: "Home Screen",
    ride_summary: "Ride Summary",
    map_view: "Map View",
};

/**
 * Color classes for status badges
 * @author Lucas Gonzalez
 */
const STATUS_COLORS: Record<AdSpotStatus, string> = {
    active: "bg-green-100 text-green-800 hover:bg-green-200",
    inactive: "bg-gray-100 text-gray-800 hover:bg-gray-200",
};

interface AdSpotListProps {
    className?: string;
}

/**
 * Component for displaying and managing AdSpots list with filtering
 * @author Lucas Gonzalez
 */
export function AdSpotList({ className }: AdSpotListProps) {
    const [filters, setFilters] = useState<AdSpotFilters>({ status: "all", placement: "all" });
    const [searchTerm, setSearchTerm] = useState("");

    const { data: adspots, isLoading, error, refetch } = useAdSpots(filters);
    const deactivateAdSpot = useDeactivateAdSpot();

    // Debug: log when filters change
    useEffect(() => {
        console.log('Filters updated in component:', filters);
    }, [filters]);

    // Client-side search filtering
    const filteredAdSpots = (adspots || []).filter((adspot) => {
        if (!searchTerm) return true;
        return adspot.title.toLowerCase().includes(searchTerm.toLowerCase());
    });

    /**
     * Handles AdSpot deactivation
     * @author Lucas Gonzalez
     */
    const handleDeactivate = (adspot: AdSpot) => {
        if (adspot.status === "active") {
            deactivateAdSpot.mutate(adspot.id);
        }
    };

    /**
     * Handles filter changes and updates state
     * @author Lucas Gonzalez
     */
    const handleFilterChange = (key: keyof AdSpotFilters, value: string | undefined) => {
        console.log('Filter change:', key, '=', value);
        const newFilters = {
            ...filters,
            [key]: value === "all" ? "all" : value,
        };
        console.log('New filters:', newFilters);
        setFilters(newFilters);
    };

    /**
     * Clears all active filters and search
     * @author Lucas Gonzalez
     */
    const clearFilters = () => {
            setFilters({ status: "all", placement: "all" });
        setSearchTerm("");
    };

    const isFiltered = Object.values(filters).some(v => v !== undefined && v !== "all") || searchTerm !== "";

    if (error) {
        return (
            <Card className={className}>
                <CardContent className="pt-6">
                    <div className="text-center">
                        <p className="text-sm text-muted-foreground mb-4">
                            Failed to load ad spots. Please try again.
                        </p>
                        <Button onClick={() => refetch()} variant="outline">
                            Retry
                        </Button>
                    </div>
                </CardContent>
            </Card>
        );
    }

    return (
        <Card className={className}>
            <CardHeader>
                <div className="flex items-center justify-between">
                    <div>
                        <CardTitle className="flex items-center gap-2">
                            Ad Spots
                            {isLoading && <Loader2 className="h-4 w-4 animate-spin" />}
                        </CardTitle>
                        <CardDescription>
                            Manage your mobile advertisement placements
                        </CardDescription>
                    </div>
                    {isFiltered && (
                        <Button
                            variant="ghost"
                            size="sm"
                            onClick={clearFilters}
                            className="h-8 px-2"
                        >
                            <X className="h-4 w-4 mr-1" />
                            Clear filters
                        </Button>
                    )}
                </div>

                {/* Filters */}
                <div className="flex flex-col sm:flex-row gap-4 pt-4">
                    <div className="flex-1">
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                            <Input
                                placeholder="Search by title..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="pl-10"
                            />
                        </div>
                    </div>

                    <Select
                        value={(filters.placement as string) || "all"}
                        onValueChange={(value) => handleFilterChange("placement", value)}
                    >
                        <SelectTrigger className="w-[180px]">
                            <SelectValue placeholder="All placements" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">All placements</SelectItem>
                            <SelectItem value="home_screen">Home Screen</SelectItem>
                            <SelectItem value="ride_summary">Ride Summary</SelectItem>
                            <SelectItem value="map_view">Map View</SelectItem>
                        </SelectContent>
                    </Select>

                    <Select
                        value={filters.status || "all"}
                        onValueChange={(value) => handleFilterChange("status", value)}
                    >
                        <SelectTrigger className="w-[140px]">
                            <SelectValue placeholder="All statuses" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">All statuses</SelectItem>
                            <SelectItem value="active">Active</SelectItem>
                            <SelectItem value="inactive">Inactive</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
            </CardHeader>

            <CardContent>
                {filteredAdSpots.length === 0 && !isLoading ? (
                    <div className="text-center py-8">
                        <p className="text-sm text-muted-foreground">
                            {isFiltered ? "No ad spots match your filters." : "No ad spots found. Create your first one!"}
                        </p>
                    </div>
                ) : (
                    <div className="rounded-md border">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Title</TableHead>
                                    <TableHead>Placement</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead>Created</TableHead>
                                    <TableHead>TTL</TableHead>
                                    <TableHead className="text-right">Actions</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {filteredAdSpots.map((adspot) => (
                                    <TableRow key={adspot.id}>
                                        <TableCell className="font-medium">
                                            <div className="flex items-center gap-2">
                                                <span className="truncate max-w-[200px]">{adspot.title}</span>
                                                {adspot.imageUrl && (
                                                    <Button
                                                        variant="ghost"
                                                        size="sm"
                                                        className="h-6 w-6 p-0"
                                                        asChild
                                                    >
                                                        <a
                                                            href={adspot.imageUrl}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            title="View image"
                                                        >
                                                            <ExternalLink className="h-3 w-3" />
                                                        </a>
                                                    </Button>
                                                )}
                                            </div>
                                        </TableCell>
                                        <TableCell>
                                            <Badge variant="outline">
                                                {PLACEMENT_LABELS[adspot.placement]}
                                            </Badge>
                                        </TableCell>
                                        <TableCell>
                                            <Badge
                                                variant="secondary"
                                                className={cn(STATUS_COLORS[adspot.status])}
                                            >
                                                <div className="flex items-center gap-1">
                                                    {adspot.status === "active" ? (
                                                        <Play className="h-3 w-3" />
                                                    ) : (
                                                        <Pause className="h-3 w-3" />
                                                    )}
                                                    {adspot.status}
                                                </div>
                                            </Badge>
                                        </TableCell>
                                        <TableCell className="text-sm text-muted-foreground">
                                            {formatDistanceToNow(new Date(adspot.createdAt), { addSuffix: true })}
                                        </TableCell>
                                        <TableCell className="text-sm">
                                            {adspot.ttlMinutes ? (
                                                <span className="text-muted-foreground">
                                                    {adspot.ttlMinutes}m
                                                </span>
                                            ) : (
                                                <span className="text-muted-foreground">No expiry</span>
                                            )}
                                        </TableCell>
                                        <TableCell className="text-right">
                                            {adspot.status === "active" && filters.status !== "inactive" && (
                                                <Button
                                                    variant="outline"
                                                    size="sm"
                                                    onClick={() => handleDeactivate(adspot)}
                                                    disabled={deactivateAdSpot.isPending}
                                                    className="h-8"
                                                >
                                                    {deactivateAdSpot.isPending ? (
                                                        <Loader2 className="h-3 w-3 animate-spin" />
                                                    ) : (
                                                        <>
                                                            <Pause className="h-3 w-3 mr-1" />
                                                            Deactivate
                                                        </>
                                                    )}
                                                </Button>
                                            )}
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </div>
                )}
            </CardContent>
        </Card>
    );
}