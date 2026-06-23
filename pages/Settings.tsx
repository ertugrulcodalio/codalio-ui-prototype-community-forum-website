import React from "react";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "../components/ui/breadcrumb";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { Separator } from "../components/ui/separator";
import { Switch } from "../components/ui/switch";

import { useState } from "react";
import { Link } from "react-router-dom";

export default function Settings() {
    const [displayName, setDisplayName] = useState("Forum Explorer")
    const [emailNotifications, setEmailNotifications] = useState(true)
    const [profileVisibility, setProfileVisibility] = useState("public")
    const [compactMode, setCompactMode] = useState(false)
    const [safeBrowsing, setSafeBrowsing] = useState(true)
    const handleSave = () => {
      window.alert("Settings saved")
    }
  return (
   <div className="w-full min-w-0 overflow-x-hidden">
      <div className="flex w-full min-w-0 flex-col gap-6">
          <section className="space-y-4">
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
      <Link to="/u/demo_user">Profile</Link>
      </BreadcrumbLink>
      </BreadcrumbItem>
      <BreadcrumbSeparator />
      <BreadcrumbItem>
      <BreadcrumbPage>Settings</BreadcrumbPage>
      </BreadcrumbItem>
      </BreadcrumbList>
      </Breadcrumb>
      <Card>
      <CardHeader>
      <CardTitle>Account settings</CardTitle>
      <CardDescription>Manage your account, privacy preferences, and notification defaults.</CardDescription>
      </CardHeader>
      </Card>
      </section>
  <section>
      <Card>
      <CardHeader>
      <CardTitle>Preferences</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
      <div className="grid gap-3">
      <Label htmlFor="display-name">Display name</Label>
      <Input id="display-name" value={displayName} onChange={(event) => setDisplayName(event.target.value)} />
      </div>

      <Separator />

      <div className="grid gap-4 sm:grid-cols-2">
      <div className="space-y-2">
      <Label>Email notifications</Label>
      <div className="flex items-center gap-3 rounded-lg border p-3">
      <Switch checked={emailNotifications} onCheckedChange={setEmailNotifications} />
      <span className="text-sm text-muted-foreground">Receive updates by email</span>
      </div>
      </div>
      <div className="space-y-2">
      <Label>Profile visibility</Label>
      <Select value={profileVisibility} onValueChange={setProfileVisibility}>
      <SelectTrigger>
      <SelectValue placeholder="Select visibility" />
      </SelectTrigger>
      <SelectContent>
      <SelectItem value="public">Public</SelectItem>
      <SelectItem value="members">Members only</SelectItem>
      <SelectItem value="private">Private</SelectItem>
      </SelectContent>
      </Select>
      </div>
      </div>

      <Separator />

      <div className="grid gap-3 sm:grid-cols-2">
      <div className="flex items-center justify-between rounded-lg border p-3">
      <span className="text-sm text-foreground">Compact mode</span>
      <Switch checked={compactMode} onCheckedChange={setCompactMode} />
      </div>
      <div className="flex items-center justify-between rounded-lg border p-3">
      <span className="text-sm text-foreground">Safe browsing</span>
      <Switch checked={safeBrowsing} onCheckedChange={setSafeBrowsing} />
      </div>
      </div>

      <div className="flex justify-end">
      <Button onClick={handleSave}>Save changes</Button>
      </div>
      </CardContent>
      </Card>
      </section>
      </div>
    </div>
  );
}