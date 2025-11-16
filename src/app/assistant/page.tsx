import { ChatInterface } from './chat-interface';

export default function AssistantPage() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight font-headline">
          Assistente com IA
        </h1>
        <p className="text-muted-foreground">
          Tire suas dúvidas sobre TDAH e receba sugestões personalizadas.
        </p>
      </div>
      <ChatInterface />
    </div>
  );
}
