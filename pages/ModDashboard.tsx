import React from "react";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../components/ui/table";
import { Tabs, TabsList, TabsTrigger } from "../components/ui/tabs";

import { Ban, CheckCheck, Eye, ShieldAlert } from "lucide-react";
import { useMemo, useState } from "react";

export default function ModDashboard() {
    const [activeTab, setActiveTab] = useState("reported")
    const counts = {
      reported: 16,
      spam: 9,
      review: 7,
    }
    const queueCount = useMemo(() => {
      if (activeTab === "reported") {
        return counts.reported
      }
      if (activeTab === "spam") {
        return counts.spam
      }
      return counts.review
    }, [activeTab])
    const [reports, setReports] = useState([
      { id: "r1", item: "Post #104", reporter: "u/safetycheck", reason: "Harassment", status: "Open" },
      { id: "r2", item: "Comment #88", reporter: "u/modwatch", reason: "Spam link", status: "Open" },
      { id: "r3", item: "Post #95", reporter: "u/communitycare", reason: "Off-topic", status: "Resolved" },
    ])
    const resolveReport = (id: string) => {
      setReports((prev) =>
        prev.map((report) => (report.id === id ? { ...report, status: "Resolved" } : report))
      )
    }
  return (
   <div className="w-full min-w-0 overflow-x-hidden">
      <div className="flex w-full min-w-0 flex-col gap-6">
          <section>
      <Card>
      <CardHeader>
      <CardTitle>Moderator queue</CardTitle>
      <CardDescription>Review flagged content and enforce community rules.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
      <Tabs value={activeTab} onValueChange={setActiveTab}>
      <TabsList>
      <TabsTrigger value="reported">Reported</TabsTrigger>
      <TabsTrigger value="spam">Spam</TabsTrigger>
      <TabsTrigger value="review">Needs Review</TabsTrigger>
      </TabsList>
      </Tabs>
      <div className="flex flex-wrap gap-2">
      <Badge variant="secondary">Open items: {queueCount}</Badge>
      <Button variant="outline">
      <CheckCheck className="mr-2 h-4 w-4" />
      Bulk approve
      </Button>
      <Button variant="outline">
      <Ban className="mr-2 h-4 w-4" />
      Bulk remove
      </Button>
      <Button variant="destructive">
      <ShieldAlert className="mr-2 h-4 w-4" />
      Ban users
      </Button>
      </div>
      </CardContent>
      </Card>
      </section>
  <section>
      <Card>
      <CardHeader>
      <CardTitle>Moderation activity</CardTitle>
      </CardHeader>
      <CardContent className="overflow-x-auto">
      <Table>
      <TableHeader>
      <TableRow>
      <TableHead>Item</TableHead>
      <TableHead>Reporter</TableHead>
      <TableHead>Reason</TableHead>
      <TableHead>Status</TableHead>
      <TableHead className="text-right">Action</TableHead>
      </TableRow>
      </TableHeader>
      <TableBody>
      {reports.map((report) => (
      <TableRow key={report.id}>
      <TableCell className="font-medium">{report.item}</TableCell>
      <TableCell>{report.reporter}</TableCell>
      <TableCell>{report.reason}</TableCell>
      <TableCell>
      <Badge variant={report.status === "Open" ? "destructive" : "secondary"}>{report.status}</Badge>
      </TableCell>
      <TableCell className="text-right">
      <div className="flex justify-end gap-2">
      <Button size="sm" variant="outline">
      <Eye className="mr-1 h-4 w-4" />
      View
      </Button>
      <Button size="sm" onClick={() => resolveReport(report.id)}>Resolve</Button>
      </div>
      </TableCell>
      </TableRow>
      ))}
      </TableBody>
      </Table>
      </CardContent>
      </Card>
      </section>
      </div>
    </div>
  );
}