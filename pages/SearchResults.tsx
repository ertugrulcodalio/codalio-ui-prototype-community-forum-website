import React from "react";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Separator } from "../components/ui/separator";
import { Tabs, TabsList, TabsTrigger } from "../components/ui/tabs";

import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";

export default function SearchResults() {
    const [searchParams, setSearchParams] = useSearchParams()
    const [query, setQuery] = useState(searchParams.get("q") ?? "")
    const [activeTab, setActiveTab] = useState("Posts")
    useEffect(() => {
      setQuery(searchParams.get("q") ?? "")
    }, [searchParams])
    const handleSearch = () => {
      const text = query.trim()
      if (!text) {
        return
      }
      setSearchParams({ q: text })
    }
    const handleClear = () => {
      setQuery("")
      setSearchParams({})
    }
    const [visibleCount, setVisibleCount] = useState(3)
    const results = [
      { id: "sr1", title: "How to plan a side project roadmap", subtitle: "r/productivity", type: "Post", excerpt: "A practical framework for setting milestones and reducing scope creep." },
      { id: "sr2", title: "r/webdev", subtitle: "Community", type: "Community", excerpt: "Discussion hub for front-end and back-end developers." },
      { id: "sr3", title: "u/designmentor", subtitle: "User", type: "User", excerpt: "Writes detailed breakdowns on UX process and portfolio strategy." },
      { id: "sr4", title: "What to do when learning plateaus", subtitle: "r/learnprogramming", type: "Post", excerpt: "Community responses on breaking through difficult learning phases." },
      { id: "sr5", title: "r/sideprojects", subtitle: "Community", type: "Community", excerpt: "Share what you're building and get early feedback." },
      { id: "sr6", title: "u/mod_team", subtitle: "User", type: "User", excerpt: "Official updates from ForumSphere moderators." },
    ]
  return (
   <div className="w-full min-w-0 overflow-x-hidden">
      <div className="flex w-full min-w-0 flex-col gap-6">
          <section>
      <Card>
      <CardContent className="space-y-4 p-4">
      <div className="flex flex-col gap-3 sm:flex-row">
      <Input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search across ForumSphere" />
      <Button onClick={handleSearch}>Search</Button>
      <Button variant="outline" onClick={handleClear}>Clear</Button>
      </div>
      <Tabs value={activeTab} onValueChange={setActiveTab}>
      <TabsList>
      <TabsTrigger value="Posts">Posts</TabsTrigger>
      <TabsTrigger value="Communities">Communities</TabsTrigger>
      <TabsTrigger value="Users">Users</TabsTrigger>
      </TabsList>
      </Tabs>
      <Badge variant="secondary">Showing {activeTab.toLowerCase()} for “{query || "all"}”</Badge>
      </CardContent>
      </Card>
      </section>
  <section className="space-y-4">
      <h2 className="text-xl font-semibold text-foreground">Results</h2>
      <div className="space-y-3">
      {results.slice(0, visibleCount).map((result) => (
      <Card key={result.id}>
      <CardHeader>
      <div className="flex items-center justify-between gap-3">
      <CardTitle className="text-lg">{result.title}</CardTitle>
      <Badge variant="secondary">{result.type}</Badge>
      </div>
      <CardDescription>{result.subtitle}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
      <p className="text-sm text-muted-foreground">{result.excerpt}</p>
      <Separator />
      <Button variant="outline" size="sm">Open result</Button>
      </CardContent>
      </Card>
      ))}
      </div>
      {visibleCount < results.length && (
      <div className="flex justify-center">
      <Button variant="secondary" onClick={() => setVisibleCount((prev) => prev + 3)}>Load more</Button>
      </div>
      )}
      </section>
      </div>
    </div>
  );
}