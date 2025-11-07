"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AdSpotList } from "@/components/adspot-list";
import { CreateAdSpotForm } from "@/components/create-adspot-form";

export default function Home() {
    return (
        <main className="min-h-screen bg-linear-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
            <div className="container mx-auto px-4 py-8">
                <div className="text-center mb-8">
                    <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
                        AdMoai
                    </h1>
                    <p className="text-lg text-gray-600 dark:text-gray-300">
                        Mobile Ad Spot Management Platform
                    </p>
                </div>

                <Tabs defaultValue="list" className="w-full">
                    <div className="flex justify-center mb-8">
                        <TabsList className="grid w-full max-w-[400px] grid-cols-2">
                            <TabsTrigger value="list">Ad Spots</TabsTrigger>
                            <TabsTrigger value="create">Create New</TabsTrigger>
                        </TabsList>
                    </div>

                    <TabsContent value="list" className="space-y-4">
                        <AdSpotList />
                    </TabsContent>

                    <TabsContent value="create" className="space-y-4">
                        <CreateAdSpotForm />
                    </TabsContent>
                </Tabs>
            </div>
        </main>
    );
}
