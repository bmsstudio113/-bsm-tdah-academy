import {
  BookMarked,
  BrainCircuit,
  ClipboardList,
  Coffee,
  HeartPulse,
  Moon,
  Smile,
  Sparkles,
  Wind,
} from 'lucide-react';
import { PlaceHolderImages } from './placeholder-images';

export const modules = [
  {
    id: 1,
    title: 'Diagnóstico e Fundamentos',
    description: 'Entenda o que é TDAH, seus tipos e como é diagnosticado.',
    icon: BrainCircuit,
    progress: 100,
  },
  {
    id: 2,
    title: 'Neurociência do TDAH',
    description: 'Explore o cérebro com TDAH e as bases neurológicas.',
    icon: Sparkles,
    progress: 75,
  },
  {
    id: 3,
    title: 'Estratégias Comportamentais',
    description: 'Técnicas para gerenciar impulsividade e hiperatividade.',
    icon: Wind,
    progress: 50,
  },
  {
    id: 4,
    title: 'Organização e Planejamento',
    description: 'Aprenda a estruturar sua rotina e tarefas.',
    icon: ClipboardList,
    progress: 25,
  },
  {
    id: 5,
    title: 'Foco e Concentração',
    description: 'Métodos para aumentar a atenção em tarefas importantes.',
    icon: BookMarked,
    progress: 0,
  },
  {
    id: 6,
    title: 'Regulação Emocional',
    description: 'Como lidar com as flutuações de humor e frustrações.',
    icon: Smile,
    progress: 0,
  },
  {
    id: 7,
    title: 'Alimentação e TDAH',
    description: 'A influência da dieta nos sintomas do TDAH.',
    icon: Coffee,
    progress: 0,
  },
  {
    id: 8,
    title: 'Sono Reparador',
    description: 'Técnicas para melhorar a qualidade do seu sono.',
    icon: Moon,
    progress: 0,
  },
  {
    id: 9,
    title: 'Meditação e Mindfulness',
    description: 'Práticas de atenção plena para acalmar a mente.',
    icon: HeartPulse,
    progress: 0,
  },
];

export const weeklyGoals = [
  {
    title: 'Concluir o Módulo 4',
    description: 'Organização e Planejamento',
    completed: true,
  },
  {
    title: 'Praticar 10 min de meditação',
    description: 'Usar a técnica do Módulo 9',
    completed: true,
  },
  {
    title: 'Assistir a 2 vídeo-aulas',
    description: 'Do módulo de Foco',
    completed: false,
  },
  {
    title: 'Participar de uma discussão',
    description: 'No fórum da comunidade',
    completed: false,
  },
];

export const achievements = [
  {
    id: 1,
    title: 'Primeiros Passos',
    imageUrl: PlaceHolderImages.find((p) => p.id === 'achievement-1')?.imageUrl,
    achieved: true,
  },
  {
    id: 2,
    title: 'Mestre dos Módulos',
    imageUrl: PlaceHolderImages.find((p) => p.id === 'achievement-2')?.imageUrl,
    achieved: true,
  },
  {
    id: 3,
    title: 'Guru do Foco',
    imageUrl: PlaceHolderImages.find((p) => p.id === 'achievement-3')?.imageUrl,
    achieved: true,
  },
  {
    id: 4,
    title: 'Maratona Semanal',
    imageUrl: PlaceHolderImages.find((p) => p.id === 'achievement-4')?.imageUrl,
    achieved: false,
  },
  {
    id: 5,
    title: 'Ajudante da Comunidade',
    imageUrl: PlaceHolderImages.find((p) => p.id === 'achievement-5')?.imageUrl,
    achieved: false,
  },
];

export const communityPosts = [
  {
    id: 1,
    author: 'Ana Beatriz',
    avatarUrl: PlaceHolderImages.find((p) => p.id === 'user-avatar-2')?.imageUrl,
    time: '2 horas atrás',
    title: 'Quais ferramentas de organização vocês mais usam?',
    content: 'Olá pessoal! Estou no módulo de organização e queria saber quais apps ou métodos físicos vocês usam para gerenciar as tarefas do dia a dia. O que funciona melhor para o cérebro TDAH?',
    likes: 12,
    comments: 5,
  },
  {
    id: 2,
    author: 'Carlos Silva',
    avatarUrl: PlaceHolderImages.find((p) => p.id === 'user-avatar-3')?.imageUrl,
    time: '1 dia atrás',
    title: 'Dica sobre o módulo de Regulação Emocional',
    content: 'A técnica de "pausa consciente" do módulo 6 mudou meu jogo. Quando sinto a frustração subindo, eu paro por 1 minuto e respiro fundo. Simples, mas eficaz. Recomendo!',
    likes: 35,
    comments: 8,
  },
  {
    id: 3,
    author: 'Juliana Pereira',
    avatarUrl: PlaceHolderImages.find((p) => p.id === 'user-avatar-4')?.imageUrl,
    time: '3 dias atrás',
    title: '[Especialista] Sessão de Q&A sobre Medicação',
    content: 'Olá a todos! Sou a Dra. Juliana e estarei ao vivo na próxima sexta-feira para responder perguntas sobre medicação para TDAH. Deixem suas dúvidas aqui!',
    likes: 112,
    comments: 42,
    isExpert: true,
  },
];
