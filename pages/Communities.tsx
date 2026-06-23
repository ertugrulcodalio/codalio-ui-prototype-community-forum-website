import React from "react";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Input } from "../components/ui/input";

import { Search } from "lucide-react";
import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Communities() {
    const [searchTerm, setSearchTerm] = useState("")
    const communityNames = ["r/webdev", "r/design", "r/askscience", "r/gaming", "r/startups", "r/books"]
    const filteredCount = useMemo(() => {
      const query = searchTerm.trim().toLowerCase()
      if (!query) {
        return communityNames.length
      }
      return communityNames.filter((name) => name.toLowerCase().includes(query)).length
    }, [searchTerm])
    const navigate = useNavigate()
    const communities = [
      { slug: "webdev", name: "r/webdev", description: "Front-end, back-end, and everything web.", members: 287000 },
      { slug: "uxdesign", name: "r/uxdesign", description: "Research, interaction, and product design craft.", members: 113000 },
      { slug: "datascience", name: "r/datascience", description: "Machine learning and analytics discussions.", members: 204000 },
      { slug: "bookclub", name: "r/bookclub", description: "Monthly reading circles and recommendations.", members: 78000 },
      { slug: "sideprojects", name: "r/sideprojects", description: "Ship your side ideas with accountability.", members: 62000 },
      { slug: "photography", name: "r/photography", description: "Gear, critique, and visual storytelling.", members: 156000 },
    ]
    const [joinedCommunities, setJoinedCommunities] = useState<string[]>(["webdev"])
    const toggleJoin = (slug: string) => {
      setJoinedCommunities((prev) =>
        prev.includes(slug) ? prev.filter((item) => item !== slug) : [...prev, slug]
      )
    }
  return (
   <div className="w-full min-w-0 overflow-x-hidden">
      <div className="flex w-full min-w-0 flex-col gap-6">
          <section>
      <Card>
      <CardContent className="space-y-4 p-6">
      <Badge variant="secondary">Discover Communities</Badge>
      <h1 className="text-3xl font-semibold text-foreground">Find your next favorite community</h1>
      <p className="text-sm text-muted-foreground">Search active spaces and join conversations that match your interests.</p>
      <div className="flex flex-col gap-3 sm:flex-row">
      <div className="relative flex-1">
      <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
      <Input
      value={searchTerm}
      onChange={(event) => setSearchTerm(event.target.value)}
      placeholder="Search communities"
      className="pl-9"
      />
      </div>
      <Button variant="outline">{filteredCount} matches</Button>
      </div>
      </CardContent>
      </Card>
      </section>
  <section className="space-y-4">
      <h2 className="text-2xl font-semibold text-foreground">Popular Communities</h2>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
      {communities.map((community) => (
      <Card key={community.slug} className="overflow-hidden">
      <div className="h-24 bg-muted" />
      <CardHeader>
      <CardTitle className="text-lg">{community.name}</CardTitle>
      <CardDescription>{community.description}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
      <div className="flex items-center justify-between">
      <Badge variant="secondary">{community.members.toLocaleString()} members</Badge>
      <Button variant="ghost" size="sm" onClick={() => navigate(`/r/${community.slug}`)}>Visit</Button>
      </div>
      <Button
      className="w-full"
      variant={joinedCommunities.includes(community.slug) ? "secondary" : "default"}
      onClick={() => toggleJoin(community.slug)}
      >
      {joinedCommunities.includes(community.slug) ? "Joined" : "Join Community"}
      </Button>
      </CardContent>
      </Card>
      ))}
      </div>
      </section>
      </div>
    </div>
  );
}