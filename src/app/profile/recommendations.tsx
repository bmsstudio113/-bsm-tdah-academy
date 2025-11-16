'use client';

import { personalizedTechniquesRecommendations } from "@/ai/flows/personalized-techniques-recommendations";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { WandSparkles, Brain, ListChecks, Target } from "lucide-react";
import { useState } from "react";

interface RecommendationsData {
    studyTechniques: string;
    organizationTechniques: string;
    focusTechniques: string;
}

export function Recommendations() {
    const [recommendations, setRecommendations] = useState<RecommendationsData | null>(null);
    const [isLoading, setIsLoading] = useState(false);

    const handleGetRecommendations = async () => {
        setIsLoading(true);
        setRecommendations(null);
        try {
            const result = await personalizedTechniquesRecommendations({
                userProfile: "Usuário demonstra bom engajamento com vídeos, mas tem dificuldade em manter o foco em leituras longas. Pontuações altas em quizzes de múltipla escolha, mas mais baixas em exercícios práticos que exigem planejamento.",
                currentProgress: "45% do curso concluído. Módulos de Diagnóstico e Neurociência completos. Iniciou o módulo de Estratégias Comportamentais."
            });
            setRecommendations(result);
        } catch (error) {
            console.error("Failed to get recommendations:", error);
            // Here you could show a toast notification to the user
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <Card>
            <CardHeader>
              <CardTitle className="font-headline">Técnicas Personalizadas com IA</CardTitle>
              <CardDescription>
                Receba sugestões de estudo, organização e foco adaptadas ao seu perfil de aprendizado.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                {!recommendations && !isLoading && (
                    <div className="flex flex-col items-center justify-center gap-4 rounded-lg border-2 border-dashed border-border p-8 text-center">
                        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                            <WandSparkles className="h-8 w-8 text-primary" />
                        </div>
                        <p className="text-muted-foreground">Clique no botão para gerar suas recomendações personalizadas.</p>
                        <Button onClick={handleGetRecommendations}>
                            <WandSparkles className="mr-2 h-4 w-4" />
                            Gerar Recomendações
                        </Button>
                    </div>
                )}

                {isLoading && (
                    <div className="grid gap-4 md:grid-cols-3">
                        <Skeleton className="h-48" />
                        <Skeleton className="h-48" />
                        <Skeleton className="h-48" />
                    </div>
                )}
                
                {recommendations && (
                    <div className="space-y-6">
                        <div className="grid gap-6 md:grid-cols-3">
                            <Card>
                                <CardHeader className="flex-row items-center gap-3 space-y-0">
                                    <Brain className="h-6 w-6 text-primary" />
                                    <CardTitle>Técnicas de Estudo</CardTitle>
                                </CardHeader>
                                <CardContent className="text-sm text-muted-foreground">{recommendations.studyTechniques}</CardContent>
                            </Card>
                            <Card>
                                <CardHeader className="flex-row items-center gap-3 space-y-0">
                                    <ListChecks className="h-6 w-6 text-primary" />
                                    <CardTitle>Técnicas de Organização</CardTitle>
                                </CardHeader>
                                <CardContent className="text-sm text-muted-foreground">{recommendations.organizationTechniques}</CardContent>
                            </Card>
                            <Card>
                                <CardHeader className="flex-row items-center gap-3 space-y-0">
                                    <Target className="h-6 w-6 text-primary" />
                                    <CardTitle>Técnicas de Foco</CardTitle>
                                </CardHeader>
                                <CardContent className="text-sm text-muted-foreground">{recommendations.focusTechniques}</CardContent>
                            </Card>
                        </div>
                        <Button variant="outline" onClick={handleGetRecommendations}>
                           <WandSparkles className="mr-2 h-4 w-4" />
                           Gerar Novamente
                        </Button>
                    </div>
                )}
            </CardContent>
        </Card>
    );
}
