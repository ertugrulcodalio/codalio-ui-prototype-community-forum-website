import React from "react";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { Textarea } from "../components/ui/textarea";

import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

export default function CreatePost() {
    const navigate = useNavigate()
    const params = useParams()
    const communityName = params.communityName ?? "general"
    const [postType, setPostType] = useState("Text")
    const [title, setTitle] = useState("")
    const [body, setBody] = useState("")
    const [tags, setTags] = useState("")
    const [mediaUrl, setMediaUrl] = useState("")
    const [visibility, setVisibility] = useState("public")
    const [scheduledAt, setScheduledAt] = useState("")
    const handleSaveDraft = () => {
      const draftTitle = title.trim() || "Untitled draft"
      window.alert(`Draft saved: ${draftTitle}`)
    }
    const handlePublish = () => {
      if (!title.trim()) {
        window.alert("Add a title before publishing.")
        return
      }
      window.alert("Post published successfully.")
      navigate(`/r/${communityName}`)
    }
  return (
   <div className="w-full min-w-0 overflow-x-hidden">
      <div className="flex w-full min-w-0 flex-col gap-6">
          <section>
      <Card>
      <CardHeader>
      <CardTitle>Create a new post</CardTitle>
      <CardDescription>Share an update, ask a question, or publish a resource with your community.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
      <Badge variant="secondary">Posting to r/{communityName}</Badge>
      </div>

      <Tabs value={postType} onValueChange={setPostType}>
      <TabsList>
      <TabsTrigger value="Text">Text</TabsTrigger>
      <TabsTrigger value="Image">Image</TabsTrigger>
      <TabsTrigger value="Video">Video</TabsTrigger>
      </TabsList>
      <TabsContent value="Text" className="mt-4 space-y-4">
      <Input value={title} onChange={(event) => setTitle(event.target.value)} placeholder="Post title" />
      <Textarea value={body} onChange={(event) => setBody(event.target.value)} placeholder="Write your post" rows={7} />
      <Input value={tags} onChange={(event) => setTags(event.target.value)} placeholder="Tags (comma separated)" />
      </TabsContent>
      <TabsContent value="Image" className="mt-4 space-y-4">
      <Input value={title} onChange={(event) => setTitle(event.target.value)} placeholder="Image post title" />
      <Input value={mediaUrl} onChange={(event) => setMediaUrl(event.target.value)} placeholder="Image URL" />
      <Textarea value={body} onChange={(event) => setBody(event.target.value)} placeholder="Caption" rows={4} />
      </TabsContent>
      <TabsContent value="Video" className="mt-4 space-y-4">
      <Input value={title} onChange={(event) => setTitle(event.target.value)} placeholder="Video post title" />
      <Input value={mediaUrl} onChange={(event) => setMediaUrl(event.target.value)} placeholder="Video URL" />
      <Textarea value={body} onChange={(event) => setBody(event.target.value)} placeholder="Context for your video" rows={4} />
      </TabsContent>
      </Tabs>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      <Select value={visibility} onValueChange={setVisibility}>
      <SelectTrigger>
      <SelectValue placeholder="Post visibility" />
      </SelectTrigger>
      <SelectContent>
      <SelectItem value="public">Public</SelectItem>
      <SelectItem value="members">Members only</SelectItem>
      </SelectContent>
      </Select>
      <Input value={scheduledAt} onChange={(event) => setScheduledAt(event.target.value)} placeholder="Schedule (optional)" />
      </div>

      <div className="flex flex-wrap justify-end gap-2">
      <Button variant="outline" onClick={handleSaveDraft}>Save Draft</Button>
      <Button onClick={handlePublish}>Publish Post</Button>
      </div>
      </CardContent>
      </Card>
      </section>
      </div>
    </div>
  );
}