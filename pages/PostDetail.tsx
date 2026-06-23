import React from "react";
import { Badge } from "../components/ui/badge";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "../components/ui/breadcrumb";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Separator } from "../components/ui/separator";
import { Textarea } from "../components/ui/textarea";

import { ArrowBigDown, ArrowBigUp, Bookmark, MessageSquarePlus, Share2 } from "lucide-react";
import { useState } from "react";
import { Link, useParams } from "react-router-dom";

export default function PostDetail() {
    const params = useParams()
    const communityName = params.communityName ?? "general"
    const postId = params.postId ?? "post"
    const [votes, setVotes] = useState(245)
    const [saved, setSaved] = useState(false)
    const [draft, setDraft] = useState("")
    const [comments, setComments] = useState([
      { id: "c-1", author: "u/steadybuilder", body: "I track streaks in weekly blocks instead of daily perfection.", votes: 41 },
      { id: "c-2", author: "u/planandship", body: "I define the smallest task I can finish in 25 minutes and stop there.", votes: 29 },
    ])
    const handleAddComment = () => {
      const text = draft.trim()
      if (!text) {
        return
      }
      setComments((prev) => [
        { id: `c-${prev.length + 1}`, author: "u/you", body: text, votes: 1 },
        ...prev,
      ])
      setDraft("")
    }
    const voteComment = (id: string, delta: number) => {
      setComments((prev) => prev.map((item) => (item.id === id ? { ...item, votes: item.votes + delta } : item)))
    }
  return (
   <div className="w-full min-w-0 overflow-x-hidden">
      <div className="flex w-full min-w-0 flex-col gap-6">
          <section>
      <Card className="space-y-4 p-6">
      <Breadcrumb>
      <BreadcrumbList>
      <BreadcrumbItem>
      <BreadcrumbLink asChild>
      <Link to="/">Home</Link>
      </BreadcrumbLink>
      </BreadcrumbItem>
      <BreadcrumbSeparator />
      <BreadcrumbItem>
      <BreadcrumbLink asChild>
      <Link to={`/r/${communityName}`}>r/{communityName}</Link>
      </BreadcrumbLink>
      </BreadcrumbItem>
      <BreadcrumbSeparator />
      <BreadcrumbItem>
      <BreadcrumbPage>{postId}</BreadcrumbPage>
      </BreadcrumbItem>
      </BreadcrumbList>
      </Breadcrumb>

      <CardHeader className="px-0">
      <div className="flex items-center gap-2">
      <Badge variant="secondary">Discussion</Badge>
      <CardDescription>Posted by u/community_member</CardDescription>
      </div>
      <CardTitle className="text-2xl">How do you build momentum on long-term projects?</CardTitle>
      <CardDescription>
      I keep starting strong, then dropping off after week two. What routines or systems keep you consistent?
      </CardDescription>
      </CardHeader>

      <CardContent className="space-y-4 px-0">
      <p className="text-sm text-muted-foreground">
      Share examples from study plans, side projects, or content creation workflows. Looking for practical tactics.
      </p>
      <Separator />
      <div className="flex flex-wrap gap-2">
      <Button variant="outline" size="sm" onClick={() => setVotes((prev) => prev + 1)}>
      <ArrowBigUp className="mr-1 h-4 w-4" />
      Upvote ({votes})
      </Button>
      <Button variant="outline" size="sm" onClick={() => setVotes((prev) => prev - 1)}>
      <ArrowBigDown className="mr-1 h-4 w-4" />
      Downvote
      </Button>
      <Button variant={saved ? "secondary" : "ghost"} size="sm" onClick={() => setSaved((prev) => !prev)}>
      <Bookmark className="mr-1 h-4 w-4" />
      {saved ? "Saved" : "Save"}
      </Button>
      <Button variant="ghost" size="sm">
      <Share2 className="mr-1 h-4 w-4" />
      Share
      </Button>
      </div>
      </CardContent>
      </Card>
      </section>
  <section className="space-y-4">
      <Card>
      <CardContent className="space-y-3 p-4">
      <Textarea
      value={draft}
      onChange={(event) => setDraft(event.target.value)}
      placeholder="Add to the discussion"
      rows={4}
      />
      <div className="flex justify-end">
      <Button onClick={handleAddComment} disabled={!draft.trim()}>
      <MessageSquarePlus className="mr-2 h-4 w-4" />
      Add Comment
      </Button>
      </div>
      </CardContent>
      </Card>

      {comments.map((comment) => (
      <Card key={comment.id}>
      <CardHeader>
      <div className="flex items-center justify-between gap-3">
      <CardTitle className="text-base">{comment.author}</CardTitle>
      <Badge variant="secondary">{comment.votes} votes</Badge>
      </div>
      </CardHeader>
      <CardContent className="space-y-3">
      <p className="text-sm text-muted-foreground">{comment.body}</p>
      <Separator />
      <div className="flex gap-2">
      <Button variant="outline" size="sm" onClick={() => voteComment(comment.id, 1)}>Upvote</Button>
      <Button variant="outline" size="sm" onClick={() => voteComment(comment.id, -1)}>Downvote</Button>
      </div>
      </CardContent>
      </Card>
      ))}
      </section>
      </div>
    </div>
  );
}