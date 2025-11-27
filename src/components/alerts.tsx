import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import type { PredictionData } from "@/lib/types";
import { AlertTriangle, ShieldCheck } from 'lucide-react';
import { Card, CardContent } from "@/components/ui/card";

export const Alerts = ({ predictionData }: { predictionData: PredictionData | null }) => {
    if (!predictionData) return null;

    const alerts = [];
    if (predictionData.waterStress === 'High') {
        alerts.push({
            level: 'critical',
            title: "High Water Stress Detected",
            description: "Your crops are under significant water stress. Immediate action is required to prevent yield loss."
        });
    } else if (predictionData.waterStress === 'Medium') {
        alerts.push({
            level: 'warning',
            title: "Medium Water Stress",
            description: "Monitor crop water levels closely. Consider increasing irrigation if conditions persist."
        });
    }

    if (alerts.length === 0) {
        return (
            <Alert className="bg-primary/10 border-primary/20 animate-in fade-in duration-500">
                <ShieldCheck className="h-4 w-4 text-primary" />
                <AlertTitle className="text-primary font-semibold">All Systems Normal</AlertTitle>
                <AlertDescription className="text-primary/80">
                    Your field conditions appear optimal. Keep up the great work!
                </AlertDescription>
            </Alert>
        )
    }

    return (
        <div className="space-y-4 animate-in fade-in duration-500">
            {alerts.map(alert => {
                if (alert.level === 'critical') {
                    return (
                        <Alert key={alert.title} variant="destructive">
                            <AlertTriangle className="h-4 w-4" />
                            <AlertTitle>{alert.title}</AlertTitle>
                            <AlertDescription>{alert.description}</AlertDescription>
                        </Alert>
                    )
                }
                if (alert.level === 'warning') {
                    return (
                        <Card key={alert.title} className="bg-accent/20 border-accent/50">
                            <CardContent className="p-4 flex items-start gap-4">
                                <AlertTriangle className="h-5 w-5 text-accent-foreground mt-1" />
                                <div>
                                    <h3 className="font-semibold text-accent-foreground">{alert.title}</h3>
                                    <p className="text-sm text-accent-foreground/80">{alert.description}</p>
                                </div>
                            </CardContent>
                        </Card>
                    )
                }
                return null;
            })}
        </div>
    )
}
