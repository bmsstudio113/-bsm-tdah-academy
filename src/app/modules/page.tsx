import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { modules } from '@/lib/data';

export default function ModulesPage() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight font-headline">
          Módulos do Curso
        </h1>
        <p className="text-muted-foreground">
          Explore sua jornada de aprendizado, um módulo de cada vez.
        </p>
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {modules.map((module) => (
          <Card key={module.id}>
            <CardHeader className="flex-row items-center gap-4 space-y-0 pb-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <module.icon className="h-6 w-6" />
              </div>
              <CardTitle className="font-headline text-lg leading-tight">{module.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>{module.description}</CardDescription>
            </CardContent>
            <CardFooter className="flex flex-col items-start gap-2">
                <div className="flex w-full items-center justify-between text-xs text-muted-foreground">
                    <span>Progresso</span>
                    <span>{module.progress}%</span>
                </div>
              <Progress value={module.progress} aria-label={`${module.progress}% de progresso`} />
              <Button variant="outline" className="mt-2 w-full">
                {module.progress === 100 ? 'Revisar Módulo' : module.progress > 0 ? 'Continuar' : 'Iniciar Módulo'}
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
