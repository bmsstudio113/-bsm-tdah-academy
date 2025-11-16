import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { Switch } from '@/components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Download, Upload, WandSparkles } from 'lucide-react';

export default function ProfilePage() {
  const userAvatar = PlaceHolderImages.find((p) => p.id === 'user-avatar-1');

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight font-headline">
          Perfil e Configurações
        </h1>
        <p className="text-muted-foreground">
          Gerencie suas informações, assinatura e preferências.
        </p>
      </div>

      <Tabs defaultValue="profile">
        <TabsList className="grid w-full grid-cols-3 md:w-[400px]">
          <TabsTrigger value="profile">Perfil</TabsTrigger>
          <TabsTrigger value="subscription">Assinatura</TabsTrigger>
          <TabsTrigger value="recommendations">Recomendações</TabsTrigger>
        </TabsList>
        <TabsContent value="profile">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline">Informações Pessoais</CardTitle>
              <CardDescription>
                Atualize seus dados e preferências.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-8">
                <div className="flex items-center gap-4">
                    <Avatar className="h-20 w-20">
                        <AvatarImage src={userAvatar?.imageUrl} />
                        <AvatarFallback>U</AvatarFallback>
                    </Avatar>
                    <Button variant="outline">Alterar Foto</Button>
                </div>

                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                    <div className="space-y-2">
                        <Label htmlFor="name">Nome</Label>
                        <Input id="name" defaultValue="Aluno Dedicado" />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="email">Email</Label>
                        <Input id="email" type="email" defaultValue="aluno@example.com" disabled />
                    </div>
                </div>

                <Separator />

                <div className="space-y-4">
                    <h3 className="text-lg font-medium font-headline">Configurações</h3>
                    <div className="flex items-center justify-between rounded-lg border p-4">
                        <div>
                            <Label htmlFor="dark-mode">Modo Escuro</Label>
                            <p className="text-sm text-muted-foreground">Ative para uma experiência com menos brilho.</p>
                        </div>
                        <Switch id="dark-mode" />
                    </div>
                    <div className="flex items-center justify-between rounded-lg border p-4">
                        <div>
                            <Label htmlFor="language">Idioma</Label>
                            <p className="text-sm text-muted-foreground">Selecione o idioma de sua preferência.</p>
                        </div>
                        <Select defaultValue="pt-br">
                            <SelectTrigger className="w-[180px]">
                                <SelectValue placeholder="Selecione o idioma" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="pt-br">Português (Brasil)</SelectItem>
                                <SelectItem value="en-us">English (US)</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                </div>
                
                <Separator />
                <div className="flex gap-4">
                    <Button>Salvar Alterações</Button>
                    <Button variant="outline">Cancelar</Button>
                </div>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="subscription">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline">Gerenciar Assinatura</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="rounded-lg border bg-card p-6">
                    <h3 className="font-semibold">Plano Premium Anual</h3>
                    <p className="text-sm text-muted-foreground">Sua assinatura está ativa até 15 de Julho de 2025.</p>
                    <div className="mt-4 flex items-baseline gap-2">
                        <span className="text-4xl font-bold font-headline">R$299,90</span>
                        <span className="text-muted-foreground">/ano</span>
                    </div>
                    <Button className="mt-4 w-full md:w-auto">Gerenciar Assinatura</Button>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle className="font-headline text-lg">Certificado</CardTitle>
                        <CardDescription>Ao concluir 100% do curso, você poderá emitir seu certificado.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Button disabled>
                            <Download className="mr-2 h-4 w-4"/>
                            Baixar Certificado (45% concluído)
                        </Button>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle className="font-headline text-lg">Exportar Progresso</CardTitle>
                        <CardDescription>Exporte seus dados e progresso para o Google Drive.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Button variant="secondary">
                            <Upload className="mr-2 h-4 w-4" />
                            Exportar para Google Drive
                        </Button>
                    </CardContent>
                </Card>

            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="recommendations">
            <Card>
                <CardHeader>
                  <CardTitle className="font-headline">Técnicas Personalizadas com IA</CardTitle>
                  <CardDescription>
                    Receba sugestões de estudo, organização e foco adaptadas ao seu perfil de aprendizado.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="flex flex-col items-center justify-center gap-4 rounded-lg border-2 border-dashed border-border p-8 text-center">
                        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                            <WandSparkles className="h-8 w-8 text-primary" />
                        </div>
                        <h2 className="text-xl font-semibold">Recurso em Manutenção</h2>
                        <p className="text-muted-foreground">As recomendações de IA estão temporariamente indisponíveis.</p>
                    </div>
                </CardContent>
            </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
