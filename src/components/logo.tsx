import { BrainCircuit } from 'lucide-react';

export function Logo() {
  return (
    <div className="flex items-center gap-2">
      <BrainCircuit className="h-6 w-6 text-primary" />
      <h1 className="text-lg font-bold font-headline text-primary-foreground">
        BSM TDAH Academy
      </h1>
    </div>
  );
}
