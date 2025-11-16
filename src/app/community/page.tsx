import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { communityPosts } from '@/lib/data';
import { MessageCircle, PenSquare, ThumbsUp, UserCheck } from 'lucide-react';

export default function CommunityPage() {
  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col items-start justify-between gap-4 md:flex-row">
        <div>
          <h1 className="text-3xl font-bold tracking-tight font-headline">
            Comunidade
          </h1>
          <p className="text-muted-foreground">
            Troque experiências e aprenda com outros alunos.
          </p>
        </div>
        <Button>
          <PenSquare className="mr-2 h-4 w-4" />
          Criar Novo Post
        </Button>
      </div>
      <div className="space-y-6">
        {communityPosts.map((post) => (
          <Card key={post.id}>
            <CardHeader>
              <div className="flex items-start gap-4">
                <Avatar className="h-12 w-12 border">
                  <AvatarImage src={post.avatarUrl} alt={post.author} />
                  <AvatarFallback>{post.author.charAt(0)}</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <CardTitle className="font-headline text-lg">{post.title}</CardTitle>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <span>{post.author}</span>
                    {post.isExpert && (
                        <div className="flex items-center gap-1 rounded-full bg-blue-100 px-2 py-0.5 text-xs text-blue-700 dark:bg-blue-900/50 dark:text-blue-300">
                            <UserCheck className="h-3 w-3" />
                            Especialista
                        </div>
                    )}
                    <span>•</span>
                    <span>{post.time}</span>
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground line-clamp-3">
                {post.content}
              </p>
            </CardContent>
            <CardFooter className="flex items-center gap-6">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Button variant="ghost" size="sm" className="flex items-center gap-2">
                  <ThumbsUp className="h-4 w-4" />
                  <span>{post.likes}</span>
                </Button>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Button variant="ghost" size="sm" className="flex items-center gap-2">
                  <MessageCircle className="h-4 w-4" />
                  <span>{post.comments}</span>
                </Button>
              </div>
              <Button variant="link" className="ml-auto">Ver Discussão</Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
