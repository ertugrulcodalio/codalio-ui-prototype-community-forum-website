import React from "react";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Input } from "../components/ui/input";
import PostCard from "../components/PostCard";

import { type FormEvent, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Landing() {
    const navigate = useNavigate()
    const [query, setQuery] = useState("")
    const handleSearch = (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault()
      const text = query.trim()
      if (!text) {
        return
      }
      navigate(`/search?q=${encodeURIComponent(text)}`)
    }
  return (
   <div className="w-full min-w-0 overflow-x-hidden">
      <div className="flex w-full min-w-0 flex-col gap-6">
          <section className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      <Card className="overflow-hidden border-0 bg-gradient-to-r from-primary to-accent text-primary-foreground">
      <CardHeader className="space-y-3">
      <Badge variant="secondary" className="w-fit bg-white/20 text-primary-foreground">
      Home Feed
      </Badge>
      <CardTitle className="text-3xl leading-tight sm:text-4xl">Find your communities, follow topics, and join the discussion.</CardTitle>
      <CardDescription className="text-primary-foreground/90">
      Explore active spaces, discover trending conversations, and post what matters to you.
      </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
      <form onSubmit={handleSearch} className="flex flex-col gap-3 sm:flex-row">
      <Input
      value={query}
      onChange={(event) => setQuery(event.target.value)}
      placeholder="Search posts, communities, people"
      className="border-white/30 bg-white/10 text-primary-foreground placeholder:text-primary-foreground/70"
      />
      <Button type="submit" variant="secondary">Search</Button>
      </form>
      <div className="flex flex-wrap gap-3">
      <Button variant="secondary" onClick={() => navigate("/communities")}>Explore Communities</Button>
      <Button variant="outline" className="border-white/50 bg-transparent text-primary-foreground hover:bg-white/10" onClick={() => navigate("/r/general/submit")}>
      Create Post
      </Button>
      </div>
      </CardContent>
      </Card>

      <Card className="overflow-hidden">
      <img
      src="https://pixabay.com/get/g1997060a908dc4de675cd6661dd0832d25b51637633cfd1203c88ddee7f1cd58bdca79ef8bfafd1a139f66403e7fa691_640.jpg"
      alt="Community engagement"
      className="h-64 w-full object-cover sm:h-72"
      />
      <CardContent className="space-y-3 p-5">
      <p className="text-sm text-muted-foreground">Join 120k+ readers sharing questions, ideas, and resources every day.</p>
      <div className="grid grid-cols-3 gap-3 text-center">
      <div className="rounded-lg bg-muted p-3">
      <p className="text-lg font-semibold text-foreground">4.8k</p>
      <p className="text-xs text-muted-foreground">Daily posts</p>
      </div>
      <div className="rounded-lg bg-muted p-3">
      <p className="text-lg font-semibold text-foreground">920</p>
      <p className="text-xs text-muted-foreground">Communities</p>
      </div>
      <div className="rounded-lg bg-muted p-3">
      <p className="text-lg font-semibold text-foreground">89%</p>
      <p className="text-xs text-muted-foreground">Helpful replies</p>
      </div>
      </div>
      </CardContent>
      </Card>
      </section>
  <section className="space-y-4">
  <h2 className="text-2xl font-semibold text-foreground">Trending Posts</h2>
  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
  <PostCard
  title="What small habit improved your coding workflow the most?"
  community="r/webdev"
  author="u/codecraft"
  excerpt="I've tried dozens of productivity tricks this year. The one that stuck was writing a tiny debug journal."
  comments={42}
  initialVotes={186}
  />
  <PostCard
  title="Show us your favorite desk setup under $200"
  community="r/productivity"
  author="u/slowfocus"
  excerpt="Budget setups can still feel amazing. Share photos, links, and what you'd change next."
  comments={28}
  initialVotes={133}
  />
  </div>
  </section>
  <section className="space-y-4">
  <h2 className="text-2xl font-semibold text-foreground">Why people love ForumSphere</h2>
  <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
  <Card>
  <CardHeader>
  <CardTitle className="text-lg">Topic-first communities</CardTitle>
  <CardDescription>Jump into spaces tailored to your interests.</CardDescription>
  </CardHeader>
  <CardContent>
  <p className="text-sm text-muted-foreground">From programming and design to hobbies and local groups, every conversation has a home.</p>
  </CardContent>
  </Card>
  <Card>
  <CardHeader>
  <CardTitle className="text-lg">Thoughtful discussions</CardTitle>
  <CardDescription>Nested comments keep conversations organized.</CardDescription>
  </CardHeader>
  <CardContent>
  <p className="text-sm text-muted-foreground">Follow context-rich threads without losing your place in long, active discussions.</p>
  </CardContent>
  </Card>
  <Card>
  <CardHeader>
  <CardTitle className="text-lg">Reputation signals</CardTitle>
  <CardDescription>Upvotes surface the most useful content.</CardDescription>
  </CardHeader>
  <CardContent>
  <p className="text-sm text-muted-foreground">Community moderation and transparent scoring help quality posts stand out quickly.</p>
  </CardContent>
  </Card>
  </div>
  </section>
  <section>
      <Card className="border bg-card">
      <CardContent className="flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
      <div>
      <h3 className="text-xl font-semibold text-foreground">Ready to join the conversation?</h3>
      <p className="text-sm text-muted-foreground">Create an account and start contributing today.</p>
      </div>
      <div className="flex flex-wrap gap-3">
      <Button onClick={() => navigate("/register")}>Register</Button>
      <Button variant="outline" onClick={() => navigate("/login")}>Log In</Button>
      </div>
      </CardContent>
      </Card>
      </section>
      </div>
    </div>
  );
}