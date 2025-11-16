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
      <div className="flex flex-col items-center justify-center gap-4 rounded-lg border-2 border-dashed border-border p-8 text-center h-[70vh]">
        <h2 className="text-xl font-semibold">Recurso em Manutenção</h2>
        <p className="text-muted-foreground">O assistente de IA está temporariamente indisponível. <br/> Estamos trabalhando para restaurá-lo o mais rápido possível.</p>
      </div>
    </div>
  );
}
