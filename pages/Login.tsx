import React from "react";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Checkbox } from "../components/ui/checkbox";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Separator } from "../components/ui/separator";

import { type FormEvent, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Login() {
    const navigate = useNavigate()
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [rememberMe, setRememberMe] = useState(true)
    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault()
      window.alert(`Logged in as ${email}`)
      navigate("/")
    }
  return (
   <div className="w-full min-w-0 overflow-x-hidden">
      <div className="flex w-full min-w-0 flex-col gap-6 py-6">
          <section className="mx-auto w-full max-w-md">
      <Card>
      <CardHeader>
      <CardTitle>Log in</CardTitle>
      <CardDescription>Welcome back to ForumSphere.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
      <form className="space-y-4" onSubmit={handleSubmit}>
      <div className="space-y-2">
      <Label htmlFor="email">Email</Label>
      <Input id="email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} required />
      </div>
      <div className="space-y-2">
      <Label htmlFor="password">Password</Label>
      <Input id="password" type="password" value={password} onChange={(event) => setPassword(event.target.value)} required />
      </div>
      <div className="flex items-center justify-between">
      <label className="flex items-center gap-2 text-sm text-muted-foreground">
      <Checkbox checked={rememberMe} onCheckedChange={(value) => setRememberMe(value === true)} />
      Remember me
      </label>
      <Button type="button" variant="link" className="h-auto p-0">Forgot password?</Button>
      </div>
      <Button type="submit" className="w-full">Log in</Button>
      </form>
      <Separator />
      <Button variant="outline" className="w-full">Continue with Google</Button>
      <p className="text-center text-sm text-muted-foreground">
      New here? <Link to="/register" className="text-primary underline-offset-4 hover:underline">Create an account</Link>
      </p>
      </CardContent>
      </Card>
      </section>
      </div>
    </div>
  );
}