
"use client";

import type { PredictionData } from "@/lib/types";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { CheckCircle, XCircle, TrendingUp, Droplets, FlaskConical, Tractor, Leaf, ShieldAlert, Calendar, Wind, Sun } from 'lucide-react';
import { cn } from "@/lib/utils";
import { useLanguage } from "@/context/language-context";

const SuitabilityCard = ({ suitability, correctiveActions }: { suitability: PredictionData['suitability'], correctiveActions: string[] }) => {
    const { t, language } = useLanguage();
    const isSuitable = suitability === 'Suitable';
    const suitableText = language === 'ar' ? '(صالحة للزراعة)' : '(Suitable)';
    const notSuitableText = language === 'ar' ? '(غير صالحة للزراعة)' : '(Not Suitable)';
    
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
                        <CardTitle className={cn("flex items-center gap-2", isSuitable ? "text-primary" : "text-destructive")}>
                           <span>{isSuitable ? t('suitable') : t('notSuitable')}</span>
                           <span className="text-base font-normal">{isSuitable ? suitableText : notSuitableText}</span>
                        </CardTitle>
                        <CardDescription className="pt-1">
                            {isSuitable ? t('suitableDescription') : t('notSuitableDescription')}
                        </CardDescription>
                    </div>
                </div>
            </CardHeader>
            {correctiveActions.length > 0 && (
                <CardContent className="space-y-2">
                    <h4 className="font-semibold">{t('correctiveActions')}</h4>
                    <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                        {correctiveActions.map((action, i) => <li key={i}>{action}</li>)}
                    </ul>
                </CardContent>
            )}
        </Card>
    );
};

const RecommendationsCard = ({ recommendations }: { recommendations: string[] }) => {
    const { t } = useLanguage();
    const getIcon = (rec: string) => {
        if (rec.toLowerCase().includes('planting') || rec.toLowerCase().includes('semer')) return <Calendar className="h-5 w-5 text-primary"/>
        if (rec.toLowerCase().includes('irrigation') || rec.toLowerCase().includes('irriguer')) return <Tractor className="h-5 w-5 text-primary"/>
        if (rec.toLowerCase().includes('fertilizer') || rec.toLowerCase().includes('fertilisation')) return <FlaskConical className="h-5 w-5 text-primary"/>
        return <Leaf className="h-5 w-5 text-primary"/>
    }
    
    return (
        <Card className="shadow-lg">
            <CardHeader>
                <CardTitle>{t('recommendationsTitle')}</CardTitle>
                <CardDescription>{t('recommendationsDescription')}</CardDescription>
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
    const { t } = useLanguage();
    const getRiskIcon = (risk: string) => {
        if (risk.toLowerCase().includes('temperature')) return <Sun className="h-4 w-4 text-accent-foreground" />
        if (risk.toLowerCase().includes('drought')) return <Droplets className="h-4 w-4 text-accent-foreground" />
        if (risk.toLowerCase().includes('wind')) return <Wind className="h-4 w-4 text-accent-foreground" />
        return <ShieldAlert className="h-4 w-4 text-accent-foreground" />
    }
    
    return (
        <Card className="shadow-lg">
             <CardHeader>
                <CardTitle>{t('coreMetricsTitle')}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
                 <div className="flex items-start gap-4">
                    <div className="bg-primary/10 p-3 rounded-full">
                        <TrendingUp className="h-5 w-5 text-primary"/>
                    </div>
                    <div>
                        <h4 className="font-semibold">{t('expectedYieldCategory')}</h4>
                        <p className="text-lg font-bold text-primary">{yieldCategory}</p>
                    </div>
                </div>

                {weatherRisks.length > 0 && (
                    <div>
                        <h4 className="font-semibold mb-2 flex items-center gap-2"><ShieldAlert className="h-5 w-5 text-accent-foreground" /> {t('weatherRisksTitle')}</h4>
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
    const { t } = useLanguage();
    if (!predictionData) {
        return (
            <Card className="shadow-lg">
                <CardHeader>
                    <CardTitle>{t('insightsAndRecommendations')}</CardTitle>
                    <CardDescription>{t('enterFieldData')}</CardDescription>
                </CardHeader>
                <CardContent className="h-96 flex items-center justify-center">
                    <div className="text-center text-muted-foreground animate-pulse">
                        <Leaf className="mx-auto h-12 w-12" />
                        <p className="mt-4 font-medium">{t('analysisAppearHere')}</p>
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
                     <CardTitle>{t('analysisPausedTitle')}</CardTitle>
                     <CardDescription>{t('analysisPausedDescription')}</CardDescription>
                </CardHeader>
                <CardContent>
                    <p className="text-sm text-muted-foreground">{t('analysisPausedContent')}</p>
                </CardContent>
            </Card>
       )}
    </div>
  );
};
