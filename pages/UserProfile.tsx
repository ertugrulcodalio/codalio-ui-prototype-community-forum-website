import React from "react";
import { Avatar, AvatarFallback, AvatarImage } from "../components/ui/avatar";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";

import { ExternalLink, Mail } from "lucide-react";
import { useMemo, useState } from "react";
import { useParams } from "react-router-dom";

export default function UserProfile() {
    const params = useParams()
    const username = params.username ?? "demo_user"
    const [following, setFollowing] = useState(false)
    const [activeTab, setActiveTab] = useState("posts")
    const items = {
      posts: [
        { id: "p1", title: "I built a lightweight note-taking workflow", meta: "r/productivity · 2 days ago" },
        { id: "p2", title: "Lessons from my first open-source contribution", meta: "r/webdev · 1 week ago" },
      ],
      comments: [
        { id: "c1", title: "Try reducing scope and shipping in 3-day cycles.", meta: "Commented in r/startups" },
        { id: "c2", title: "This framework comparison was really helpful, thanks.", meta: "Commented in r/frontend" },
      ],
      saved: [
        { id: "s1", title: "Best resources for learning system design", meta: "Saved from r/cscareerquestions" },
        { id: "s2", title: "Career transition stories from the community", meta: "Saved from r/careerguidance" },
      ],
    }
    const filteredItems = useMemo(() => {
      if (activeTab === "posts") {
        return items.posts
      }
      if (activeTab === "comments") {
        return items.comments
      }
      return items.saved
    }, [activeTab])
  return (
   <div className="w-full min-w-0 overflow-x-hidden">
      <div className="flex w-full min-w-0 flex-col gap-6">
          <section>
      <Card>
      <CardHeader>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-3">
      <Avatar className="h-14 w-14">
      <AvatarImage src="https://pixabay.com/get/ga26181e5dd0eda084675fe83d93882a3467e807a156d42c6254b363275d5c19416f41cd8f757e7fe5795928a38512fee07928938914924eb0003de1ce52f3fbf_640.jpg" alt="User profile" />
      <AvatarFallback>U</AvatarFallback>
      </Avatar>
      <div>
      <CardTitle className="text-2xl">u/{username}</CardTitle>
      <CardDescription>Sharing practical ideas on learning, work, and building online communities.</CardDescription>
      </div>
      </div>
      <div className="flex gap-2">
      <Button variant={following ? "secondary" : "default"} onClick={() => setFollowing((prev) => !prev)}>
      {following ? "Following" : "Follow"}
      </Button>
      <Button variant="outline">
      <Mail className="mr-2 h-4 w-4" />
      Message
      </Button>
      </div>
      </div>
      </CardHeader>
      <CardContent className="flex flex-wrap gap-2">
      <Badge variant="secondary">Karma 12,480</Badge>
      <Badge variant="secondary">Cake day: 2020</Badge>
      <Badge variant="secondary">Top 5% contributor</Badge>
      </CardContent>
      </Card>
      </section>
  <section>
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
      <TabsList>
      <TabsTrigger value="posts">Posts</TabsTrigger>
      <TabsTrigger value="comments">Comments</TabsTrigger>
      <TabsTrigger value="saved">Saved</TabsTrigger>
      </TabsList>

      <TabsContent value="posts" className="space-y-3">
      {filteredItems.map((item) => (
      <Card key={item.id}>
      <CardContent className="flex items-center justify-between gap-3 p-4">
      <div>
      <p className="font-medium text-foreground">{item.title}</p>
      <p className="text-sm text-muted-foreground">{item.meta}</p>
      </div>
      <Button variant="ghost" size="sm">
      <ExternalLink className="mr-1 h-4 w-4" />
      Open
      </Button>
      </CardContent>
      </Card>
      ))}
      </TabsContent>

      <TabsContent value="comments" className="space-y-3">
      {filteredItems.map((item) => (
      <Card key={item.id}>
      <CardContent className="p-4">
      <p className="text-sm text-foreground">{item.title}</p>
      <p className="mt-1 text-xs text-muted-foreground">{item.meta}</p>
      </CardContent>
      </Card>
      ))}
      </TabsContent>

      <TabsContent value="saved" className="space-y-3">
      {filteredItems.map((item) => (
      <Card key={item.id}>
      <CardContent className="p-4">
      <p className="font-medium text-foreground">{item.title}</p>
      <p className="text-sm text-muted-foreground">{item.meta}</p>
      </CardContent>
      </Card>
      ))}
      </TabsContent>
      </Tabs>
      </section>
      </div>
    </div>
  );
}