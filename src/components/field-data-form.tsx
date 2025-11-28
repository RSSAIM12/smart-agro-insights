
"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { format } from "date-fns";
import {
    Loader2,
    AreaChart,
    CalendarIcon,
    Wheat,
    MapPin,
    Sprout,
    TestTube2,
    Droplet,
    Spade
} from 'lucide-react';

import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";
import type { FieldData } from "@/lib/types";
import { generateInitialFieldData } from '@/ai/flows/generate-initial-field-data';
import { useLanguage } from "@/context/language-context";


const formSchema = z.object({
    surface: z.coerce.number({ invalid_type_error: "Must be a number" }).min(0.1, "Surface must be positive."),
    cropType: z.string().min(1, "Crop type is required."),
    sowingDate: z.date({
        required_error: "A date is required.",
    }),
    soilType: z.string().min(1, "Soil type is required."),
    irrigationAvailable: z.boolean().default(false),
    recentFertilization: z.boolean().default(false),
    visualState: z.string().min(1, "Visual state is required."),
    location: z.string().min(2, "Location is required."),
});


type FormValues = z.infer<typeof formSchema>;

type FieldDataFormProps = {
    onSubmit: (data: FieldData) => Promise<void>;
    isLoading: boolean;
};

export function FieldDataForm({ onSubmit, isLoading }: FieldDataFormProps) {
    const { t } = useLanguage();
    const form = useForm<FormValues>({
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
        },
    });

    const handleFormSubmit = async (values: FormValues) => {
        const technicalData = await generateInitialFieldData({
            ...values,
            sowingDate: format(values.sowingDate, 'yyyy-MM-dd'),
        });

        const fullFieldData: FieldData = {
            ...values,
            sowingDate: values.sowingDate,
            ...technicalData,
        };
        await onSubmit(fullFieldData);
    };

    return (
        <Card className="shadow-lg animate-in fade-in duration-500">
            <CardHeader>
                <CardTitle>{t('formTitle')}</CardTitle>
                <CardDescription>{t('formDescription')}</CardDescription>
            </CardHeader>
            <CardContent>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(handleFormSubmit)} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <FormField
                                control={form.control}
                                name="surface"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="flex items-center gap-2 font-semibold"><AreaChart className="w-5 h-5 text-primary" /> {t('fieldSizeLabel')}</FormLabel>
                                        <FormControl>
                                            <Input type="number" placeholder={t('fieldSizePlaceholder')} {...field} disabled={isLoading} />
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
                                        <FormLabel className="flex items-center gap-2 font-semibold"><Wheat className="w-5 h-5 text-primary" /> {t('cropTypeLabel')}</FormLabel>
                                        <Select onValueChange={field.onChange} defaultValue={field.value} disabled={isLoading}>
                                            <FormControl>
                                                <SelectTrigger>
                                                    <SelectValue placeholder={t('selectPlaceholder')} />
                                                </SelectTrigger>
                                            </FormControl>
                                            <SelectContent>
                                                <SelectItem value="maïs">{t('cropTypeMaize')}</SelectItem>
                                                <SelectItem value="blé">{t('cropTypeWheat')}</SelectItem>
                                                <SelectItem value="tomate">{t('cropTypeTomato')}</SelectItem>
                                                <SelectItem value="pomme de terre">{t('cropTypePotato')}</SelectItem>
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
                                    <FormLabel className="flex items-center gap-2 font-semibold"><Spade className="w-5 h-5 text-primary" /> {t('soilTypeLabel')}</FormLabel>
                                    <Select onValueChange={field.onChange} defaultValue={field.value} disabled={isLoading}>
                                        <FormControl>
                                            <SelectTrigger>
                                                <SelectValue placeholder={t('selectPlaceholder')} />
                                            </SelectTrigger>
                                        </FormControl>
                                        <SelectContent>
                                            <SelectItem value="limoneux">{t('soilTypeLoamy')}</SelectItem>
                                            <SelectItem value="sableux">{t('soilTypeSandy')}</SelectItem>
                                            <SelectItem value="argileux">{t('soilTypeClay')}</SelectItem>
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
                                    <FormLabel className="flex items-center gap-2 font-semibold"><CalendarIcon className="w-5 h-5 text-primary" /> {t('sowingDateLabel')}</FormLabel>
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
                                                        <span>{t('datePlaceholder')}</span>
                                                    )}
                                                    <CalendarIcon className="ms-auto h-4 w-4 opacity-50" />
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
                                    <FormLabel className="flex items-center gap-2 font-semibold"><MapPin className="w-5 h-5 text-primary" /> {t('locationLabel')}</FormLabel>
                                    <FormControl>
                                        <Input placeholder={t('locationPlaceholder')} {...field} disabled={isLoading} />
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
                                            <FormLabel className="flex items-center gap-2"><Droplet className="w-5 h-5 text-primary" /> {t('irrigationLabel')}</FormLabel>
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
                                            <FormLabel className="flex items-center gap-2"><TestTube2 className="w-5 h-5 text-primary" /> {t('fertilizationLabel')}</FormLabel>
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
                                    <FormLabel className="flex items-center gap-2 font-semibold"><Sprout className="w-5 h-5 text-primary" /> {t('visualStateLabel')}</FormLabel>
                                    <Select onValueChange={field.onChange} defaultValue={field.value} disabled={isLoading}>
                                        <FormControl>
                                            <SelectTrigger>
                                                <SelectValue placeholder={t('selectPlaceholder')} />
                                            </SelectTrigger>
                                        </FormControl>
                                        <SelectContent>
                                            <SelectItem value="Bon">{t('visualStateGood')}</SelectItem>
                                            <SelectItem value="Moyen">{t('visualStateAverage')}</SelectItem>
                                            <SelectItem value="Mauvais">{t('visualStateBad')}</SelectItem>
                                        </SelectContent>
                                    </Select>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <Button type="submit" className="w-full font-bold" disabled={isLoading}>
                            {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
                            {isLoading ? t('loadingButton') : t('submitButton')}
                        </Button>
                    </form>
                </Form>
            </CardContent>
        </Card>
    );
};

    