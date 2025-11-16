import {
  Activity,
  Award,
  BookOpen,
  CalendarCheck2,
  Check,
  Target,
} from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';
import { Progress } from '@/components/ui/progress';
import { Separator } from '@/components/ui/separator';
import { Bar, BarChart, CartesianGrid, XAxis } from 'recharts';
import { achievements, weeklyGoals } from '@/lib/data';

const chartData = [
  { month: 'Janeiro', progress: 65 },
  { month: 'Fevereiro', progress: 59 },
  { month: 'Março', progress: 80 },
  { month: 'Abril', progress: 81 },
  { month: 'Maio', progress: 56 },
  { month: 'Junho', progress: 72 },
];

const chartConfig = {
  progress: {
    label: 'Progresso',
    color: 'hsl(var(--primary))',
  },
};

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight font-headline">
          Painel do Aluno
        </h1>
        <p className="text-muted-foreground">
          Bem-vindo de volta! Continue sua jornada de aprendizado.
        </p>
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="font-headline">Progresso do Curso</CardTitle>
            <CardDescription>
              Sua atividade nos últimos 6 meses.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="h-64 w-full">
              <BarChart accessibilityLayer data={chartData}>
                <CartesianGrid vertical={false} />
                <XAxis
                  dataKey="month"
                  tickLine={false}
                  tickMargin={10}
                  axisLine={false}
                  tickFormatter={(value) => value.slice(0, 3)}
                />
                <ChartTooltip
                  cursor={false}
                  content={<ChartTooltipContent indicator="dot" />}
                />
                <Bar
                  dataKey="progress"
                  fill="var(--color-progress)"
                  radius={4}
                />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">Resumo</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-4">
            <div className="flex items-center gap-4">
              <Activity className="h-8 w-8 text-primary" />
              <div>
                <p className="font-bold">Progresso Total</p>
                <p className="text-muted-foreground">45% Completo</p>
              </div>
              <Progress value={45} className="w-24 ml-auto" />
            </div>
            <Separator />
            <div className="flex items-center gap-4">
              <BookOpen className="h-8 w-8 text-primary" />
              <div>
                <p className="font-bold">Módulos Concluídos</p>
                <p className="text-muted-foreground">4 de 9</p>
              </div>
            </div>
            <Separator />
            <div className="flex items-center gap-4">
              <CalendarCheck2 className="h-8 w-8 text-primary" />
              <div>
                <p className="font-bold">Tempo de Estudo</p>
                <p className="text-muted-foreground">12h 30m esta semana</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="font-headline flex items-center gap-2">
              <Target className="h-6 w-6" />
              Metas Semanais
            </CardTitle>
            <CardDescription>
              Seus objetivos para esta semana. Mantenha o foco!
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {weeklyGoals.map((goal, index) => (
              <div key={index} className="flex items-start gap-4">
                <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-primary">
                  {goal.completed ? (
                    <Check className="h-4 w-4" />
                  ) : (
                    <div className="h-3 w-3 rounded-full bg-primary" />
                  )}
                </div>
                <div>
                  <p className="font-medium">{goal.title}</p>
                  <p className="text-sm text-muted-foreground">
                    {goal.description}
                  </p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="font-headline flex items-center gap-2">
              <Award className="h-6 w-6" />
              Conquistas Recentes
            </CardTitle>
            <CardDescription>
              Suas medalhas e conquistas desbloqueadas.
            </CardDescription>
          </CardHeader>
          <CardContent className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-2 lg:grid-cols-3">
            {achievements.map((achievement) => (
              <div
                key={achievement.id}
                className="flex flex-col items-center gap-2 text-center"
              >
                <div className="relative">
                  <Avatar className="h-16 w-16 border-2 border-primary/50">
                    <AvatarImage
                      src={achievement.imageUrl}
                      alt={achievement.title}
                    />
                    <AvatarFallback>{achievement.title[0]}</AvatarFallback>
                  </Avatar>
                  {achievement.achieved && (
                    <div className="absolute -bottom-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full bg-accent">
                      <Check className="h-4 w-4 text-white" />
                    </div>
                  )}
                </div>
                <p className="text-sm font-medium">{achievement.title}</p>
              </div>
            ))}
            <div className="flex flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed border-border p-4">
              <p className="text-sm text-muted-foreground">
                +15 Conquistas
              </p>
              <Button variant="outline" size="sm">
                Ver todas
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
