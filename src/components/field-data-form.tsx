"use client";

import type { FC } from 'react';
import { useForm, type Control } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { Input } from "@/components/ui/input";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { Thermometer, Wind, Droplets, Leaf, Spade, CloudRain, Loader2, AreaChart, CalendarIcon, Wheat, MapPin, Sprout, TestTube2, Droplet } from 'lucide-react';
import type { FieldData } from "@/lib/types";

const formSchema = z.object({
  surface: z.coerce.number().min(0.1, "Taille du champ must be positive."),
  cropType: z.string().min(1, "Type de culture is required."),
  sowingDate: z.date({
    required_error: "A date is required.",
  }),
  soilType: z.string().min(1, "Type de sol is required."),
  irrigationAvailable: z.boolean().default(false),
  recentFertilization: z.boolean().default(false),
  visualState: z.string().min(1, "État visuel is required."),
  location: z.string().min(2, "Localisation is required."),
  temperature: z.number({invalid_type_error: "Please enter a number."}).min(-20).max(50),
  humidity: z.number().min(0).max(100),
  windSpeed: z.number().min(0).max(100),
  rainfall: z.number().min(0).max(200),
  ndvi: z.number().min(-1).max(1),
  soilQuality: z.number().min(1).max(10),
});

type MetricSliderProps = {
    control: Control<any>;
    name: keyof Omit<FieldData, 'sowingDate' | 'cropType' | 'soilType' | 'irrigationAvailable' | 'recentFertilization' | 'visualState' | 'location' | 'surface' >;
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
            surface: 10,
            cropType: "blé",
            sowingDate: new Date(),
            soilType: "limoneux",
            irrigationAvailable: true,
            recentFertilization: false,
            visualState: "Bon",
            location: "Paris, France",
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
                <CardTitle>Données du Champ</CardTitle>
                <CardDescription>Entrez les conditions actuelles de votre champ.</CardDescription>
            </CardHeader>
            <CardContent>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <FormField
                                control={form.control}
                                name="surface"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="flex items-center gap-2 font-semibold"><AreaChart className="w-5 h-5 text-primary" /> Taille du champ (ha)</FormLabel>
                                        <FormControl>
                                            <Input type="number" placeholder="e.g. 15.5" {...field} disabled={isLoading} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                             <FormField
                                control={form.control}
                                name="cropType"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="flex items-center gap-2 font-semibold"><Wheat className="w-5 h-5 text-primary" /> Type de culture</FormLabel>
                                        <Select onValueChange={field.onChange} defaultValue={field.value} disabled={isLoading}>
                                            <FormControl>
                                                <SelectTrigger>
                                                    <SelectValue placeholder="Sélectionnez un type" />
                                                </SelectTrigger>
                                            </FormControl>
                                            <SelectContent>
                                                <SelectItem value="maïs">Maïs</SelectItem>
                                                <SelectItem value="blé">Blé</SelectItem>
                                                <SelectItem value="tomate">Tomate</SelectItem>
                                                <SelectItem value="pomme de terre">Pomme de terre</SelectItem>
                                            </SelectContent>
                                        </Select>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                        </div>

                         <FormField
                            control={form.control}
                            name="soilType"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel className="flex items-center gap-2 font-semibold"><Spade className="w-5 h-5 text-primary" /> Type de sol</FormLabel>
                                    <Select onValueChange={field.onChange} defaultValue={field.value} disabled={isLoading}>
                                        <FormControl>
                                            <SelectTrigger>
                                                <SelectValue placeholder="Sélectionnez un type" />
                                            </SelectTrigger>
                                        </FormControl>
                                        <SelectContent>
                                            <SelectItem value="limoneux">Limoneux</SelectItem>
                                            <SelectItem value="sableux">Sableux</SelectItem>
                                            <SelectItem value="argileux">Argileux</SelectItem>
                                        </SelectContent>
                                    </Select>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <FormField
                            control={form.control}
                            name="sowingDate"
                            render={({ field }) => (
                                <FormItem className="flex flex-col">
                                <FormLabel className="flex items-center gap-2 font-semibold"><CalendarIcon className="w-5 h-5 text-primary" /> Date de semis</FormLabel>
                                <Popover>
                                    <PopoverTrigger asChild>
                                    <FormControl>
                                        <Button
                                        variant={"outline"}
                                        className={cn(
                                            "w-full pl-3 text-left font-normal",
                                            !field.value && "text-muted-foreground"
                                        )}
                                        disabled={isLoading}
                                        >
                                        {field.value ? (
                                            format(field.value, "PPP")
                                        ) : (
                                            <span>Choisissez une date</span>
                                        )}
                                        <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                                        </Button>
                                    </FormControl>
                                    </PopoverTrigger>
                                    <PopoverContent className="w-auto p-0" align="start">
                                    <Calendar
                                        mode="single"
                                        selected={field.value}
                                        onSelect={field.onChange}
                                        disabled={(date) =>
                                          date > new Date(new Date().setFullYear(new Date().getFullYear() + 5)) || date < new Date("2000-01-01")
                                        }
                                        initialFocus
                                    />
                                    </PopoverContent>
                                </Popover>
                                <FormMessage />
                                </FormItem>
                            )}
                        />
                         <FormField
                                control={form.control}
                                name="location"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="flex items-center gap-2 font-semibold"><MapPin className="w-5 h-5 text-primary" /> Localisation</FormLabel>
                                        <FormControl>
                                            <Input placeholder="e.g. Marrakech, Maroc" {...field} disabled={isLoading} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                        <div className="grid grid-cols-2 gap-x-4 gap-y-6">
                            <FormField
                                control={form.control}
                                name="irrigationAvailable"
                                render={({ field }) => (
                                    <FormItem className="flex flex-row items-center justify-between rounded-lg border p-3 shadow-sm">
                                        <div className="space-y-0.5">
                                            <FormLabel className="flex items-center gap-2"><Droplet className="w-5 h-5 text-primary" /> Irrigation</FormLabel>
                                        </div>
                                        <FormControl>
                                            <Switch
                                            checked={field.value}
                                            onCheckedChange={field.onChange}
                                            disabled={isLoading}
                                            />
                                        </FormControl>
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="recentFertilization"
                                render={({ field }) => (
                                    <FormItem className="flex flex-row items-center justify-between rounded-lg border p-3 shadow-sm">
                                        <div className="space-y-0.5">
                                            <FormLabel className="flex items-center gap-2"><TestTube2 className="w-5 h-5 text-primary" /> Fertilisation</FormLabel>
                                        </div>
                                        <FormControl>
                                            <Switch
                                            checked={field.value}
                                            onCheckedChange={field.onChange}
                                            disabled={isLoading}
                                            />
                                        </FormControl>
                                    </FormItem>
                                )}
                            />
                        </div>
                        
                        <FormField
                            control={form.control}
                            name="visualState"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel className="flex items-center gap-2 font-semibold"><Sprout className="w-5 h-5 text-primary" /> État visuel des plantes</FormLabel>
                                    <Select onValueChange={field.onChange} defaultValue={field.value} disabled={isLoading}>
                                        <FormControl>
                                            <SelectTrigger>
                                                <SelectValue placeholder="Sélectionnez un état" />
                                            </SelectTrigger>
                                        </FormControl>
                                        <SelectContent>
                                            <SelectItem value="Bon">Bon</SelectItem>
                                            <SelectItem value="Moyen">Moyen</SelectItem>
                                            <SelectItem value="Mauvais">Mauvais</SelectItem>
                                        </SelectContent>
                                    </Select>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <Card>
                            <CardHeader className="pb-4">
                               <CardTitle className="text-lg">Données Météorologiques</CardTitle>
                               <CardDescription className="text-sm">Ajustez les curseurs pour les données en temps réel.</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-8">
                                <MetricSlider control={form.control} name="temperature" label="Temperature" icon={<Thermometer className="w-5 h-5 text-primary" />} min={-20} max={50} step={1} unit="°C" isLoading={isLoading} />
                                <MetricSlider control={form.control} name="humidity" label="Humidity" icon={<Droplets className="w-5 h-5 text-primary" />} min={0} max={100} step={1} unit="%" isLoading={isLoading} />
                                <MetricSlider control={form.control} name="windSpeed" label="Wind Speed" icon={<Wind className="w-5 h-5 text-primary" />} min={0} max={100} step={1} unit=" km/h" isLoading={isLoading} />
                                <MetricSlider control={form.control} name="rainfall" label="Rainfall (24h)" icon={<CloudRain className="w-5 h-5 text-primary" />} min={0} max={200} step={1} unit=" mm" isLoading={isLoading} />
                                <MetricSlider control={form.control} name="ndvi" label="NDVI" icon={<Leaf className="w-5 h-5 text-primary" />} min={-1} max={1} step={0.01} isLoading={isLoading} />
                                <MetricSlider control={form.control} name="soilQuality" label="Soil Quality" icon={<Spade className="w-5 h-5 text-primary" />} min={1} max={10} step={1} isLoading={isLoading} />
                            </CardContent>
                        </Card>
                        
                        <Button type="submit" className="w-full font-bold" disabled={isLoading}>
                            {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
                            {isLoading ? 'Analyse en cours...' : 'Obtenir la prédiction'}
                        </Button>
                    </form>
                </Form>
            </CardContent>
        </Card>
    );
};
