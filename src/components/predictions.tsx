"use client";

import type { PredictionData } from "@/lib/types";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { TrendingUp, Droplets, FlaskConical, Tractor, Leaf } from 'lucide-react';
import { cn } from "@/lib/utils";

const stressInfo = {
    Low: { className: 'text-primary', iconColor: 'text-primary', cardClass: 'bg-primary/5' },
    Medium: { className: 'text-accent-foreground', iconColor: 'text-accent-foreground', cardClass: 'bg-accent/20 border-accent/50'},
    High: { className: 'text-destructive', iconColor: 'text-destructive', cardClass: 'bg-destructive/10' }
};

export const Predictions = ({ predictionData }: { predictionData: PredictionData | null }) => {
    if (!predictionData) {
        return (
            <Card className="shadow-lg">
                <CardHeader>
                    <CardTitle>AI-Powered Insights & Recommendations</CardTitle>
                    <CardDescription>Enter your field data to get started.</CardDescription>
                </CardHeader>
                <CardContent className="h-96 flex items-center justify-center">
                    <div className="text-center text-muted-foreground animate-pulse">
                        <Leaf className="mx-auto h-12 w-12" />
                        <p className="mt-4 font-medium">Your field analysis will appear here.</p>
                    </div>
                </CardContent>
            </Card>
        )
    }

  const { expectedYield, waterStress, fertilization, irrigation } = predictionData;

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
        <Card className="shadow-lg overflow-hidden">
            <CardHeader>
                <CardTitle>Core Predictions</CardTitle>
                <CardDescription>Key metrics based on your field's data.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="grid gap-4 sm:grid-cols-2">
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Expected Yield</CardTitle>
                            <TrendingUp className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{expectedYield}</div>
                            <p className="text-xs text-muted-foreground">tons per hectare</p>
                        </CardContent>
                    </Card>
                    <Card className={cn(stressInfo[waterStress].cardClass)}>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Water Stress</CardTitle>
                            <Droplets className={cn("h-4 w-4", stressInfo[waterStress].iconColor)} />
                        </CardHeader>
                        <CardContent>
                            <div className={cn("text-2xl font-bold", stressInfo[waterStress].className)}>{waterStress}</div>
                            <p className={cn("text-xs", stressInfo[waterStress].className, "opacity-70")}>Plant water stress level</p>
                        </CardContent>
                    </Card>
                </div>
            </CardContent>
        </Card>

        <Card className="shadow-lg">
            <CardHeader>
                <CardTitle>Actionable Recommendations</CardTitle>
                <CardDescription>Suggested actions to optimize your field's health and yield.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                 <div className="flex items-start gap-4">
                    <div className="bg-primary/10 p-3 rounded-full mt-1">
                        <Tractor className="h-5 w-5 text-primary"/>
                    </div>
                    <div>
                        <h4 className="font-semibold">Irrigation</h4>
                        <p className="text-sm text-muted-foreground">{irrigation}</p>
                    </div>
                </div>
                 <div className="flex items-start gap-4">
                    <div className="bg-primary/10 p-3 rounded-full mt-1">
                        <FlaskConical className="h-5 w-5 text-primary"/>
                    </div>
                    <div>
                        <h4 className="font-semibold">Fertilization</h4>
                        <p className="text-sm text-muted-foreground">{fertilization}</p>
                    </div>
                </div>
            </CardContent>
        </Card>
    </div>
  );
};
