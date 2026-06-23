import React from "react";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Separator } from "../components/ui/separator";
import { Tabs, TabsList, TabsTrigger } from "../components/ui/tabs";

import { Bookmark, MessageSquare } from "lucide-react";
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

export default function Community() {
    const navigate = useNavigate()
    const params = useParams()
    const communityName = params.communityName ?? "general"
    const [activeFilter, setActiveFilter] = useState("hot")
    const [joined, setJoined] = useState(false)
    const [posts, setPosts] = useState([
      { id: "post-101", title: "Weekly feedback thread for portfolio reviews", author: "u/critique_corner", excerpt: "Drop your latest portfolio work and get practical suggestions from peers.", comments: 37, score: 215 },
      { id: "post-102", title: "How do you structure your learning roadmap?", author: "u/growth_loop", excerpt: "Looking for sustainable ways to balance tutorials, projects, and rest.", comments: 19, score: 127 },
      { id: "post-103", title: "Community showcase: projects built this month", author: "u/mod_team", excerpt: "Share what you shipped and what you learned while building.", comments: 54, score: 301 },
    ])
    const [savedPostIds, setSavedPostIds] = useState<string[]>([])
    const vote = (postId: string, delta: number) => {
      setPosts((prev) =>
        prev.map((post) => (post.id === postId ? { ...post, score: post.score + delta } : post))
      )
    }
    const toggleSave = (postId: string) => {
      setSavedPostIds((prev) =>
        prev.includes(postId) ? prev.filter((id) => id !== postId) : [...prev, postId]
      )
    }
  return (
   <div className="w-full min-w-0 overflow-x-hidden">
      <div className="flex w-full min-w-0 flex-col gap-6">
          <section className="grid grid-cols-1 gap-4 lg:grid-cols-4">
      <Card className="lg:col-span-3">
      <CardHeader>
      <CardTitle className="text-2xl">r/{communityName}</CardTitle>
      <CardDescription>A space for members to ask, share, and discuss community-focused topics.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
      <Badge>142k members</Badge>
      <Badge variant="secondary">1.4k online</Badge>
      </div>
      <Tabs value={activeFilter} onValueChange={setActiveFilter}>
      <TabsList>
      <TabsTrigger value="hot">Hot</TabsTrigger>
      <TabsTrigger value="new">New</TabsTrigger>
      <TabsTrigger value="top">Top</TabsTrigger>
      <TabsTrigger value="controversial">Controversial</TabsTrigger>
      </TabsList>
      </Tabs>
      <div className="flex flex-wrap gap-3">
      <Button onClick={() => navigate(`/r/${communityName}/submit`)}>Create Post</Button>
      <Button variant={joined ? "secondary" : "outline"} onClick={() => setJoined((prev) => !prev)}>
      {joined ? "Joined" : "Join Community"}
      </Button>
      </div>
      </CardContent>
      </Card>
      <Card>
      <CardHeader>
      <CardTitle className="text-base">About this community</CardTitle>
      </CardHeader>
      <CardContent className="space-y-2 text-sm text-muted-foreground">
      <p>Daily threads, curated resources, and weekly showcases.</p>
      <p>Posting filter: <span className="font-medium text-foreground">{activeFilter.toUpperCase()}</span></p>
      </CardContent>
      </Card>
      </section>
  <section className="grid grid-cols-1 gap-4 lg:grid-cols-4">
      <div className="space-y-4 lg:col-span-3">
      {posts.map((post) => (
      <Card key={post.id}>
      <CardHeader>
      <div className="flex items-center justify-between gap-3">
      <div>
      <CardTitle className="text-lg">{post.title}</CardTitle>
      <CardDescription>by {post.author}</CardDescription>
      </div>
      <Badge variant="secondary">{post.score} pts</Badge>
      </div>
      </CardHeader>
      <CardContent className="space-y-3">
      <p className="text-sm text-muted-foreground">{post.excerpt}</p>
      <Separator />
      <div className="flex flex-wrap gap-2">
      <Button variant="outline" size="sm" onClick={() => vote(post.id, 1)}>Upvote</Button>
      <Button variant="outline" size="sm" onClick={() => vote(post.id, -1)}>Downvote</Button>
      <Button variant="ghost" size="sm" onClick={() => navigate(`/r/${communityName}/${post.id}`)}>
      <MessageSquare className="mr-1 h-4 w-4" />
      {post.comments}
      </Button>
      <Button variant={savedPostIds.includes(post.id) ? "secondary" : "ghost"} size="sm" onClick={() => toggleSave(post.id)}>
      <Bookmark className="mr-1 h-4 w-4" />
      {savedPostIds.includes(post.id) ? "Saved" : "Save"}
      </Button>
      </div>
      </CardContent>
      </Card>
      ))}
      </div>

      <Card className="h-fit">
      <CardHeader>
      <CardTitle className="text-base">Rules</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3 text-sm text-muted-foreground">
      <p>1. Be respectful and constructive.</p>
      <p>2. Keep content relevant to the community.</p>
      <p>3. No spam or self-promotion without context.</p>
      <p>4. Follow moderator guidance.</p>
      </CardContent>
      </Card>
      </section>
      </div>
    </div>
  );
}