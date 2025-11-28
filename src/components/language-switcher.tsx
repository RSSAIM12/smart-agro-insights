
'use client';

import { Button } from "@/components/ui/button";
import { useLanguage } from "@/context/language-context";
import { Languages } from "lucide-react";

const LanguageSwitcher = () => {
    const { language, setLanguage } = useLanguage();

    const toggleLanguage = () => {
        setLanguage(language === 'en' ? 'ar' : 'en');
    };

    return (
        <Button variant="ghost" size="icon" onClick={toggleLanguage} aria-label="Toggle language">
            <Languages className="h-5 w-5" />
            <span className="sr-only">Toggle Language</span>
        </Button>
    );
};

export default LanguageSwitcher;
