import { Link } from "react-router-dom";
import { Button } from "./ui/button";
import { Separator } from "./ui/separator";
export default function Footer() {
  return (
    <footer className="border-t bg-card text-card-foreground">
      <div className="mx-auto w-full max-w-7xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-2">
          <div className="space-y-3">
            <p className="text-sm font-semibold text-foreground">ForumSphere</p>
            <div className="flex flex-wrap gap-2">
              <Button variant="link" asChild className="h-auto p-0 text-muted-foreground">
                <Link to="/about">About</Link>
              </Button>
              <Button variant="link" asChild className="h-auto p-0 text-muted-foreground">
                <Link to="/settings">Community Guidelines</Link>
              </Button>
              <Button variant="link" asChild className="h-auto p-0 text-muted-foreground">
                <Link to="/search">Contact</Link>
              </Button>
            </div>
          </div>
          <div className="space-y-3">
            <p className="text-sm font-semibold text-foreground">Resources</p>
            <div className="flex flex-wrap gap-2">
              <Button variant="link" asChild className="h-auto p-0 text-muted-foreground">
                <Link to="/search">Help Center</Link>
              </Button>
              <Button variant="link" asChild className="h-auto p-0 text-muted-foreground">
                <Link to="/settings">Privacy</Link>
              </Button>
              <Button variant="link" asChild className="h-auto p-0 text-muted-foreground">
                <Link to="/settings">Terms</Link>
              </Button>
            </div>
          </div>
        </div>
        <Separator />
        <p className="text-xs text-muted-foreground">© ForumSphere. Built for open and thoughtful discussions.</p>
      </div>
    </footer>
  )
}