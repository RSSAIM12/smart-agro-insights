
"use client";

import type { PredictionData } from "@/lib/types";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { CheckCircle, XCircle, TrendingUp, Droplets, FlaskConical, Tractor, Leaf, ShieldAlert, Calendar, Wind, Sun } from 'lucide-react';
import { cn } from "@/lib/utils";

const SuitabilityCard = ({ suitability, correctiveActions }: { suitability: PredictionData['suitability'], correctiveActions: string[] }) => {
    const isSuitable = suitability === 'Suitable';
    return (
        <Card className={cn(
            isSuitable ? "bg-primary/10 border-primary/20" : "bg-destructive/10 border-destructive/20"
        )}>
            <CardHeader>
                <div className="flex items-center gap-4">
                    {isSuitable ? (
                        <CheckCircle className="h-10 w-10 text-primary" />
                    ) : (
                        <XCircle className="h-10 w-10 text-destructive" />
                    )}
                    <div>
                        <CardTitle className={cn(isSuitable ? "text-primary" : "text-destructive")}>
                            {isSuitable ? "Suitable (صالحة للزراعة)" : "Not Suitable (غير صالحة للزراعة)"}
                        </CardTitle>
                        <CardDescription className="pt-1">
                            {isSuitable ? "This crop is well-suited for the current conditions." : "This crop is not recommended under current conditions."}
                        </CardDescription>
                    </div>
                </div>
            </CardHeader>
            {correctiveActions.length > 0 && (
                <CardContent className="space-y-2">
                    <h4 className="font-semibold">Corrective Actions Required:</h4>
                    <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                        {correctiveActions.map((action, i) => <li key={i}>{action}</li>)}
                    </ul>
                </CardContent>
            )}
        </Card>
    );
};

const RecommendationsCard = ({ recommendations }: { recommendations: string[] }) => {
    const getIcon = (rec: string) => {
        if (rec.toLowerCase().includes('planting') || rec.toLowerCase().includes('semer')) return <Calendar className="h-5 w-5 text-primary"/>
        if (rec.toLowerCase().includes('irrigation') || rec.toLowerCase().includes('irriguer')) return <Tractor className="h-5 w-5 text-primary"/>
        if (rec.toLowerCase().includes('fertilizer') || rec.toLowerCase().includes('fertilisation')) return <FlaskConical className="h-5 w-5 text-primary"/>
        return <Leaf className="h-5 w-5 text-primary"/>
    }
    
    return (
        <Card className="shadow-lg">
            <CardHeader>
                <CardTitle>5️⃣ Recommendations</CardTitle>
                <CardDescription>Suggested actions to optimize your field's health and yield.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                {recommendations.map((rec, i) => (
                    <div key={i} className="flex items-start gap-4">
                        <div className="bg-primary/10 p-3 rounded-full mt-1">
                            {getIcon(rec)}
                        </div>
                        <div>
                            <p className="text-sm text-foreground">{rec}</p>
                        </div>
                    </div>
                ))}
            </CardContent>
        </Card>
    )
}

const CoreMetricsCard = ({ yieldCategory, weatherRisks }: { yieldCategory: string, weatherRisks: string[] }) => {
    const getRiskIcon = (risk: string) => {
        if (risk.toLowerCase().includes('temperature')) return <Sun className="h-4 w-4 text-accent-foreground" />
        if (risk.toLowerCase().includes('drought')) return <Droplets className="h-4 w-4 text-accent-foreground" />
        if (risk.toLowerCase().includes('wind')) return <Wind className="h-4 w-4 text-accent-foreground" />
        return <ShieldAlert className="h-4 w-4 text-accent-foreground" />
    }
    
    return (
        <Card className="shadow-lg">
             <CardHeader>
                <CardTitle>Core Metrics</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
                 <div className="flex items-start gap-4">
                    <div className="bg-primary/10 p-3 rounded-full">
                        <TrendingUp className="h-5 w-5 text-primary"/>
                    </div>
                    <div>
                        <h4 className="font-semibold">Expected Yield Category</h4>
                        <p className="text-lg font-bold text-primary">{yieldCategory}</p>
                    </div>
                </div>

                {weatherRisks.length > 0 && (
                    <div>
                        <h4 className="font-semibold mb-2 flex items-center gap-2"><ShieldAlert className="h-5 w-5 text-accent-foreground" /> Weather Risks</h4>
                        <div className="space-y-2">
                        {weatherRisks.map((risk, i) => (
                             <div key={i} className="flex items-center gap-2 text-sm text-accent-foreground/90 p-2 bg-accent/20 rounded-md">
                                 {getRiskIcon(risk)}
                                 <span>{risk}</span>
                             </div>
                        ))}
                        </div>
                    </div>
                )}
            </CardContent>
        </Card>
    );
}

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

  const { suitability, recommendations, yieldCategory, weatherRisks, correctiveActions } = predictionData;

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
       <SuitabilityCard suitability={suitability} correctiveActions={correctiveActions} />
       
       {suitability === 'Suitable' ? (
           <>
            <RecommendationsCard recommendations={recommendations} />
            <CoreMetricsCard yieldCategory={yieldCategory} weatherRisks={weatherRisks} />
           </>
       ) : (
            <Card className="shadow-lg">
                <CardHeader>
                     <CardTitle>Analysis Paused</CardTitle>
                     <CardDescription>Please address the corrective actions listed above before proceeding with detailed recommendations.</CardDescription>
                </CardHeader>
                <CardContent>
                    <p className="text-sm text-muted-foreground">Once conditions are suitable, we'll provide planting windows, irrigation needs, and more.</p>
                </CardContent>
            </Card>
       )}
    </div>
  );
};
