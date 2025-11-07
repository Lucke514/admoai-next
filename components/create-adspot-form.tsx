"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import {
    Form,
    FormControl,
    FormDescription,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useCreateAdSpot } from "@/shared/hooks/use-adspots";
import { CreateAdSpotRequest, AdSpotPlacement } from "@/shared/types/adspot";
import { Loader2, Plus } from "lucide-react";

/**
 * Zod schema for AdSpot form validation
 * @author Lucas Gonzalez
 */
const adSpotSchema = z.object({
    title: z.string().min(1, "Title is required").max(100, "Title must be less than 100 characters"),
    imageUrl: z.string().url("Please enter a valid URL"),
    placement: z.enum(["home_screen", "ride_summary", "map_view"] as const, {
        message: "Please select a placement",
    }),
    ttlMinutes: z.string().optional(),
});

type AdSpotFormValues = z.infer<typeof adSpotSchema>;

/**
 * Available placement options with descriptions
 * @author Lucas Gonzalez
 */
const placementOptions: { value: AdSpotPlacement; label: string; description: string }[] = [
    {
        value: "home_screen",
        label: "Home Screen",
        description: "Displayed on the main app screen",
    },
    {
        value: "ride_summary",
        label: "Ride Summary",
        description: "Shown after ride completion",
    },
    {
        value: "map_view",
        label: "Map View", 
        description: "Overlaid on the map interface",
    },
];

interface CreateAdSpotFormProps {
    onSuccess?: () => void;
}

/**
 * Form component for creating new AdSpots
 * @author Lucas Gonzalez
 */
export function CreateAdSpotForm({ onSuccess }: CreateAdSpotFormProps) {
    const createAdSpot = useCreateAdSpot();

    const form = useForm<AdSpotFormValues>({
        resolver: zodResolver(adSpotSchema),
        defaultValues: {
            title: "",
            imageUrl: "",
            placement: undefined,
            ttlMinutes: "",
        },
    });

    /**
     * Handles form submission and AdSpot creation
     * @author Lucas Gonzalez
     */
    async function onSubmit(values: AdSpotFormValues) {
        try {
            const payload: CreateAdSpotRequest = {
                title: values.title,
                imageUrl: values.imageUrl,
                placement: values.placement,
                ttlMinutes: values.ttlMinutes && values.ttlMinutes !== "" ? Number(values.ttlMinutes) : undefined,
            };

            await createAdSpot.mutateAsync(payload);
            form.reset();
            onSuccess?.();
        } catch (error) {
            // Error handling is done in the hook
            console.error("Form submission error:", error);
        }
    }

    return (
        <Card className="w-full max-w-2xl mx-auto">
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <Plus className="h-5 w-5" />
                    Create New Ad Spot
                </CardTitle>
                <CardDescription>
                    Create a new advertisement spot for mobile placements. Set an optional TTL for automatic expiration.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                        <FormField
                            control={form.control}
                            name="title"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Title</FormLabel>
                                    <FormControl>
                                        <Input 
                                            placeholder="Summer Sale Campaign" 
                                            {...field} 
                                            disabled={createAdSpot.isPending}
                                        />
                                    </FormControl>
                                    <FormDescription>
                                        A descriptive title for your advertisement spot.
                                    </FormDescription>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <FormField
                            control={form.control}
                            name="imageUrl"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Image URL</FormLabel>
                                    <FormControl>
                                        <Input 
                                            placeholder="https://example.com/image.jpg" 
                                            type="url"
                                            {...field} 
                                            disabled={createAdSpot.isPending}
                                        />
                                    </FormControl>
                                    <FormDescription>
                                        Direct link to the advertisement image.
                                    </FormDescription>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <FormField
                            control={form.control}
                            name="placement"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Placement</FormLabel>
                                    <Select 
                                        onValueChange={field.onChange} 
                                        defaultValue={field.value}
                                        disabled={createAdSpot.isPending}
                                    >
                                        <FormControl>
                                            <SelectTrigger>
                                                <SelectValue placeholder="Select a placement location" />
                                            </SelectTrigger>
                                        </FormControl>
                                        <SelectContent>
                                            {placementOptions.map((option) => (
                                                <SelectItem key={option.value} value={option.value}>
                                                    <div>
                                                        <div className="font-medium">{option.label}</div>
                                                        <div className="text-sm text-muted-foreground">{option.description}</div>
                                                    </div>
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                    <FormDescription>
                                        Where this advertisement will be displayed in the mobile app.
                                    </FormDescription>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <FormField
                            control={form.control}
                            name="ttlMinutes"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>TTL (Time To Live) - Optional</FormLabel>
                                    <FormControl>
                                        <Input 
                                            placeholder="60" 
                                            type="number"
                                            min="1"
                                            max="10080"
                                            {...field} 
                                            disabled={createAdSpot.isPending}
                                        />
                                    </FormControl>
                                    <FormDescription>
                                        Auto-expire the ad after this many minutes. Leave empty for no expiration. Max: 7 days (10080 minutes).
                                    </FormDescription>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <Button 
                            type="submit" 
                            className="w-full" 
                            disabled={createAdSpot.isPending}
                        >
                            {createAdSpot.isPending ? (
                                <>
                                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                    Creating...
                                </>
                            ) : (
                                <>
                                    <Plus className="mr-2 h-4 w-4" />
                                    Create Ad Spot
                                </>
                            )}
                        </Button>
                    </form>
                </Form>
            </CardContent>
        </Card>
    );
}