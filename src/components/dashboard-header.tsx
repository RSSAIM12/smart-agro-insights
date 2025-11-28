
import { Leaf } from 'lucide-react';
import { useLanguage } from '@/context/language-context';
import LanguageSwitcher from './language-switcher';

const DashboardHeader = () => {
  const { t } = useLanguage();

  return (
    <header className="mb-8 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <div className="bg-primary p-3 rounded-lg shadow-md">
          <Leaf className="h-8 w-8 text-primary-foreground" />
        </div>
        <div>
          <h1 className="text-3xl md:text-4xl font-headline font-bold text-primary">
            {t('appTitle')}
          </h1>
          <p className="text-muted-foreground mt-1">
            {t('appSubtitle')}
          </p>
        </div>
      </div>
      <LanguageSwitcher />
    </header>
  );
}

export default DashboardHeader;
