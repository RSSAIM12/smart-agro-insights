import { Leaf } from 'lucide-react';

const DashboardHeader = () => (
  <header className="mb-8 flex items-center gap-4">
    <div className="bg-primary p-3 rounded-lg shadow-md">
      <Leaf className="h-8 w-8 text-primary-foreground" />
    </div>
    <div>
      <h1 className="text-3xl md:text-4xl font-headline font-bold text-primary">
        SmartAgroInsights
      </h1>
      <p className="text-muted-foreground mt-1">
        Your intelligent agriculture assistant for data-driven decisions.
      </p>
    </div>
  </header>
);

export default DashboardHeader;
