import React from "react";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Checkbox } from "../components/ui/checkbox";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Separator } from "../components/ui/separator";

import { type FormEvent, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Register() {
    const navigate = useNavigate()
    const [username, setUsername] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [confirmPassword, setConfirmPassword] = useState("")
    const [acceptedTerms, setAcceptedTerms] = useState(false)
    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault()
      if (password !== confirmPassword) {
        window.alert("Passwords do not match")
        return
      }
      window.alert(`Welcome, ${username}!`)
      navigate("/")
    }
  return (
   <div className="w-full min-w-0 overflow-x-hidden">
      <div className="flex w-full min-w-0 flex-col gap-6 py-6">
          <section className="mx-auto w-full max-w-md">
      <Card>
      <CardHeader>
      <CardTitle>Create your account</CardTitle>
      <CardDescription>Join discussions and communities you care about.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
      <form className="space-y-4" onSubmit={handleSubmit}>
      <div className="space-y-2">
      <Label htmlFor="username">Username</Label>
      <Input id="username" value={username} onChange={(event) => setUsername(event.target.value)} required />
      </div>
      <div className="space-y-2">
      <Label htmlFor="register-email">Email</Label>
      <Input id="register-email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} required />
      </div>
      <div className="space-y-2">
      <Label htmlFor="register-password">Password</Label>
      <Input id="register-password" type="password" value={password} onChange={(event) => setPassword(event.target.value)} required />
      </div>
      <div className="space-y-2">
      <Label htmlFor="confirm-password">Confirm Password</Label>
      <Input id="confirm-password" type="password" value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} required />
      </div>
      <label className="flex items-center gap-2 text-sm text-muted-foreground">
      <Checkbox checked={acceptedTerms} onCheckedChange={(value) => setAcceptedTerms(value === true)} />
      I agree to community guidelines and terms.
      </label>
      <Button type="submit" className="w-full" disabled={!acceptedTerms}>Register</Button>
      </form>
      <Separator />
      <p className="text-center text-sm text-muted-foreground">
      Already have an account? <Link to="/login" className="text-primary underline-offset-4 hover:underline">Log in</Link>
      </p>
      </CardContent>
      </Card>
      </section>
      </div>
    </div>
  );
}