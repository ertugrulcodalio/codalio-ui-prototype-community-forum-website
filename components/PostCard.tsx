import { useState } from "react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Separator } from "./ui/separator";
import { ArrowBigDown, ArrowBigUp, MessageSquare, Share2 } from "lucide-react";
type PostCardProps = {
  title: string
  community: string
  author: string
  excerpt: string
  comments: number
  initialVotes: number
}

export default function PostCard({ title, community, author, excerpt, comments, initialVotes }: PostCardProps) {
  const [votes, setVotes] = useState(initialVotes)

  return (
    <Card className="transition-colors hover:border-primary/40">
      <CardHeader>
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1">
            <Badge variant="secondary">{community}</Badge>
            <CardTitle className="text-lg leading-tight">{title}</CardTitle>
            <CardDescription>Posted by {author}</CardDescription>
          </div>
          <div className="flex items-center gap-1 rounded-md border bg-muted px-2 py-1 text-xs text-muted-foreground">
            <ArrowBigUp className="h-3.5 w-3.5" />
            <span>{votes}</span>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-sm text-muted-foreground">{excerpt}</p>
        <Separator />
        <div className="flex flex-wrap items-center gap-2">
          <Button variant="outline" size="sm" onClick={() => setVotes((prev) => prev + 1)}>
            <ArrowBigUp className="mr-1 h-4 w-4" />
            Upvote
          </Button>
          <Button variant="outline" size="sm" onClick={() => setVotes((prev) => prev - 1)}>
            <ArrowBigDown className="mr-1 h-4 w-4" />
            Downvote
          </Button>
          <Button variant="ghost" size="sm">
            <MessageSquare className="mr-1 h-4 w-4" />
            {comments} comments
          </Button>
          <Button variant="ghost" size="sm">
            <Share2 className="mr-1 h-4 w-4" />
            Share
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}