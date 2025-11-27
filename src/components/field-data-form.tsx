"use client";

import type { FC } from 'react';
import { useForm, type Control } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { Thermometer, Wind, Droplets, Leaf, Spade, CloudRain, Loader2 } from 'lucide-react';
import type { FieldData } from "@/lib/types";

const formSchema = z.object({
  temperature: z.number({invalid_type_error: "Please enter a number."}).min(-20).max(50),
  humidity: z.number().min(0).max(100),
  windSpeed: z.number().min(0).max(100),
  rainfall: z.number().min(0).max(200),
  ndvi: z.number().min(-1).max(1),
  soilQuality: z.number().min(1).max(10),
});

type MetricSliderProps = {
    control: Control<FieldData>;
    name: keyof FieldData;
    label: string;
    icon: React.ReactNode;
    min: number;
    max: number;
    step: number;
    unit?: string;
    isLoading: boolean;
}

const MetricSlider: FC<MetricSliderProps> = ({ control, name, label, icon, min, max, step, unit, isLoading }) => (
    <FormField
        control={control}
        name={name}
        render={({ field }) => (
            <FormItem>
                <div className="flex justify-between items-center mb-2">
                    <FormLabel className="flex items-center gap-2 text-md font-semibold">
                        {icon}
                        {label}
                    </FormLabel>
                    <span className="text-sm font-bold text-primary tabular-nums">
                        {field.value.toFixed(name === 'ndvi' ? 2 : 0)}{unit}
                    </span>
                </div>
                <FormControl>
                    <Slider
                        min={min}
                        max={max}
                        step={step}
                        value={[field.value]}
                        onValueChange={(vals) => field.onChange(vals[0])}
                        disabled={isLoading}
                    />
                </FormControl>
                <FormMessage />
            </FormItem>
        )}
    />
);

type FieldDataFormProps = {
  onSubmit: (data: FieldData) => Promise<void>;
  isLoading: boolean;
};

export const FieldDataForm: FC<FieldDataFormProps> = ({ onSubmit, isLoading }) => {
    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            temperature: 25,
            humidity: 60,
            windSpeed: 10,
            rainfall: 5,
            ndvi: 0.7,
            soilQuality: 7,
        },
    });
    
    return (
        <Card className="shadow-lg animate-in fade-in duration-500">
            <CardHeader>
                <CardTitle>Field Data Input</CardTitle>
                <CardDescription>Adjust the sliders to match your field's current conditions.</CardDescription>
            </CardHeader>
            <CardContent>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                        <MetricSlider control={form.control} name="temperature" label="Temperature" icon={<Thermometer className="w-5 h-5 text-primary" />} min={-20} max={50} step={1} unit="°C" isLoading={isLoading} />
                        <MetricSlider control={form.control} name="humidity" label="Humidity" icon={<Droplets className="w-5 h-5 text-primary" />} min={0} max={100} step={1} unit="%" isLoading={isLoading} />
                        <MetricSlider control={form.control} name="windSpeed" label="Wind Speed" icon={<Wind className="w-5 h-5 text-primary" />} min={0} max={100} step={1} unit=" km/h" isLoading={isLoading} />
                        <MetricSlider control={form.control} name="rainfall" label="Rainfall (24h)" icon={<CloudRain className="w-5 h-5 text-primary" />} min={0} max={200} step={1} unit=" mm" isLoading={isLoading} />
                        <MetricSlider control={form.control} name="ndvi" label="NDVI" icon={<Leaf className="w-5 h-5 text-primary" />} min={-1} max={1} step={0.01} isLoading={isLoading} />
                        <MetricSlider control={form.control} name="soilQuality" label="Soil Quality" icon={<Spade className="w-5 h-5 text-primary" />} min={1} max={10} step={1} isLoading={isLoading} />
                        
                        <Button type="submit" className="w-full font-bold" disabled={isLoading}>
                            {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
                            {isLoading ? 'Analyzing...' : 'Get Prediction'}
                        </Button>
                    </form>
                </Form>
            </CardContent>
        </Card>
    );
};
