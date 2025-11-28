
'use client';

import { useEffect, useState } from 'react';
import type { FieldData, PredictionData, HistoricalDataPoint } from '@/lib/types';
import { getPrediction } from '@/app/actions';
import DashboardHeader from '@/components/dashboard-header';
import { FieldDataForm } from '@/components/field-data-form';
import { Predictions } from '@/components/predictions';
import { HistoricalChart } from '@/components/historical-chart';
import { Alerts } from '@/components/alerts';
import { Skeleton } from '@/components/ui/skeleton';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { LanguageProvider } from '@/context/language-context';

const initialHistoricalData: HistoricalDataPoint[] = [
  { timestamp: "2024-07-10T12:00:00Z", temperature: 22, humidity: 65, rainfall: 15, expectedYield: 7.5 },
  { timestamp: "2024-07-11T12:00:00Z", temperature: 24, humidity: 60, rainfall: 5, expectedYield: 7.2 },
  { timestamp: "2024-07-12T12:00:00Z", temperature: 28, humidity: 55, rainfall: 0, expectedYield: 6.8 },
  { timestamp: "2024-07-13T12:00:00Z", temperature: 26, humidity: 70, rainfall: 25, expectedYield: 7.8 },
  { timestamp: "2024-07-14T12:00:00Z", temperature: 25, humidity: 68, rainfall: 10, expectedYield: 7.6 },
];

const DashboardSkeleton = () => (
  <div className="space-y-8">
    <Card><CardHeader><Skeleton className="h-6 w-3/4" /></CardHeader><CardContent><Skeleton className="h-10 w-full" /></CardContent></Card>
    <Card><CardHeader><Skeleton className="h-6 w-1/2" /></CardHeader><CardContent><div className="grid grid-cols-2 gap-4"><Skeleton className="h-24 w-full" /><Skeleton className="h-24 w-full" /></div></CardContent></Card>
    <Card><CardHeader><Skeleton className="h-6 w-1/2" /></CardHeader><CardContent><Skeleton className="h-64 w-full" /></CardContent></Card>
  </div>
);


function Dashboard() {
  const [prediction, setPrediction] = useState<PredictionData | null>(null);
  const [historicalData, setHistoricalData] = useState<HistoricalDataPoint[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isPredicting, setIsPredicting] = useState(false);

  useEffect(() => {
    // Simulate initial data loading
    const timer = setTimeout(() => {
      setHistoricalData(initialHistoricalData);
      setIsLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  const handlePrediction = async (data: FieldData) => {
    setIsPredicting(true);
    const predictionResult = await getPrediction(data);
    setPrediction(predictionResult);

    const newHistoricalPoint: HistoricalDataPoint = {
      timestamp: new Date().toISOString(),
      temperature: data.temperature,
      humidity: data.humidity,
      rainfall: data.rainfall,
      expectedYield: predictionResult.raw.yieldValue,
    };
    setHistoricalData(prev => [...prev, newHistoricalPoint]);
    setIsPredicting(false);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <main className="container mx-auto p-4 md:p-8">
        <DashboardHeader />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          <div className="lg:col-span-1 lg:sticky lg:top-8">
            <FieldDataForm onSubmit={handlePrediction} isLoading={isPredicting} />
          </div>
          <div className="lg:col-span-2 space-y-8">
            {isLoading ? <DashboardSkeleton /> : (
              <>
                <Alerts predictionData={prediction} />
                <Predictions predictionData={prediction} />
                <HistoricalChart data={historicalData} />
              </>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}


export default function DashboardPage() {
  return (
    <LanguageProvider>
      <Dashboard />
    </LanguageProvider>
  )
}
